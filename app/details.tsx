import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

// Basitleştirilmiş TypeScript Arayüzü
interface PokemonDetails {
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
  };
  abilities: {
    ability: {
      name: string;
    };
  }[];
  // Diğer tüm API alanları da buraya eklenebilir.
}

export default function Details() {
  // URL'den 'name' parametresini string olarak al
  const params = useLocalSearchParams<{ name: string }>();
  const name = params.name;

  // State Tanımlamaları
  const [pokemonData, setPokemonData] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Pokémon Adına Göre Veri Çekme Fonksiyonu
  async function fetchPokemonByName(name: string) {
    if (!name) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}` // API'ye gönderirken adı küçük harfe çevirmek önemlidir
      );

      if (!response.ok) {
        // Eğer 404 gibi bir hata dönerse
        throw new Error(`Pokémon bulunamadı: ${name}`);
      }

      const data = await response.json();
      setPokemonData(data); // Çekilen veriyi state'e kaydet
    } catch (err: any) {
      console.error("Error fetching Pokémon details:", err.message);
      setError(err.message || "Detaylar yüklenirken bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  // Parametre değiştiğinde veriyi çek
  useEffect(() => {
    if (name) {
      fetchPokemonByName(name);
    }
  }, [name]);

  // --- Görüntüleme Koşulları ---

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Pokémon Detayları Yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Hata: {error}</Text>
      </View>
    );
  }

  // Veri başarıyla yüklendi: Detayları göster
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>
        {/* İlk harfi büyük, kalanı küçük harf yapar */}
        {pokemonData?.name}
      </Text>

      {/* Pokémon Resmi */}
      {pokemonData?.sprites.front_default && (
        <Image
          source={{ uri: pokemonData.sprites.front_default }}
          style={styles.pokemonImage}
        />
      )}

      <View style={styles.detailsBox}>
        <Text style={styles.detailText}>
          <Text style={{ fontWeight: "bold" }}>Boy:</Text> {pokemonData?.height}{" "}
          desimetre
        </Text>
        <Text style={styles.detailText}>
          <Text style={{ fontWeight: "bold" }}>Kilo:</Text>{" "}
          {pokemonData?.weight} hektogram
        </Text>
      </View>

      {/* Yetenekler (Abilities) */}
      <Text style={styles.sectionHeader}>Yetenekler</Text>
      <View style={styles.abilitiesContainer}>
        {pokemonData?.abilities.map((item, index) => (
          <Text key={index} style={styles.abilityChip}>
            {item.ability.name}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
  errorText: {
    color: "red",
    fontSize: 18,
    fontWeight: "bold",
  },
  header: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 15,
    textTransform: "capitalize", // CSS ile ilk harfi büyük yapmak
  },
  pokemonImage: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  detailsBox: {
    width: "100%",
    padding: 15,
    backgroundColor: "#F0F0F0",
    borderRadius: 10,
    marginBottom: 20,
  },
  detailText: {
    fontSize: 18,
    lineHeight: 28,
  },
  sectionHeader: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  abilitiesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "100%",
  },
  abilityChip: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: "#D3E0FF", // Pastel mavi tonu
    borderRadius: 20,
    fontWeight: "600",
    color: "#333",
    textTransform: "capitalize",
    marginRight: 10,
    marginBottom: 10,
  },
});
