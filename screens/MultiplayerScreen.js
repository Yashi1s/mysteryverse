// screens/MultiplayerScreen.js
// Real-time multiplayer using your Java WebSocket backend
import { useState, useEffect, useRef } from "react";
import useWebScroll from "../hooks/useWebScroll";
import AppFooter from "../components/AppFooter";
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView,
  TextInput, Animated, ScrollView, Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://192.168.1.2:8080";
const WS_URL  = "ws://192.168.1.2:8080/ws/websocket";

// Simple STOMP over raw WebSocket (no library needed)
function createSTOMP(url, roomCode, onMessage) {
  const ws = new WebSocket(url);
  ws.onopen = () => {
    // STOMP CONNECT
    ws.send("CONNECT\naccept-version:1.1\nheart-beat:0,0\n\n\0");
  };
  ws.onmessage = (e) => {
    const data = e.data;
    if (data.startsWith("CONNECTED")) {
      // Subscribe to room topic
      ws.send(`SUBSCRIBE\nid:sub-0\ndestination:/topic/room/${roomCode}\n\n\0`);
    } else if (data.startsWith("MESSAGE")) {
      const body = data.split("\n\n")[1]?.replace(/\0/g, "");
      if (body) {
        try { onMessage(JSON.parse(body)); } catch (_) {}
      }
    }
  };
  return ws;
}

const QUIZ_QUESTIONS = [
  { q: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], ans: 1 },
  { q: "Which data structure uses LIFO?", options: ["Queue", "Stack", "Heap", "Tree"], ans: 1 },
  { q: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Logic", "System Query List", "Standard Query Layer"], ans: 0 },
  { q: "Which sorting algorithm is fastest on average?", options: ["Bubble Sort", "Insertion Sort", "Quick Sort", "Selection Sort"], ans: 2 },
  { q: "What is a primary key?", options: ["A foreign key", "Unique identifier for a row", "Index field", "Auto increment"], ans: 1 },
  { q: "OOP stands for?", options: ["Object Oriented Programming", "Open Object Protocol", "Ordered Object Processing", "None"], ans: 0 },
  { q: "Which is NOT a JavaScript framework?", options: ["React", "Angular", "Django", "Vue"], ans: 2 },
  { q: "What does API stand for?", options: ["Application Programming Interface", "App Protocol Integration", "Auto Process Interface", "None"], ans: 0 },
  { q: "Which HTTP method is used to update data?", options: ["GET", "POST", "PUT", "DELETE"], ans: 2 },
  { q: "What is a pointer in C?", options: ["A variable that stores address", "A loop", "A function", "A data type"], ans: 0 },
];

export default function MultiplayerScreen({ navigation, route }) {
  useWebScroll();
  const { user } = route.params || {};
  const [screen, setScreen]       = useState("lobby"); // lobby | waiting | playing | result
  const [roomCode, setRoomCode]   = useState("");
  const [inputCode, setInputCode] = useState("");
  const [opponent, setOpponent]   = useState(null);
  const [myScore, setMyScore]     = useState(0);
  const [oppScore, setOppScore]   = useState(0);
  const [qIndex, setQIndex]       = useState(0);
  const [selected, setSelected]   = useState(null);
  const [winner, setWinner]       = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [timeLeft, setTimeLeft]   = useState(15);
  const wsRef    = useRef(null);
  const timerRef = useRef(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.05, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1,    duration: 800, useNativeDriver: true }),
      ])
    ).start();
    return () => { wsRef.current?.close(); clearInterval(timerRef.current); };
  }, []);

  useEffect(() => {
    if (screen === "playing") {
      setTimeLeft(15);
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(timerRef.current); handleAnswer(-1); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [screen, qIndex]);

  const connectWS = (code) => {
    wsRef.current?.close();
    const ws = createSTOMP(WS_URL, code, (msg) => {
      if (msg.type === "GAME_START") {
        const opp = msg.player1 === user ? msg.player2 : msg.player1;
        setOpponent(opp);
        setScreen("playing");
      } else if (msg.type === "GAME_OVER") {
        clearInterval(timerRef.current);
        setWinner(msg.winner);
        setScreen("result");
      } else if (msg.type === "OPP_SCORE") {
        setOppScore(msg.score);
      }
    });
    wsRef.current = ws;
  };

  const createRoom = async () => {
    setLoading(true); setError("");
    try {
      const res = await fetch(`${API_URL}/api/multiplayer/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user, level: 1 }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed"); setLoading(false); return; }
      setRoomCode(data.roomCode);
      connectWS(data.roomCode);
      setScreen("waiting");
    } catch { setError("Cannot reach server. Is the API running?"); }
    setLoading(false);
  };

  const joinRoom = async () => {
    if (!inputCode.trim()) { setError("Enter a room code!"); return; }
    setLoading(true); setError("");
    try {
      const code = inputCode.trim().toUpperCase();
      connectWS(code);
      // small delay for WS to connect then join
      setTimeout(async () => {
        const res = await fetch(`${API_URL}/api/multiplayer/join`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: user, roomCode: code }),
        });
        const data = await res.json();
        if (!res.ok) { setError(data.error || "Failed to join"); setLoading(false); return; }
        setRoomCode(code);
        setOpponent(data.player1);
        setScreen("playing");
      }, 800);
    } catch { setError("Cannot reach server. Is the API running?"); }
    setLoading(false);
  };

  const handleAnswer = async (idx) => {
    if (selected !== null) return;
    clearInterval(timerRef.current);
    setSelected(idx);
    const correct = idx === QUIZ_QUESTIONS[qIndex].ans;
    const newScore = correct ? myScore + 1 : myScore;
    if (correct) setMyScore(newScore);

    // Send score update to opponent via WebSocket
    if (wsRef.current?.readyState === 1) {
      wsRef.current.send(
        `SEND\ndestination:/app/event/${roomCode}\n\n${JSON.stringify({ type: "OPP_SCORE", score: newScore })}\0`
      );
    }

    setTimeout(() => {
      setSelected(null);
      if (qIndex + 1 >= QUIZ_QUESTIONS.length) {
        // Game over — tell server
        fetch(`${API_URL}/api/multiplayer/escaped`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: user, roomCode, score: newScore }),
        }).catch(() => {});
        setWinner(user);
        setScreen("result");
      } else {
        setQIndex(q => q + 1);
      }
    }, 1000);
  };

  const resetGame = () => {
    wsRef.current?.close();
    setScreen("lobby"); setRoomCode(""); setInputCode("");
    setOpponent(null); setMyScore(0); setOppScore(0);
    setQIndex(0); setSelected(null); setWinner(null); setError("");
  };

  // ── LOBBY ──────────────────────────────────────────────────────────
  if (screen === "lobby") return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.scroll}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
          <Text style={s.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={s.orb1} /><View style={s.orb2} />

        <Text style={s.bigEmoji}>⚔️</Text>
        <Text style={s.pageTitle}>Battle Arena</Text>
        <Text style={s.pageSub}>Challenge a friend in real-time</Text>

        {error ? <Text style={s.error}>{error}</Text> : null}

        {/* Create Room */}
        <Animated.View style={{ transform: [{ scale: pulseAnim }], width: "100%" }}>
          <TouchableOpacity style={s.createBtn} onPress={createRoom} disabled={loading}>
            <Text style={s.createEmoji}>🏆</Text>
            <Text style={s.createTitle}>Create Room</Text>
            <Text style={s.createSub}>Get a code and share with friend</Text>
          </TouchableOpacity>
        </Animated.View>

        <Text style={s.orText}>— OR —</Text>

        {/* Join Room */}
        <View style={s.joinBox}>
          <Text style={s.joinLabel}>ENTER ROOM CODE</Text>
          <TextInput
            style={s.joinInput}
            placeholder="e.g. ABC123"
            placeholderTextColor="#3d4d66"
            value={inputCode}
            onChangeText={t => setInputCode(t.toUpperCase())}
            autoCapitalize="characters"
            maxLength={6}
          />
          <TouchableOpacity style={s.joinBtn} onPress={joinRoom} disabled={loading}>
            <Text style={s.joinBtnText}>{loading ? "Joining..." : "Join Room →"}</Text>
          </TouchableOpacity>
        </View>

        <View style={s.howCard}>
          <Text style={s.howTitle}>How to play</Text>
          <Text style={s.howStep}>1. One player creates a room and shares the code</Text>
          <Text style={s.howStep}>2. Friend enters the code to join</Text>
          <Text style={s.howStep}>3. Both answer 10 questions as fast as possible</Text>
          <Text style={s.howStep}>4. First to finish all correctly wins! 🏆</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  // ── WAITING ─────────────────────────────────────────────────────────
  if (screen === "waiting") return (
    <SafeAreaView style={s.container}>
      <View style={s.centerView}>
        <Text style={s.waitEmoji}>⏳</Text>
        <Text style={s.waitTitle}>Waiting for opponent...</Text>
        <View style={s.codeBox}>
          <Text style={s.codeLabel}>ROOM CODE</Text>
          <Text style={s.codeText}>{roomCode}</Text>
          <Text style={s.codeSub}>Share this with your friend</Text>
        </View>
        <TouchableOpacity style={s.cancelBtn} onPress={resetGame}>
          <Text style={s.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  // ── PLAYING ─────────────────────────────────────────────────────────
  if (screen === "playing") {
    const q = QUIZ_QUESTIONS[qIndex];
    return (
      <SafeAreaView style={s.container}>
        {/* Score bar */}
        <View style={s.scoreBar}>
          <View style={s.scoreBox}>
            <Text style={s.scoreName}>{user}</Text>
            <Text style={s.scoreVal}>{myScore}</Text>
          </View>
          <View style={s.vsBox}>
            <Text style={[s.timer, timeLeft <= 5 && { color: "#ff4444" }]}>{timeLeft}s</Text>
            <Text style={s.vsText}>VS</Text>
            <Text style={s.qCount}>{qIndex + 1}/10</Text>
          </View>
          <View style={s.scoreBox}>
            <Text style={s.scoreName}>{opponent || "Opponent"}</Text>
            <Text style={s.scoreVal}>{oppScore}</Text>
          </View>
        </View>

        {/* Progress bar */}
        <View style={s.progressBg}>
          <View style={[s.progressFill, { width: `${((qIndex) / 10) * 100}%` }]} />
        </View>

        <ScrollView contentContainerStyle={s.quizContent}>
          <Text style={s.question}>{q.q}</Text>
          {q.options.map((opt, i) => {
            let bg = "#0c1220", border = "#1a2235";
            if (selected !== null) {
              if (i === q.ans) { bg = "#14532d"; border = "#22c55e"; }
              else if (i === selected && i !== q.ans) { bg = "#450a0a"; border = "#ef4444"; }
            }
            return (
              <TouchableOpacity
                key={i}
                style={[s.option, { backgroundColor: bg, borderColor: border }]}
                onPress={() => handleAnswer(i)}
                disabled={selected !== null}
              >
                <Text style={s.optLetter}>{String.fromCharCode(65 + i)}</Text>
                <Text style={s.optText}>{opt}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ── RESULT ───────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={s.container}>
      <View style={s.centerView}>
        <Text style={s.resultEmoji}>{winner === user ? "🏆" : "😔"}</Text>
        <Text style={s.resultTitle}>
          {winner === user ? "You Won!" : winner ? `${winner} Won!` : "Game Over!"}
        </Text>
        <View style={s.resultScores}>
          <View style={s.resultScore}>
            <Text style={s.resultName}>{user}</Text>
            <Text style={[s.resultNum, { color: "#a78bfa" }]}>{myScore}/10</Text>
          </View>
          <Text style={s.resultVs}>VS</Text>
          <View style={s.resultScore}>
            <Text style={s.resultName}>{opponent || "Opponent"}</Text>
            <Text style={[s.resultNum, { color: "#f97316" }]}>{oppScore}/10</Text>
          </View>
        </View>
        <TouchableOpacity style={s.playAgainBtn} onPress={resetGame}>
          <Text style={s.playAgainText}>Play Again</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.homeBtn} onPress={() => navigation.goBack()}>
          <Text style={s.homeText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020408" },
  scroll: { padding: 24, alignItems: "center" },
  back: { alignSelf: "flex-start", marginBottom: 16 },
  backText: { color: "#7a8baa", fontSize: 16 },
  orb1: { position:"absolute", width:250, height:250, borderRadius:125, backgroundColor:"#b06eff15", top:-50, right:-60 },
  orb2: { position:"absolute", width:200, height:200, borderRadius:100, backgroundColor:"#f9731610", bottom:50, left:-50 },
  bigEmoji: { fontSize: 64, marginBottom: 8 },
  pageTitle: { color: "#f0f4ff", fontSize: 30, fontWeight: "900", textAlign: "center" },
  pageSub: { color: "#7a8baa", fontSize: 14, marginBottom: 32, textAlign: "center" },
  error: { color: "#ff6b6b", fontSize: 13, fontWeight: "600", marginBottom: 12, textAlign: "center" },

  createBtn: {
    width: "100%", backgroundColor: "#1a0d2e", borderRadius: 20,
    borderWidth: 2, borderColor: "#b06eff", padding: 28,
    alignItems: "center", marginBottom: 24,
  },
  createEmoji: { fontSize: 40, marginBottom: 8 },
  createTitle: { color: "#f0f4ff", fontSize: 22, fontWeight: "900" },
  createSub: { color: "#7a8baa", fontSize: 13, marginTop: 4 },

  orText: { color: "#3d4d66", fontSize: 14, marginBottom: 24 },

  joinBox: { width: "100%", backgroundColor: "#0c1220", borderRadius: 20, borderWidth: 1, borderColor: "#1a2235", padding: 24, marginBottom: 24 },
  joinLabel: { color: "#7a8baa", fontSize: 11, fontWeight: "700", letterSpacing: 2, marginBottom: 10 },
  joinInput: { backgroundColor: "#020408", borderWidth: 1, borderColor: "#1a2235", borderRadius: 14, padding: 16, color: "#f0f4ff", fontSize: 24, fontWeight: "900", letterSpacing: 8, textAlign: "center", marginBottom: 14 },
  joinBtn: { backgroundColor: "#f97316", borderRadius: 14, paddingVertical: 16, alignItems: "center" },
  joinBtnText: { color: "#fff", fontSize: 17, fontWeight: "900" },

  howCard: { width: "100%", backgroundColor: "#0c1220", borderRadius: 16, borderWidth: 1, borderColor: "#1a2235", padding: 20 },
  howTitle: { color: "#f0f4ff", fontSize: 16, fontWeight: "900", marginBottom: 12 },
  howStep: { color: "#7a8baa", fontSize: 13, lineHeight: 24 },

  // Waiting
  centerView: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  waitEmoji: { fontSize: 64, marginBottom: 16 },
  waitTitle: { color: "#f0f4ff", fontSize: 22, fontWeight: "900", marginBottom: 32 },
  codeBox: { backgroundColor: "#0c1220", borderRadius: 20, borderWidth: 2, borderColor: "#b06eff", padding: 32, alignItems: "center", width: "100%", marginBottom: 24 },
  codeLabel: { color: "#7a8baa", fontSize: 11, fontWeight: "700", letterSpacing: 2, marginBottom: 8 },
  codeText: { color: "#b06eff", fontSize: 44, fontWeight: "900", letterSpacing: 12 },
  codeSub: { color: "#3d4d66", fontSize: 13, marginTop: 8 },
  cancelBtn: { padding: 16 },
  cancelText: { color: "#7a8baa", fontSize: 16 },

  // Playing
  scoreBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, backgroundColor: "#0c1220", borderBottomWidth: 1, borderBottomColor: "#1a2235" },
  scoreBox: { alignItems: "center", flex: 1 },
  scoreName: { color: "#7a8baa", fontSize: 12, fontWeight: "700" },
  scoreVal: { color: "#f0f4ff", fontSize: 28, fontWeight: "900" },
  vsBox: { alignItems: "center", flex: 1 },
  vsText: { color: "#3d4d66", fontSize: 12, fontWeight: "700" },
  timer: { color: "#b06eff", fontSize: 22, fontWeight: "900" },
  qCount: { color: "#3d4d66", fontSize: 11 },
  progressBg: { height: 3, backgroundColor: "#1a2235" },
  progressFill: { height: "100%", backgroundColor: "#b06eff" },
  quizContent: { padding: 24 },
  question: { color: "#f0f4ff", fontSize: 20, fontWeight: "700", lineHeight: 30, marginBottom: 24, textAlign: "center" },
  option: { borderWidth: 1, borderRadius: 14, padding: 18, marginBottom: 12, flexDirection: "row", alignItems: "center", gap: 14 },
  optLetter: { color: "#7a8baa", fontSize: 16, fontWeight: "900", width: 24 },
  optText: { color: "#f0f4ff", fontSize: 16, fontWeight: "600", flex: 1 },

  // Result
  resultEmoji: { fontSize: 80, marginBottom: 16 },
  resultTitle: { color: "#f0f4ff", fontSize: 28, fontWeight: "900", marginBottom: 32 },
  resultScores: { flexDirection: "row", alignItems: "center", gap: 24, marginBottom: 40 },
  resultScore: { alignItems: "center" },
  resultName: { color: "#7a8baa", fontSize: 14, fontWeight: "700", marginBottom: 8 },
  resultNum: { fontSize: 36, fontWeight: "900" },
  resultVs: { color: "#3d4d66", fontSize: 18, fontWeight: "900" },
  playAgainBtn: { width: "100%", backgroundColor: "#b06eff", borderRadius: 14, paddingVertical: 18, alignItems: "center", marginBottom: 12 },
  playAgainText: { color: "#fff", fontSize: 17, fontWeight: "900" },
  homeBtn: { padding: 16 },
  homeText: { color: "#7a8baa", fontSize: 16 },
});
