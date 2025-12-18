import { Stack } from "expo-router";

export default function RootLayout() {
  return<Stack>
    <Stack.Screen
      name="index"
      options={{
        title: "Pokédex",
        headerTitleAlign: "center",
      }}
    />
    <Stack.Screen
      name="details"
      options={{
        title: "Pokémon Details",
        headerTitleAlign: "center",
        presentation: "formSheet",
        sheetAllowedDetents: [0.5],
        headerShown: true,
      }}
    />
  </Stack>;
}
