// screens/HomeScreen.js
import { useState, useEffect, useRef } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  Animated, Dimensions, Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import SplashScreen from "./SplashScreen";
import AppFooter from "../components/AppFooter";
import { loadUserStats, updateStreak, BADGES } from "../data/userStats";

const { width: SW } = Dimensions.get("window");

function useWindowWidth() {
  const [w, setW] = useState(SW);
  useEffect(() => {
    if (Platform.OS !== "web") return;
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}

const SESSION_KEY = "mv_session";

const DAILY_QUESTIONS = [
  { q:"What is the time complexity of binary search?", opts:["O(n)","O(log n)","O(n)","O(1)"], ans:1, exp:"Binary search halves the search space each step  O(log n)" },
  { q:"Which data structure uses LIFO?", opts:["Queue","Stack","Heap","Tree"], ans:1, exp:"Stack uses Last In First Out (LIFO)" },
  { q:"What does SQL JOIN do?", opts:["Delete rows","Combine rows from tables","Sort results","Group data"], ans:1, exp:"JOIN combines rows from two or more tables" },
  { q:"What is a REST API?", opts:["A database","A UI framework","An architectural style for web services","A programming language"], ans:2, exp:"REST is an architectural style using HTTP for web services" },
  { q:"What is polymorphism?", opts:["One interface, many forms","Only inheritance","Data hiding","None"], ans:0, exp:"Polymorphism means one interface can have many implementations" },
  { q:"What is Git used for?", opts:["Database management","Version control","UI design","Cloud hosting"], ans:1, exp:"Git is a distributed version control system" },
  { q:"What is a primary key?", opts:["First column","Uniquely identifies each row","Foreign reference","Auto increment"], ans:1, exp:"A primary key uniquely identifies each record in a table" },
];

const CARDS = [
  { id:"escape",      title:"Escape Room",      subtitle:"4 Rooms  100 Levels",         desc:"Crack codes, solve logic, conquer math & mystery", emoji:"", color:"#b06eff", glow:"#b06eff", screen:"Levels",      gradient:"#1a0d2e" },
  { id:"interview",   title:"Interview Quest",   subtitle:"40+ Companies  5 Levels each", desc:"FAANG + service companies  Duolingo style",        emoji:"", color:"#00e5ff", glow:"#00e5ff", screen:"Interview",   gradient:"#001a2e" },
  { id:"multiplayer", title:"Battle Arena",      subtitle:"2-4 Players  Real-time",       desc:"Challenge friends to quiz battles",                  emoji:"", color:"#ff6b6b", glow:"#ff6b6b", screen:"Multiplayer", gradient:"#2e0d0d" },
  { id:"leaderboard", title:"Leaderboard",       subtitle:"Global Rankings",               desc:"See where you stand among all players",              emoji:"", color:"#ffd060", glow:"#ffd060", screen:"Leaderboard", gradient:"#2e1d00" },
];

export default function HomeScreen({ navigation, route }) {
  const user = route?.params?.user || "Guest";
  const [showSplash, setShowSplash] = useState(true);
  const [streak, setStreak] = useState(0);
  const [xp, setXp] = useState(0);
  const [badges, setBadges] = useState([]);
  const [dailyDone, setDailyDone] = useState(false);
  const [dailyQ, setDailyQ] = useState(null);
  const [dailySelected, setDailySelected] = useState(null);
  const [showDaily, setShowDaily] = useState(false);
  const [activeIdx] = useState(0);
  const screenW = useWindowWidth();
  const isDesktop = screenW >= 768;

  const headerFade = useRef(new Animated.Value(0)).current;
  const cardsFade  = useRef(new Animated.Value(0)).current;
  const pulseAnim  = useRef(new Animated.Value(1)).current;
  const scrollX    = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadStats();
    Animated.stagger(200, [
      Animated.timing(headerFade, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(cardsFade,  { toValue: 1, duration: 700, useNativeDriver: true }),
    ]).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1,    duration: 1200, useNativeDriver: true }),
      ])
    ).start();
    // Pick daily question based on day of year
    const dayIdx = Math.floor(Date.now() / 86400000) % DAILY_QUESTIONS.length;
    setDailyQ(DAILY_QUESTIONS[dayIdx]);
  }, []);

  const loadStats = async () => {
    const newStreak = await updateStreak(user);
    const stats = await loadUserStats(user);
    setStreak(newStreak);
    setXp(stats.xp);
    const earned = BADGES.filter(b => b.check(stats));
    setBadges(earned);
    const todayKey = "daily_" + user + "_" + new Date().toDateString();
    const done = await AsyncStorage.getItem(todayKey);
    setDailyDone(!!done);
  };

  const handleDailyAnswer = async (idx) => {
    setDailySelected(idx);
    const todayKey = "daily_" + user + "_" + new Date().toDateString();
    await AsyncStorage.setItem(todayKey, "done");
    setDailyDone(true);
  };

  const handleLogout = async () => {
    const ok = Platform.OS === "web"
      ? window.confirm("Sign out of MysteryVerse?")
      : true;
    if (ok) {
      await AsyncStorage.removeItem(SESSION_KEY);
      navigation.replace("Auth");
    }
  };

  const level = Math.floor(xp / 500) + 1;
  const xpInLevel = xp % 500;
  const xpPct = (xpInLevel / 500) * 100;

  const greetHour = new Date().getHours();
  const greeting = greetHour < 12 ? "Good morning" : greetHour < 17 ? "Good afternoon" : "Good evening";

  const content = (
    <>
      <View style={s.orb1} />
      <View style={s.orb2} />

      {/* Header */}
      <Animated.View style={[s.header, { opacity: headerFade }]}>
        <View>
          <Text style={s.greeting}>{greeting},</Text>
          <Text style={s.username}>{user} </Text>
        </View>
        <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
          <Text style={s.logoutIcon}></Text>
        </TouchableOpacity>
      </Animated.View>

      {/* XP + Level bar */}
      <Animated.View style={[s.xpCard, { opacity: headerFade }]}>
        <View style={s.xpRow}>
          <View style={s.levelBadge}>
            <Text style={s.levelNum}>LV</Text>
            <Text style={s.levelVal}>{level}</Text>
          </View>
          <View style={s.xpInfo}>
            <View style={s.xpLabelRow}>
              <Text style={s.xpLabel}>{xpInLevel} XP</Text>
              <Text style={s.xpLabel}>500 XP</Text>
            </View>
            <View style={s.xpBarBg}>
              <View style={[s.xpBarFill, { width: xpPct + "%" }]} />
            </View>
          </View>
          {streak > 0 && (
            <Animated.View style={[s.streakBadge, { transform: [{ scale: pulseAnim }] }]}>
              <Text style={s.streakEmoji}></Text>
              <Text style={s.streakNum}>{streak}</Text>
            </Animated.View>
          )}
        </View>
      </Animated.View>

      {/* Daily Challenge */}
      <Animated.View style={[s.dailyCard, { opacity: headerFade }]}>
        <TouchableOpacity onPress={() => setShowDaily(!showDaily)} style={s.dailyHeader}>
          <View style={s.dailyLeft}>
            <Text style={s.dailyEmoji}></Text>
            <View>
              <Text style={s.dailyTitle}>Daily Challenge</Text>
              <Text style={s.dailySub}>{dailyDone ? " Completed today!" : "Bonus XP available!"}</Text>
            </View>
          </View>
          <Text style={s.dailyArrow}>{showDaily ? "" : ""}</Text>
        </TouchableOpacity>
        {showDaily && dailyQ && (
          <View style={s.dailyBody}>
            <Text style={s.dailyQ}>{dailyQ.q}</Text>
            {dailyQ.opts.map((opt, i) => {
              const isCorrect = dailySelected !== null && i === dailyQ.ans;
              const isWrong   = dailySelected !== null && i === dailySelected && i !== dailyQ.ans;
              return (
                <TouchableOpacity
                  key={i}
                  style={[s.dailyOpt,
                    isCorrect ? s.dailyCorrect : isWrong ? s.dailyWrong :
                    dailySelected === i ? s.dailySelected : null
                  ]}
                  onPress={() => !dailyDone && handleDailyAnswer(i)}
                  disabled={dailyDone && dailySelected === null}
                >
                  <Text style={s.dailyOptText}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
            {dailySelected !== null && (
              <Text style={s.dailyExp}>{dailyQ.exp}</Text>
            )}
          </View>
        )}
      </Animated.View>

      {/* Badges */}
      {badges.length > 0 && (
        <Animated.View style={[s.badgesSection, { opacity: cardsFade }]}>
          <Text style={s.sectionTitle}>YOUR BADGES</Text>
          <View style={s.badgesRow}>
            {badges.map(b => (
              <View key={b.id} style={s.badgeItem}>
                <View style={s.badgeCircle}>
                  <Text style={s.badgeEmoji}>{b.emoji}</Text>
                </View>
                <Text style={s.badgeLabel}>{b.label}</Text>
              </View>
            ))}
          </View>
        </Animated.View>
      )}

      {/* Section title */}
      <Animated.View style={{ opacity: cardsFade }}>
        <Text style={s.sectionTitle}>WHERE TO EXPLORE</Text>
        <Text style={s.sectionSub}>Tap to enter a mode</Text>
      </Animated.View>

      {/* Cards */}
      {isDesktop ? (
        <Animated.View style={[s.desktopGrid, { opacity: cardsFade }]}>
          {CARDS.map((card) => (
            <TouchableOpacity
              key={card.id}
              style={[s.card, s.desktopCard, { backgroundColor: card.gradient, borderColor: card.color + "55" }]}
              onPress={() => navigation.navigate(card.screen, { user })}
              activeOpacity={0.9}
            >
              <View style={[s.cardGlow, { backgroundColor: card.glow + "22" }]} />
              <Text style={s.cardEmoji}>{card.emoji}</Text>
              <Text style={[s.cardTitle, { color: card.color }]}>{card.title}</Text>
              <Text style={s.cardSub}>{card.subtitle}</Text>
              <Text style={s.cardDesc}>{card.desc}</Text>
              <View style={[s.cardCta, { borderColor: card.color + "88" }]}>
                <Text style={[s.cardCtaText, { color: card.color }]}>Enter </Text>
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>
      ) : (
        <Animated.ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={SW - 56}
          decelerationRate="fast"
          contentContainerStyle={s.cardsScroll}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: true }
          )}
          scrollEventThrottle={16}
          style={{ opacity: cardsFade }}
        >
          {CARDS.map((card, idx) => {
            const inputRange = [(idx-1)*(SW-56), idx*(SW-56), (idx+1)*(SW-56)];
            const scale = scrollX.interpolate({ inputRange, outputRange: [0.92,1,0.92], extrapolate:"clamp" });
            return (
              <Animated.View key={card.id} style={[s.cardWrap, { transform: [{ scale }] }]}>
                <TouchableOpacity
                  style={[s.card, { backgroundColor: card.gradient, borderColor: card.color + "55" }]}
                  onPress={() => navigation.navigate(card.screen, { user })}
                  activeOpacity={0.9}
                >
                  <View style={[s.cardGlow, { backgroundColor: card.glow + "22" }]} />
                  <Text style={s.cardEmoji}>{card.emoji}</Text>
                  <Text style={[s.cardTitle, { color: card.color }]}>{card.title}</Text>
                  <Text style={s.cardSub}>{card.subtitle}</Text>
                  <Text style={s.cardDesc}>{card.desc}</Text>
                  <View style={[s.cardCta, { borderColor: card.color + "88" }]}>
                    <Text style={[s.cardCtaText, { color: card.color }]}>Enter </Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </Animated.ScrollView>
      )}

      {/* Dot indicators */}
      <Animated.View style={[s.dots, { opacity: cardsFade }]}>
        {CARDS.map((_, i) => (
          <View key={i} style={[s.dot, activeIdx === i && s.dotActive]} />
        ))}
      </Animated.View>

      {/* Quick stats row */}
      <Animated.View style={[s.statsRow, { opacity: cardsFade }]}>
        <View style={s.statBox}>
          <Text style={s.statVal}>{xp}</Text>
          <Text style={s.statLabel}>TOTAL XP</Text>
        </View>
        <View style={[s.statBox, s.statBoxMid]}>
          <Text style={s.statVal}>{streak}</Text>
          <Text style={s.statLabel}>DAY STREAK</Text>
        </View>
        <View style={s.statBox}>
          <Text style={s.statVal}>{level}</Text>
          <Text style={s.statLabel}>LEVEL</Text>
        </View>
      </Animated.View>

      {/* Voice settings shortcut */}
      <TouchableOpacity
        style={s.voiceShortcut}
        onPress={() => navigation.navigate("VoiceSettings", { user })}
      >
        <Text style={s.voiceShortcutIcon}></Text>
        <Text style={s.voiceShortcutText}>Voice Assistant Settings</Text>
        <Text style={s.voiceArrow}></Text>
      </TouchableOpacity>
      <AppFooter />
    </>
  );

  if (Platform.OS === "web") {
    return (
      <div style={{ backgroundColor:"#020408", minHeight:"100vh", overflowY:"auto", overflowX:"hidden", position:"fixed", top:0, left:0, right:0, bottom:0, scrollbarWidth:"none", msOverflowStyle:"none" }}>
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>
        {showSplash && (
          <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,zIndex:9999,pointerEvents:"all"}}>
            <SplashScreen variant="login" onDone={() => setShowSplash(false)} />
          </div>
        )}
        <div style={{ paddingBottom:48, maxWidth:1200, margin:"0 auto" }}>
          {content}
        </div>
      </div>
    );
  }

  return (
    <View style={s.container}>
      <Animated.ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>
        {content}
      </Animated.ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex:1, backgroundColor:"#020408" },
  scroll: { paddingBottom:48 },
  orb1: { position:"absolute", width:300, height:300, borderRadius:150, backgroundColor:"#b06eff14", top:-80, right:-100, zIndex:0 },
  orb2: { position:"absolute", width:200, height:200, borderRadius:100, backgroundColor:"#00e5ff0e", bottom:200, left:-60, zIndex:0 },
  header: { flexDirection:"row", justifyContent:"space-between", alignItems:"flex-start", paddingHorizontal:24, paddingTop:16, paddingBottom:8 },
  greeting: { color:"#7a8baa", fontSize:14, fontWeight:"500" },
  username: { color:"#f0f4ff", fontSize:26, fontWeight:"900", marginTop:2 },
  logoutBtn: { width:40, height:40, borderRadius:12, backgroundColor:"#0c1220", borderWidth:1, borderColor:"#1a2235", alignItems:"center", justifyContent:"center" },
  logoutIcon: { color:"#7a8baa", fontSize:20 },
  xpCard: { marginHorizontal:24, marginBottom:16, backgroundColor:"#0c1220", borderRadius:16, borderWidth:1, borderColor:"#1a2235", padding:16 },
  xpRow: { flexDirection:"row", alignItems:"center", gap:12 },
  levelBadge: { width:52, height:52, borderRadius:14, backgroundColor:"#1a0d2e", borderWidth:2, borderColor:"#b06eff66", alignItems:"center", justifyContent:"center" },
  levelNum: { color:"#b06eff", fontSize:9, fontWeight:"700", letterSpacing:1 },
  levelVal: { color:"#b06eff", fontSize:22, fontWeight:"900", lineHeight:24 },
  xpInfo: { flex:1 },
  xpLabelRow: { flexDirection:"row", justifyContent:"space-between", marginBottom:6 },
  xpLabel: { color:"#7a8baa", fontSize:11, fontWeight:"600" },
  xpBarBg: { height:7, backgroundColor:"#1a2235", borderRadius:4, overflow:"hidden" },
  xpBarFill: { height:"100%", backgroundColor:"#b06eff", borderRadius:4 },
  streakBadge: { alignItems:"center", backgroundColor:"#2e1a00", borderRadius:12, padding:8, borderWidth:1, borderColor:"#ffd06066" },
  streakEmoji: { fontSize:18 },
  streakNum: { color:"#ffd060", fontSize:14, fontWeight:"900" },

  // Daily Challenge
  dailyCard: { marginHorizontal:24, marginBottom:16, backgroundColor:"#0c1220", borderRadius:16, borderWidth:1, borderColor:"#ffd06044", overflow:"hidden" },
  dailyHeader: { flexDirection:"row", alignItems:"center", justifyContent:"space-between", padding:16 },
  dailyLeft: { flexDirection:"row", alignItems:"center", gap:12 },
  dailyEmoji: { fontSize:28 },
  dailyTitle: { color:"#ffd060", fontSize:15, fontWeight:"800" },
  dailySub: { color:"#7a8baa", fontSize:12, marginTop:2 },
  dailyArrow: { color:"#3d4d66", fontSize:14 },
  dailyBody: { paddingHorizontal:16, paddingBottom:16 },
  dailyQ: { color:"#f0f4ff", fontSize:15, fontWeight:"700", marginBottom:12 },
  dailyOpt: { backgroundColor:"#1a2235", borderRadius:10, padding:12, marginBottom:8 },
  dailySelected: { backgroundColor:"#b06eff33", borderWidth:1, borderColor:"#b06eff" },
  dailyCorrect: { backgroundColor:"#39ff8f22", borderWidth:1, borderColor:"#39ff8f" },
  dailyWrong: { backgroundColor:"#ff6b6b22", borderWidth:1, borderColor:"#ff6b6b" },
  dailyOptText: { color:"#f0f4ff", fontSize:14 },
  dailyExp: { color:"#7a8baa", fontSize:13, fontStyle:"italic", marginTop:8, lineHeight:18 },

  // Badges
  badgesSection: { marginHorizontal:24, marginBottom:16 },
  badgesRow: { flexDirection:"row", flexWrap:"wrap", gap:12, marginTop:8 },
  badgeItem: { alignItems:"center", width:64 },
  badgeCircle: { width:52, height:52, borderRadius:26, backgroundColor:"#1a0d2e", borderWidth:2, borderColor:"#b06eff44", alignItems:"center", justifyContent:"center", marginBottom:4 },
  badgeEmoji: { fontSize:24 },
  badgeLabel: { color:"#7a8baa", fontSize:10, fontWeight:"600", textAlign:"center" },

  sectionTitle: { color:"#3d4d66", fontSize:11, fontWeight:"700", letterSpacing:3, paddingHorizontal:24, marginBottom:4 },
  sectionSub: { color:"#3d4d66", fontSize:12, paddingHorizontal:24, marginBottom:16 },
  cardsScroll: { paddingHorizontal:24, gap:16 },
  cardWrap: { width: SW - 72 },
  card: { borderRadius:24, borderWidth:1, padding:28, overflow:"hidden", minHeight:260 },
  cardGlow: { position:"absolute", width:200, height:200, borderRadius:100, top:-50, right:-50 },
  cardEmoji: { fontSize:52, marginBottom:12 },
  cardTitle: { fontSize:26, fontWeight:"900", marginBottom:4 },
  cardSub: { color:"#7a8baa", fontSize:13, fontWeight:"600", marginBottom:8 },
  cardDesc: { color:"#7a8baa", fontSize:14, lineHeight:20, marginBottom:20 },
  cardCta: { alignSelf:"flex-start", borderWidth:1, borderRadius:10, paddingHorizontal:16, paddingVertical:8 },
  cardCtaText: { fontWeight:"700", fontSize:14 },
  dots: { flexDirection:"row", justifyContent:"center", gap:6, marginTop:16, marginBottom:28 },
  dot: { width:6, height:6, borderRadius:3, backgroundColor:"#1a2235" },
  dotActive: { width:18, backgroundColor:"#b06eff" },
  statsRow: { flexDirection:"row", marginHorizontal:24, gap:12, marginBottom:20 },
  statBox: { flex:1, backgroundColor:"#0c1220", borderRadius:14, borderWidth:1, borderColor:"#1a2235", padding:14, alignItems:"center" },
  statBoxMid: { borderColor:"#ffd06033" },
  statVal: { color:"#f0f4ff", fontSize:22, fontWeight:"900" },
  statLabel: { color:"#3d4d66", fontSize:10, fontWeight:"700", letterSpacing:1, marginTop:2 },
  voiceShortcut: { marginHorizontal:24, marginBottom:24, backgroundColor:"#0c1220", borderRadius:14, borderWidth:1, borderColor:"#1a2235", padding:16, flexDirection:"row", alignItems:"center", gap:12 },
  voiceShortcutIcon: { fontSize:22 },
  voiceShortcutText: { flex:1, color:"#7a8baa", fontSize:15, fontWeight:"600" },
  voiceArrow: { color:"#3d4d66", fontSize:22 },
  desktopGrid: { flexDirection:"row", flexWrap:"wrap", paddingHorizontal:24, gap:16, marginBottom:8 },
  desktopCard: { width:"47%", minHeight:220 },
});