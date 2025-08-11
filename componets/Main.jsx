import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View, ActivityIndicator } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getLatestGames } from "../lib/metacritic";
import { AnimatedGameCard } from "./GameCard";
import { Logo } from "./Logo";

export default function Main() {
  const [games, setGames] = useState([]);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    getLatestGames().then(setGames);
  }, []);

  if (games.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          paddingTop: insets.top,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#000", // Si quieres fondo negro mientras carga
        }}
      >
        <Logo />
        <ActivityIndicator color="#ffb4feff" size="large" />
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        width: "100%",
        paddingTop: insets.top,
        alignItems: "center",
        backgroundColor: "#000", // fondo negro general
      }}
    >
      <Logo />
      <FlatList
        data={games}
        renderItem={({ item, index }) => (
          <AnimatedGameCard game={item} index={index} />
        )}
        keyExtractor={(item) => item.slug}
        style={{ width: "100%", flex: 1 }}
        contentContainerStyle={{ alignItems: "center", paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
    alignItems: "center",
  },
});
