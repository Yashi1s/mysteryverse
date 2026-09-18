// screens/ResultScreen.js
// Neon Cosmos  star burst animation, level-complete mascot phrases, next-level nudge

import { useEffect, useRef } from "react";
import { Platform } from "react-native";
import { markPerfect, markFastFinish } from "../data/userStats";
import useWebScroll from "../hooks/useWebScroll";
import AppFooter from "../components/AppFooter";
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView,
  Animated, ScrollView,
} from "react-native";

const PASS_PHRASES = [
  "YOU ABSOLUTELY CRUSHED IT! ",
  "LEGENDARY PERFORMANCE! ",
  "FLAWLESS VICTORY! ",
  "GALAXY BRAIN ACTIVATED! ",
  "UNSTOPPABLE FORCE! ",
];
const FAIL_PHRASES = [
  "SO CLOSE! One more shot! ",
  "You're getting sharper! Try again! ",
  "Almost there  review & retry! ",
  "90% is the bar  you'll clear it! ",
];
const ENCOURAGE = [
  "Every attempt makes you stronger.",
  "Champions review their mistakes.",
  "The next try is your best try.",
  "Keep going  legends never quit.",
];

export default function ResultScreen({ navigation, route }) {
  useWebScroll();
  const { user, correct, total, pct, passed, company, category, level, levelKey } = route.params;

  // Animations
  const scalePop  = useRef(new Animated.Value(0)).current;
  const fadeIn    = useRef(new Animated.Value(0)).current;
  const starsAnim = useRef([...Array(5)].map(() => new Animated.Value(0))).current;
  const confetti  = useRef([...Array(8)].map(() => ({
    x: new Animated.Value(0),
    y: new Animated.Value(0),
    o: new Animated.Value(1),
  }))).current;

  const handleShare = () => {
    const text = `I scored ${pct}% on ${company?.name || "MysteryVerse"} ${category} quiz! \nLevel ${level}  ${correct}/${total} correct\nCan you beat me?  #MysteryVerse`;
    if (Platform.OS === "web" && navigator.share) {
      navigator.share({ title: "MysteryVerse Score", text });
    } else if (Platform.OS === "web") {
      navigator.clipboard?.writeText(text);
      alert("Score copied to clipboard! Paste it anywhere ");
    }
  };

  useEffect(() => {
    if (pct === 100) markPerfect(user);
    Animated.sequence([
      Animated.spring(scalePop, { toValue: 1, tension: 80, friction: 6, useNativeDriver: true }),
      Animated.timing(fadeIn,   { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();

    // Star pop-in, staggered
    const starCount = passed ? 3 : correct >= total * 0.6 ? 2 : 1;
    starsAnim.slice(0, starCount).forEach((anim, i) => {
      Animated.sequence([
        Animated.delay(i * 180),
        Animated.spring(anim, { toValue: 1, tension: 100, friction: 5, useNativeDriver: true }),
      ]).start();
    });

    // Confetti if passed
    if (passed) {
      confetti.forEach((c, i) => {
        const angle = (i / confetti.length) * Math.PI * 2;
        Animated.parallel([
          Animated.timing(c.x, { toValue: Math.cos(angle) * 120, duration: 800, useNativeDriver: true }),
          Animated.timing(c.y, { toValue: Math.sin(angle) * 100 - 80, duration: 800, useNativeDriver: true }),
          Animated.sequence([
            Animated.delay(500),
            Animated.timing(c.o, { toValue: 0, duration: 400, useNativeDriver: true }),
          ]),
        ]).start();
      });
    }
  }, []);

  const mainPhrase = passed
    ? PASS_PHRASES[Math.floor(Math.random() * PASS_PHRASES.length)]
    : FAIL_PHRASES[Math.floor(Math.random() * FAIL_PHRASES.length)];

  const encouragement = ENCOURAGE[Math.floor(Math.random() * ENCOURAGE.length)];
  const starsFilled = passed ? 3 : correct >= total * 0.6 ? 2 : 1;

  const CONFETTI_EMOJIS = ["","","","","","","",""];

  return (
    <SafeAreaView style={s.container}>
      {/* Confetti burst */}
      {passed && confetti.map((c, i) => (
        <Animated.Text
          key={i}
          style={[s.confettiPiece, {
            opacity: c.o,
            transform: [{ translateX: c.x }, { translateY: c.y }],
          }]}
        >
          {CONFETTI_EMOJIS[i]}
        </Animated.Text>
      ))}

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Score circle */}
        <Animated.View style={[s.scoreWrap, { transform: [{ scale: scalePop }] }]}>
          <View style={[s.scoreCircle, { borderColor: passed ? "#39ff8f" : "#ff6b6b" }]}>
            <View style={[s.scoreGlow, { backgroundColor: passed ? "#39ff8f22" : "#ff6b6b22" }]} />
            <Text style={[s.scorePct, { color: passed ? "#39ff8f" : "#ff6b6b" }]}>{pct}%</Text>
            <Text style={s.scoreDetail}>{correct}/{total}</Text>
          </View>
        </Animated.View>

        {/* Stars */}
        <Animated.View style={[s.starsRow, { opacity: fadeIn }]}>
          {[0, 1, 2].map(i => (
            <Animated.Text
              key={i}
              style={[s.star, { transform: [{ scale: starsAnim[i] }] }]}
            >
              {i < starsFilled ? "" : ""}
            </Animated.Text>
          ))}
        </Animated.View>

        {/* Phrase */}
        <Animated.View style={{ opacity: fadeIn }}>
          <Text style={[s.phrase, { color: passed ? "#39ff8f" : "#ffd060" }]}>
            {mainPhrase}
          </Text>

          <View style={[s.resultBadge, { borderColor: passed ? "#39ff8f33" : "#ff6b6b33" }]}>
            <Text style={[s.resultBadgeText, { color: passed ? "#39ff8f" : "#ff6b6b" }]}>
              {passed ? " LEVEL PASSED" : " NEED 90% TO PASS"}
            </Text>
          </View>

          <Text style={s.company}>{company?.emoji} {company?.name}  Level {level}  {category}</Text>

          {!passed && (
            <View style={s.encBox}>
              <Text style={s.encText}>{encouragement}</Text>
            </View>
          )}
        </Animated.View>

        {/* Breakdown */}
        <Animated.View style={[s.breakdown, { opacity: fadeIn }]}>
          <View style={s.bdItem}>
            <Text style={s.bdVal}>{correct}</Text>
            <Text style={s.bdLabel}>CORRECT</Text>
          </View>
          <View style={[s.bdDivider]} />
          <View style={s.bdItem}>
            <Text style={[s.bdVal, { color: "#ff6b6b" }]}>{total - correct}</Text>
            <Text style={s.bdLabel}>WRONG</Text>
          </View>
          <View style={s.bdDivider} />
          <View style={s.bdItem}>
            <Text style={[s.bdVal, { color: "#ffd060" }]}>{pct}%</Text>
            <Text style={s.bdLabel}>SCORE</Text>
          </View>
        </Animated.View>

        {/* Share button */}
        <TouchableOpacity style={[s.btn, s.btnShare]} onPress={handleShare}>
          <Text style={s.btnPrimaryText}>  Share My Score</Text>
        </TouchableOpacity>

        {/* Buttons */}
        <Animated.View style={[s.buttons, { opacity: fadeIn }]}>
          {passed ? (
            <TouchableOpacity
              style={[s.btn, s.btnPrimary]}
              onPress={() => navigation.navigate("Interview", { user })}
            >
              <Text style={s.btnPrimaryText}>Next Level </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[s.btn, s.btnRetry]}
              onPress={() => navigation.replace("Quiz", { user, company, category, level, levelKey })}
            >
              <Text style={s.btnPrimaryText}>Retry Level </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[s.btn, s.btnOutline]}
            onPress={() => navigation.navigate("Interview", { user })}
          >
            <Text style={s.btnOutlineText}>All Levels</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[s.btn, s.btnOutline]}
            onPress={() => navigation.navigate("Home", { user })}
          >
            <Text style={s.btnOutlineText}> Home</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020408" },
  scroll: { paddingHorizontal: 28, paddingTop: 40, paddingBottom: 48, alignItems: "center" },

  confettiPiece: {
    position: "absolute", top: "35%", left: "46%",
    fontSize: 22, zIndex: 10,
  },

  // Score circle
  scoreWrap: { alignItems: "center", marginBottom: 24 },
  scoreCircle: {
    width: 160, height: 160, borderRadius: 80,
    borderWidth: 3, alignItems: "center", justifyContent: "center",
    backgroundColor: "#0c1220", overflow: "hidden",
  },
  scoreGlow: {
    position: "absolute", width: 160, height: 160, borderRadius: 80,
  },
  scorePct:    { fontSize: 48, fontWeight: "900" },
  scoreDetail: { color: "#7a8baa", fontSize: 14, fontWeight: "600", marginTop: 2 },

  // Stars
  starsRow: { flexDirection: "row", gap: 8, marginBottom: 20 },
  star: { fontSize: 40 },

  // Phrase
  phrase: {
    fontSize: 22, fontWeight: "900", textAlign: "center",
    marginBottom: 16, lineHeight: 30,
  },
  resultBadge: {
    alignSelf: "center",
    borderWidth: 1, borderRadius: 20,
    paddingHorizontal: 20, paddingVertical: 8, marginBottom: 12,
  },
  resultBadgeText: { fontSize: 13, fontWeight: "800", letterSpacing: 1 },
  company: { color: "#7a8baa", fontSize: 13, textAlign: "center", marginBottom: 16 },

  encBox: {
    backgroundColor: "#0c1220", borderRadius: 14,
    borderWidth: 1, borderColor: "#1a2235",
    padding: 16, marginBottom: 8,
  },
  encText: { color: "#7a8baa", fontSize: 14, textAlign: "center", fontStyle: "italic" },

  // Breakdown
  breakdown: {
    flexDirection: "row", backgroundColor: "#0c1220",
    borderRadius: 16, borderWidth: 1, borderColor: "#1a2235",
    padding: 20, width: "100%", marginBottom: 28, marginTop: 8,
  },
  bdItem:    { flex: 1, alignItems: "center" },
  bdVal:     { color: "#39ff8f", fontSize: 28, fontWeight: "900" },
  bdLabel:   { color: "#3d4d66", fontSize: 10, fontWeight: "700", letterSpacing: 1, marginTop: 2 },
  bdDivider: { width: 1, backgroundColor: "#1a2235" },

  // Buttons
  buttons: { width: "100%", gap: 12 },
  btn: { borderRadius: 14, paddingVertical: 16, alignItems: "center" },
  btnPrimary: {
    backgroundColor: "#39ff8f",
    shadowColor: "#39ff8f", shadowOpacity: 0.4, shadowRadius: 16, elevation: 8,
  },
  btnRetry: {
    backgroundColor: "#b06eff",
    shadowColor: "#b06eff", shadowOpacity: 0.4, shadowRadius: 16, elevation: 8,
  },
  btnPrimaryText: { color: "#020408", fontSize: 17, fontWeight: "900" },
  btnShare: {
    backgroundColor: "#0077b5",
    shadowColor: "#0077b5", shadowOpacity: 0.4, shadowRadius: 16, elevation: 8,
    marginBottom: 8,
  },
  btnOutline: {
    borderWidth: 1, borderColor: "#1a2235", backgroundColor: "#0c1220",
  },
  btnOutlineText: { color: "#7a8baa", fontSize: 15, fontWeight: "700" },
});
