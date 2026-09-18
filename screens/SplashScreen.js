import { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Platform } from "react-native";

function playSound(variant) {
  if (Platform.OS !== "web") return;

  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();

    const master = ctx.createGain();
    master.gain.value = 2.0;
    master.connect(ctx.destination);

    if (variant === "startup") {
      const o1 = ctx.createOscillator();
      const g1 = ctx.createGain();

      o1.type = "sine";
      o1.frequency.setValueAtTime(60, ctx.currentTime);
      o1.frequency.exponentialRampToValueAtTime(
        300,
        ctx.currentTime + 1.5
      );

      g1.gain.setValueAtTime(0, ctx.currentTime);
      g1.gain.linearRampToValueAtTime(1.2, ctx.currentTime + 0.3);
      g1.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + 2.0
      );

      o1.connect(g1);
      g1.connect(master);

      o1.start();
      o1.stop(ctx.currentTime + 2.0);

      const o2 = ctx.createOscillator();
      const g2 = ctx.createGain();

      o2.type = "triangle";
      o2.frequency.setValueAtTime(120, ctx.currentTime + 0.2);
      o2.frequency.exponentialRampToValueAtTime(
        600,
        ctx.currentTime + 1.8
      );

      g2.gain.setValueAtTime(0, ctx.currentTime + 0.2);
      g2.gain.linearRampToValueAtTime(
        0.6,
        ctx.currentTime + 0.5
      );
      g2.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + 2.2
      );

      o2.connect(g2);
      g2.connect(master);

      o2.start(ctx.currentTime + 0.2);
      o2.stop(ctx.currentTime + 2.2);
    } else {
      const boom = ctx.createOscillator();
      const boomG = ctx.createGain();

      boom.type = "sine";
      boom.frequency.setValueAtTime(40, ctx.currentTime);
      boom.frequency.exponentialRampToValueAtTime(
        25,
        ctx.currentTime + 0.5
      );

      boomG.gain.setValueAtTime(3.0, ctx.currentTime);
      boomG.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + 0.8
      );

      boom.connect(boomG);
      boomG.connect(master);

      boom.start();
      boom.stop(ctx.currentTime + 0.8);

      const dum = ctx.createOscillator();
      const dumG = ctx.createGain();

      dum.type = "triangle";
      dum.frequency.setValueAtTime(180, ctx.currentTime + 0.2);
      dum.frequency.exponentialRampToValueAtTime(
        120,
        ctx.currentTime + 1.5
      );

      dumG.gain.setValueAtTime(0, ctx.currentTime + 0.2);
      dumG.gain.linearRampToValueAtTime(
        2.5,
        ctx.currentTime + 0.3
      );
      dumG.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + 2.0
      );

      dum.connect(dumG);
      dumG.connect(master);

      dum.start(ctx.currentTime + 0.2);
      dum.stop(ctx.currentTime + 2.0);

      const sparkle = ctx.createOscillator();
      const sparkleG = ctx.createGain();

      sparkle.type = "sine";
      sparkle.frequency.setValueAtTime(
        880,
        ctx.currentTime + 0.25
      );
      sparkle.frequency.exponentialRampToValueAtTime(
        440,
        ctx.currentTime + 1.0
      );

      sparkleG.gain.setValueAtTime(
        0,
        ctx.currentTime + 0.25
      );
      sparkleG.gain.linearRampToValueAtTime(
        1.0,
        ctx.currentTime + 0.35
      );
      sparkleG.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + 1.5
      );

      sparkle.connect(sparkleG);
      sparkleG.connect(master);

      sparkle.start(ctx.currentTime + 0.25);
      sparkle.stop(ctx.currentTime + 1.5);
    }
  } catch (e) {
    // Ignore browser audio errors
  }
}

export default function SplashScreen({
  onDone,
  variant = "startup",
}) {
  const scaleAnim = useRef(
    new Animated.Value(0.1)
  ).current;

  const opacityAnim = useRef(
    new Animated.Value(0)
  ).current;

  const glowAnim = useRef(
    new Animated.Value(0)
  ).current;

  const bgOpacity = useRef(
    new Animated.Value(1)
  ).current;

  const textOpacity = useRef(
    new Animated.Value(0)
  ).current;

  const glowColor =
    variant === "startup"
      ? "#00e5ff"
      : "#b06eff";

  const letterColor =
    variant === "startup"
      ? "#00e5ff"
      : "#b06eff";

  useEffect(() => {
    playSound(variant);

    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 40,
          friction: 5,
          useNativeDriver: true,
        }),

        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),

        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: false,
        }),
      ]),

      Animated.delay(400),

      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),

      Animated.delay(600),

      Animated.timing(bgOpacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Tell App to completely remove the splash
      onDone?.();
    });
  }, []);

  const glowSize = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 80],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        s.container,
        {
          opacity: bgOpacity,
        },
      ]}
    >
      <View style={s.center}>
        <Animated.View
          style={[
            s.glowRing,
            {
              width: glowSize,
              height: glowSize,
              borderRadius: 999,
              opacity: glowAnim,
              backgroundColor: glowColor + "33",
              shadowColor: glowColor,
            },
          ]}
        />

        <Animated.Text
          style={[
            s.letter,
            {
              transform: [
                {
                  scale: scaleAnim,
                },
              ],
              opacity: opacityAnim,
              color: letterColor,
              textShadowColor: letterColor,
            },
          ]}
        >
          M
        </Animated.Text>

        <Animated.Text
          style={[
            s.brand,
            {
              opacity: textOpacity,
            },
          ]}
        >
          MYSTERYVERSE
        </Animated.Text>

        <Animated.Text
          style={[
            s.sub,
            {
              opacity: textOpacity,
            },
          ]}
        >
          {variant === "startup"
            ? "Enter the Mystery"
            : "Welcome Back"}
        </Animated.Text>
      </View>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  container: {
    position: "absolute",

    top: 0,
    left: 0,
    right: 0,
    bottom: 0,

    backgroundColor: "#020408",

    alignItems: "center",
    justifyContent: "center",

    zIndex: 9999,
  },

  center: {
    alignItems: "center",
    justifyContent: "center",
  },

  glowRing: {
    position: "absolute",

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 1,
    shadowRadius: 60,
  },

  letter: {
    fontSize: 120,
    fontWeight: "900",

    textShadowOffset: {
      width: 0,
      height: 0,
    },

    textShadowRadius: 40,

    letterSpacing: -4,
  },

  brand: {
    color: "#f0f4ff",

    fontSize: 16,
    fontWeight: "700",

    letterSpacing: 8,

    marginTop: 16,

    opacity: 0.8,
  },

  sub: {
    color: "#3d4d66",

    fontSize: 12,
    fontWeight: "600",

    letterSpacing: 4,

    marginTop: 6,
  },
});