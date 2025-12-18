import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

interface Pokemon {
  name: string;
  image: string;
  imageBack: string; // <-- Yeni eklenen özellik (Arka resim)
  imageShiny: string; // <-- Yeni eklenen özellik (Parlak resim)
  types: PokemonType[];
}
interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}
const colorByType = {
  fire: "#FFAD60",
  water: "#A8C7FA",
  grass: "#B5EAA0",
  electric: "#FFE380",
  bug: "#D5E08A",
  normal: "#D4D4B5",
  flying: "#C6BAFC",
  // Diğer türler için renkler eklenebilir
};

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  console.log(JSON.stringify(pokemons[0], null, 2));
  useEffect(() => {
    //pokemon fetching
    fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=20"
      );
      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default, // <-- Yeni eklenen özellik (Arka resim)
            imageShiny: details.sprites.front_shiny, // <-- Yeni eklenen özellik (Parlak resim)
            types: details.types,
          };
        })
      );

      console.log(detailedPokemons);
      setPokemons(detailedPokemons);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 10,
      }}
    >
      {pokemons.map((pokemon) => (
        <Link
          key={pokemon.name}
          href={{pathname:"/details",params:{name:pokemon.name}}}
          style={{
            //@ts-ignore
            backgroundColor: colorByType[pokemon.types[0].type.name],
            padding: 10,
            borderRadius: 10,
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <View>
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text>{pokemon.types[0].type.name}</Text>

            <View style={{ flexDirection: "row" }}>
              <Image
                source={{ uri: pokemon.image }}
                style={{ width: 110, height: 110, marginRight: 20 }}
              />
              <Image
                source={{ uri: pokemon.imageBack }}
                style={{ width: 110, height: 110, marginRight: 20 }}
              />
              <Image
                source={{ uri: pokemon.imageShiny }}
                style={{ width: 110, height: 110 }}
              />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  name: {
    fontSize: 24,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
});
