import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import Constants from "expo-constants";
import { StyleSheet, View, Image, Text, ScrollView } from "react-native";
import { getLatestGames } from "./lib/metacritic";

export default function App() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    getLatestGames().then((games) => {
      setGames(games);
    });
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 20,
          color: "#fff",
        }}
      >
        Últimos Juegos
      </Text>
      <ScrollView>
        {games.map((game) => (
          <View key={game.slug} style={styles.card}>
            <Image
              source={{ uri: game.image }}
              style={{ width: 107, height: 147, borderRadius: 10 }}
            />
            <Text style={{ color: "#fff", marginTop: 5 }}>{game.name}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    color: "#fff",
    backgroundColor: "#000",
    alignItems: "center",
    padding: 20,
    paddingTop: Constants.statusBarHeight,
  },
  card: {
    marginBottom: 20,
    alignItems: "center",
  },
});
