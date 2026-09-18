import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";

export default function EscapeResultScreen({ navigation, route }) {
  const { user, room, score, total, passed } = route.params;
  const pct = Math.round((score / total) * 100);
  return (
    <SafeAreaView style={s.container}>
      <View style={s.content}>
        <Text style={s.emoji}>{passed ? "🎉" : "💪"}</Text>
        <Text style={s.roomName}>{room.emoji} {room.name}</Text>
        <Text style={s.title}>{passed ? "Level Cleared!" : "Keep Trying!"}</Text>
        <Text style={[s.score, { color: room.color }]}>{pct}%</Text>
        <Text style={s.detail}>{score} / {total} correct</Text>
        {passed
          ? <Text style={s.hint}>🔓 Room unlocked! Progress saved!</Text>
          : <Text style={s.hint}>Need 90% to pass. You got {pct}%!</Text>}
        <View style={s.stars}>
          {[1,2,3].map(i => (
            <Text key={i} style={{ fontSize:36, opacity: pct >= i*30 ? 1 : 0.2 }}>⭐</Text>
          ))}
        </View>
        <TouchableOpacity style={[s.btn, { backgroundColor: room.color }]}
          onPress={() => navigation.navigate("EscapeQuiz", { user, room })}>
          <Text style={s.btnText}>{passed ? "Next Room →" : "Try Again →"}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.btnOutline}
          onPress={() => navigation.navigate("Levels", { user })}>
          <Text style={s.btnOutlineText}>← All Rooms</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.btnOutline}
          onPress={() => navigation.navigate("Home", { user })}>
          <Text style={s.btnOutlineText}>🏠 Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex:1, backgroundColor:"#050510" },
  content: { flex:1, alignItems:"center", justifyContent:"center", padding:32 },
  emoji: { fontSize:72, marginBottom:8 },
  roomName: { color:"#888", fontSize:16, marginBottom:4 },
  title: { color:"#fff", fontSize:28, fontWeight:"900", marginBottom:8 },
  score: { fontSize:72, fontWeight:"900" },
  detail: { color:"#94a3b8", fontSize:18, marginBottom:8 },
  hint: { color:"#f97316", fontSize:14, textAlign:"center", marginBottom:16 },
  stars: { flexDirection:"row", gap:8, marginBottom:28 },
  btn: { width:"100%", borderRadius:14, padding:16, alignItems:"center", marginBottom:12 },
  btnText: { color:"#fff", fontWeight:"bold", fontSize:16 },
  btnOutline: { width:"100%", borderRadius:14, padding:14, alignItems:"center", borderWidth:2, borderColor:"#333", marginBottom:8 },
  btnOutlineText: { color:"#888", fontWeight:"bold", fontSize:15 },
});