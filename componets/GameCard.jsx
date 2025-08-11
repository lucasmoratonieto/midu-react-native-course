import { useEffect, useRef } from "react";
import { StyleSheet, View, Image, Text, Animated } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function GameCard({ game }) {
  const insets = useSafeAreaInsets();

  return (
    <View key={game.slug} style={[styles.card, { paddingTop: insets.top }]}>
      <Image
        source={{ uri: game.image }}
        style={{ width: 107, height: 147, borderRadius: 10 }}
      />
      <Text style={{ color: "#fff", marginTop: 5 }}>{game.name}</Text>
    </View>
  );
}

export function AnimatedGameCard({ game, index }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 1000,
      delay: index * 500,
      useNativeDriver: true,
    }).start();
  }, [opacity, index]);

  return (
    <Animated.View style={[styles.card, { opacity }]}>
      <GameCard game={game} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
    alignItems: "center",
  },
});
