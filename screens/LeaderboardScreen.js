// screens/LeaderboardScreen.js — NEW FILE, nothing existing changed
import { useState, useEffect, useRef } from "react";
import useWebScroll from "../hooks/useWebScroll";
import AppFooter from "../components/AppFooter";
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, SafeAreaView, Animated, RefreshControl,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://192.168.1.2:8080";

const TABS = ["Global", "This Week", "Friends"];

const RANK_COLORS = ["#ffd700", "#c0c0c0", "#cd7f32"];
const RANK_EMOJIS = ["🥇", "🥈", "🥉"];

export default function LeaderboardScreen({ navigation, route }) {
  useWebScroll();
  const { user } = route.params || {};
  const [tab, setTab]             = useState(0);
  const [players, setPlayers]     = useState([]);
  const [myRank, setMyRank]       = useState(null);
  const [myScore, setMyScore]     = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading]     = useState(true);

  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    loadData();
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 9, useNativeDriver: true }),
    ]).start();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Try to get from backend
      const res = await fetch(`${API_URL}/api/leaderboard/global`);
      if (res.ok) {
        const data = await res.json();
        setPlayers(data.players || []);
        const myEntry = data.players?.find(p => p.username === user);
        if (myEntry) {
          setMyRank(myEntry.rank);
          setMyScore(myEntry.score);
        }
        setLoading(false);
        return;
      }
    } catch (_) {}

    // Fallback: build leaderboard from local storage
    await buildLocalLeaderboard();
    setLoading(false);
  };

  const buildLocalLeaderboard = async () => {
    try {
      // Get all keys from AsyncStorage
      const keys = await AsyncStorage.getAllKeys();
      const scoreKeys = keys.filter(k => k.startsWith("levels_") || k.startsWith("interview_levels_"));

      const userScores = {};

      for (const key of scoreKeys) {
        const raw = await AsyncStorage.getItem(key);
        if (!raw) continue;
        const data = JSON.parse(raw);
        const username = key.replace("levels_", "").replace("interview_levels_", "");
        const score = Object.values(data).reduce((a, b) => {
          if (typeof b === "number") return a + b;
          if (b === "passed") return a + 1;
          return a;
        }, 0);
        userScores[username] = (userScores[username] || 0) + score;
      }

      // Add current user if not present
      if (!userScores[user]) userScores[user] = 0;

      // Convert to sorted array
      const sorted = Object.entries(userScores)
        .map(([username, score]) => ({ username, score }))
        .sort((a, b) => b.score - a.score)
        .map((p, i) => ({ ...p, rank: i + 1 }));

      setPlayers(sorted);
      const me = sorted.find(p => p.username === user);
      if (me) { setMyRank(me.rank); setMyScore(me.score); }
    } catch (e) {
      setPlayers([]);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const getScoreLabel = (score) => {
    if (score >= 100) return "Legend 🌟";
    if (score >= 50)  return "Expert 💎";
    if (score >= 20)  return "Rising ⚡";
    return "Beginner 🌱";
  };

  return (
    <SafeAreaView style={s.container}>
      {/* Background orbs */}
      <View style={s.orb1} />
      <View style={s.orb2} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#b06eff" />}
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

          {/* Header */}
          <View style={s.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
              <Text style={s.backText}>← Back</Text>
            </TouchableOpacity>
            <Text style={s.pageTitle}>🏆 Leaderboard</Text>
            <Text style={s.pageSub}>Top players this season</Text>
          </View>

          {/* My Rank Card */}
          <View style={s.myCard}>
            <View style={s.myCardLeft}>
              <Text style={s.myRankLabel}>YOUR RANK</Text>
              <Text style={s.myRankNum}>#{myRank || "—"}</Text>
            </View>
            <View style={s.myCardMid}>
              <View style={s.myAvatar}>
                <Text style={s.myAvatarText}>{user?.[0]?.toUpperCase() || "?"}</Text>
              </View>
              <Text style={s.myUsername}>{user}</Text>
              <Text style={s.myLabel}>{getScoreLabel(myScore)}</Text>
            </View>
            <View style={s.myCardRight}>
              <Text style={s.myScoreLabel}>SCORE</Text>
              <Text style={s.myScoreNum}>{myScore}</Text>
            </View>
          </View>

          {/* Tabs */}
          <View style={s.tabs}>
            {TABS.map((t, i) => (
              <TouchableOpacity
                key={t}
                style={[s.tab, tab === i && s.tabActive]}
                onPress={() => setTab(i)}
              >
                <Text style={[s.tabText, tab === i && s.tabTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Top 3 Podium */}
          {players.length >= 3 && (
            <View style={s.podium}>
              {/* 2nd place */}
              <View style={[s.podiumItem, s.podium2]}>
                <Text style={s.podiumEmoji}>🥈</Text>
                <View style={[s.podiumAvatar, { borderColor: "#c0c0c0" }]}>
                  <Text style={s.podiumAvatarText}>{players[1]?.username?.[0]?.toUpperCase()}</Text>
                </View>
                <Text style={s.podiumName} numberOfLines={1}>{players[1]?.username}</Text>
                <Text style={[s.podiumScore, { color: "#c0c0c0" }]}>{players[1]?.score}</Text>
                <View style={[s.podiumBar, { height: 60, backgroundColor: "#c0c0c022" }]}>
                  <Text style={s.podiumRank}>2</Text>
                </View>
              </View>

              {/* 1st place */}
              <View style={[s.podiumItem, s.podium1]}>
                <Text style={s.podiumEmoji}>👑</Text>
                <View style={[s.podiumAvatar, { borderColor: "#ffd700", width: 60, height: 60, borderRadius: 30 }]}>
                  <Text style={[s.podiumAvatarText, { fontSize: 24 }]}>{players[0]?.username?.[0]?.toUpperCase()}</Text>
                </View>
                <Text style={s.podiumName} numberOfLines={1}>{players[0]?.username}</Text>
                <Text style={[s.podiumScore, { color: "#ffd700" }]}>{players[0]?.score}</Text>
                <View style={[s.podiumBar, { height: 80, backgroundColor: "#ffd70022" }]}>
                  <Text style={s.podiumRank}>1</Text>
                </View>
              </View>

              {/* 3rd place */}
              <View style={[s.podiumItem, s.podium3]}>
                <Text style={s.podiumEmoji}>🥉</Text>
                <View style={[s.podiumAvatar, { borderColor: "#cd7f32" }]}>
                  <Text style={s.podiumAvatarText}>{players[2]?.username?.[0]?.toUpperCase()}</Text>
                </View>
                <Text style={s.podiumName} numberOfLines={1}>{players[2]?.username}</Text>
                <Text style={[s.podiumScore, { color: "#cd7f32" }]}>{players[2]?.score}</Text>
                <View style={[s.podiumBar, { height: 40, backgroundColor: "#cd7f3222" }]}>
                  <Text style={s.podiumRank}>3</Text>
                </View>
              </View>
            </View>
          )}

          {/* Full List */}
          <View style={s.list}>
            <Text style={s.listTitle}>All Rankings</Text>
            {players.map((p, i) => {
              const isMe = p.username === user;
              const isTop3 = i < 3;
              return (
                <View
                  key={p.username + i}
                  style={[
                    s.listItem,
                    isMe && s.listItemMe,
                    isTop3 && { borderColor: RANK_COLORS[i] + "44" },
                  ]}
                >
                  <View style={s.listRank}>
                    {isTop3
                      ? <Text style={s.listRankEmoji}>{RANK_EMOJIS[i]}</Text>
                      : <Text style={[s.listRankNum, isMe && { color: "#b06eff" }]}>#{p.rank}</Text>
                    }
                  </View>

                  <View style={[s.listAvatar, isMe && { borderColor: "#b06eff", backgroundColor: "#1a0d2e" }]}>
                    <Text style={[s.listAvatarText, isMe && { color: "#b06eff" }]}>
                      {p.username?.[0]?.toUpperCase()}
                    </Text>
                  </View>

                  <View style={s.listInfo}>
                    <Text style={[s.listName, isMe && { color: "#b06eff" }]}>
                      {p.username} {isMe ? "👈 You" : ""}
                    </Text>
                    <Text style={s.listLabel}>{getScoreLabel(p.score)}</Text>
                  </View>

                  <View style={s.listScoreBox}>
                    <Text style={[s.listScore, isMe && { color: "#b06eff" }]}>{p.score}</Text>
                    <Text style={s.listScoreLabel}>pts</Text>
                  </View>
                </View>
              );
            })}
          </View>

          <View style={s.refreshHint}>
            <Text style={s.refreshHintText}>↓ Pull to refresh</Text>
          </View>

          <View style={{ height: 40 }} />
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020408" },
  orb1: { position:"absolute", width:280, height:280, borderRadius:140, backgroundColor:"#b06eff10", top:-60, right:-80 },
  orb2: { position:"absolute", width:200, height:200, borderRadius:100, backgroundColor:"#ffd06010", bottom:100, left:-60 },

  header: { padding: 24, paddingBottom: 8 },
  back: { marginBottom: 12 },
  backText: { color: "#7a8baa", fontSize: 16 },
  pageTitle: { color: "#f0f4ff", fontSize: 28, fontWeight: "900", textAlign: "center" },
  pageSub: { color: "#3d4d66", fontSize: 13, textAlign: "center", marginTop: 4 },

  // My card
  myCard: {
    margin: 20, marginTop: 8,
    backgroundColor: "#0c1220", borderRadius: 20,
    borderWidth: 2, borderColor: "#b06eff44",
    padding: 20, flexDirection: "row",
    alignItems: "center", justifyContent: "space-between",
  },
  myCardLeft: { alignItems: "center" },
  myRankLabel: { color: "#3d4d66", fontSize: 10, fontWeight: "700", letterSpacing: 2 },
  myRankNum: { color: "#b06eff", fontSize: 28, fontWeight: "900" },
  myCardMid: { alignItems: "center" },
  myAvatar: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: "#1a0d2e", borderWidth: 2, borderColor: "#b06eff",
    alignItems: "center", justifyContent: "center", marginBottom: 6,
  },
  myAvatarText: { color: "#b06eff", fontSize: 22, fontWeight: "900" },
  myUsername: { color: "#f0f4ff", fontSize: 15, fontWeight: "700" },
  myLabel: { color: "#7a8baa", fontSize: 11, marginTop: 2 },
  myCardRight: { alignItems: "center" },
  myScoreLabel: { color: "#3d4d66", fontSize: 10, fontWeight: "700", letterSpacing: 2 },
  myScoreNum: { color: "#ffd060", fontSize: 28, fontWeight: "900" },

  // Tabs
  tabs: {
    flexDirection: "row", marginHorizontal: 20, marginBottom: 20,
    backgroundColor: "#0c1220", borderRadius: 14,
    borderWidth: 1, borderColor: "#1a2235", padding: 4,
  },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 11, alignItems: "center" },
  tabActive: { backgroundColor: "#1a0d2e", borderWidth: 1, borderColor: "#b06eff66" },
  tabText: { color: "#7a8baa", fontWeight: "700", fontSize: 13 },
  tabTextActive: { color: "#b06eff" },

  // Podium
  podium: {
    flexDirection: "row", alignItems: "flex-end",
    justifyContent: "center", paddingHorizontal: 20,
    marginBottom: 24, gap: 8,
  },
  podiumItem: { alignItems: "center", flex: 1 },
  podium1: { marginBottom: 0 },
  podium2: { marginBottom: 0 },
  podium3: { marginBottom: 0 },
  podiumEmoji: { fontSize: 24, marginBottom: 4 },
  podiumAvatar: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: "#0c1220", borderWidth: 2,
    alignItems: "center", justifyContent: "center", marginBottom: 6,
  },
  podiumAvatarText: { color: "#f0f4ff", fontSize: 18, fontWeight: "900" },
  podiumName: { color: "#f0f4ff", fontSize: 11, fontWeight: "700", marginBottom: 4, textAlign: "center" },
  podiumScore: { fontSize: 15, fontWeight: "900", marginBottom: 6 },
  podiumBar: {
    width: "100%", borderRadius: 8,
    alignItems: "center", justifyContent: "flex-end", paddingBottom: 8,
  },
  podiumRank: { color: "#f0f4ff", fontSize: 18, fontWeight: "900" },

  // List
  list: { paddingHorizontal: 20 },
  listTitle: { color: "#3d4d66", fontSize: 11, fontWeight: "700", letterSpacing: 2, marginBottom: 12 },
  listItem: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#0c1220", borderRadius: 14,
    borderWidth: 1, borderColor: "#1a2235",
    padding: 14, marginBottom: 8, gap: 12,
  },
  listItemMe: {
    backgroundColor: "#1a0d2e", borderColor: "#b06eff44",
  },
  listRank: { width: 36, alignItems: "center" },
  listRankEmoji: { fontSize: 20 },
  listRankNum: { color: "#3d4d66", fontSize: 16, fontWeight: "900" },
  listAvatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: "#1a2235", borderWidth: 1, borderColor: "#1a2235",
    alignItems: "center", justifyContent: "center",
  },
  listAvatarText: { color: "#7a8baa", fontSize: 16, fontWeight: "900" },
  listInfo: { flex: 1 },
  listName: { color: "#f0f4ff", fontSize: 14, fontWeight: "700" },
  listLabel: { color: "#3d4d66", fontSize: 11, marginTop: 2 },
  listScoreBox: { alignItems: "center" },
  listScore: { color: "#ffd060", fontSize: 18, fontWeight: "900" },
  listScoreLabel: { color: "#3d4d66", fontSize: 10 },

  refreshHint: { alignItems: "center", marginTop: 8 },
  refreshHintText: { color: "#1a2235", fontSize: 12 },
});
