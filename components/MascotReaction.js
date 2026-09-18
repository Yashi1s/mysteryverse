// components/MascotReaction.js
// Animated mascot that pops up on correct/wrong answers and level completion

import { useEffect, useRef } from "react";
import { View, Text, Animated, StyleSheet } from "react-native";

export default function MascotReaction({ phrase, type, visible, onDone }) {
  const scale  = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const bounce = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) return;

    Animated.sequence([
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          tension: 120,
          friction: 6,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
      ]),
      Animated.loop(
        Animated.sequence([
          Animated.timing(bounce, { toValue: -10, duration: 200, useNativeDriver: true }),
          Animated.timing(bounce, { toValue:   0, duration: 200, useNativeDriver: true }),
        ]),
        { iterations: 2 }
      ),
      Animated.delay(400),
      Animated.parallel([
        Animated.timing(scale,   { toValue: 0, duration: 250, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]),
    ]).start(() => { onDone && onDone(); });
  }, [visible, phrase]);

  if (!visible) return null;

  const emoji =
    type === "correct" ? "🤖" :
    type === "wrong"   ? "😅" :
    type === "level"   ? "🏆" : "⭐";

  const bgColor =
    type === "correct" ? "#1a3a1a" :
    type === "wrong"   ? "#3a1a1a" :
    type === "level"   ? "#2a2a0a" : "#1a1a3a";

  const borderColor =
    type === "correct" ? "#39ff8f" :
    type === "wrong"   ? "#ff6b6b" :
    type === "level"   ? "#ffd060" : "#b06eff";

  return (
    <Animated.View
      style={[
        s.container,
        {
          backgroundColor: bgColor,
          borderColor,
          opacity,
          transform: [
            { scale },
            { translateY: bounce },
          ],
        },
      ]}
      pointerEvents="none"
    >
      <Text style={s.emoji}>{emoji}</Text>
      <Text style={[s.phrase, { color: borderColor }]}>{phrase}</Text>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  container: {
    position: "absolute",
    top: "35%",
    alignSelf: "center",
    zIndex: 999,
    borderRadius: 20,
    borderWidth: 2,
    paddingHorizontal: 28,
    paddingVertical: 18,
    alignItems: "center",
    gap: 6,
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 20,
  },
  emoji:   { fontSize: 48 },
  phrase:  { fontSize: 22, fontWeight: "900", letterSpacing: 1 },
});
