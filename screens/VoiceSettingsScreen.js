import { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Switch } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Speech from "expo-speech";

export default function VoiceSettingsScreen({ navigation, route }) {
  const { user } = route.params;
  const [voiceOn, setVoiceOn] = useState(true);
  const [gender, setGender] = useState("female");

  useEffect(() => {
    AsyncStorage.getItem("voice_" + user).then(d => {
      if (d) { const s = JSON.parse(d); setVoiceOn(s.on); setGender(s.gender); }
    });
  }, []);

  const save = async (on, g) => {
    await AsyncStorage.setItem("voice_" + user, JSON.stringify({ on, gender: g }));
  };

  const testVoice = () => {
    if (!voiceOn) return;
    Speech.speak("Hello! I am your MysteryVerse voice assistant.", {
      language: "en",
      pitch: gender === "female" ? 1.3 : 0.8,
      rate: 0.9,
    });
  };

  return (
    <SafeAreaView style={s.container}>
      <View style={s.content}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
          <Text style={s.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={s.title}>🎙️ Voice Assistant</Text>
        <Text style={s.sub}>Reads questions aloud while you play</Text>

        <View style={s.card}>
          <View style={s.row}>
            <View>
              <Text style={s.label}>Voice Assistant</Text>
              <Text style={s.desc}>{voiceOn ? "ON — questions will be read" : "OFF — silent mode"}</Text>
            </View>
            <Switch
              value={voiceOn}
              onValueChange={v => { setVoiceOn(v); save(v, gender); }}
              trackColor={{ false:"#333", true:"#7c3aed" }}
              thumbColor={voiceOn ? "#a78bfa" : "#888"}
            />
          </View>
        </View>

        {voiceOn && (
          <View style={s.card}>
            <Text style={s.label}>Voice Gender</Text>
            <Text style={s.desc}>Choose the voice you prefer</Text>
            <View style={s.genderRow}>
              <TouchableOpacity
                style={[s.genderBtn, gender === "female" && s.genderActive]}
                onPress={() => { setGender("female"); save(voiceOn, "female"); }}>
                <Text style={s.genderEmoji}>👩</Text>
                <Text style={[s.genderText, gender === "female" && s.genderTextActive]}>Female</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[s.genderBtn, gender === "male" && s.genderActiveMale]}
                onPress={() => { setGender("male"); save(voiceOn, "male"); }}>
                <Text style={s.genderEmoji}>👨</Text>
                <Text style={[s.genderText, gender === "male" && s.genderTextActive]}>Male</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <TouchableOpacity style={s.testBtn} onPress={testVoice} disabled={!voiceOn}>
          <Text style={s.testBtnText}>{voiceOn ? "🔊 Test Voice" : "🔇 Voice is OFF"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={s.doneBtn} onPress={() => navigation.goBack()}>
          <Text style={s.doneBtnText}>Save & Go Back ✓</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex:1, backgroundColor:"#050510" },
  content: { padding:24 },
  back: { marginBottom:16 },
  backText: { color:"#888", fontSize:16 },
  title: { color:"#fff", fontSize:28, fontWeight:"900", textAlign:"center", marginBottom:4 },
  sub: { color:"#64748b", fontSize:14, textAlign:"center", marginBottom:28 },
  card: { backgroundColor:"#1a1a2e", borderRadius:16, padding:20, marginBottom:16, borderWidth:1, borderColor:"#333" },
  row: { flexDirection:"row", justifyContent:"space-between", alignItems:"center" },
  label: { color:"#fff", fontSize:17, fontWeight:"700" },
  desc: { color:"#64748b", fontSize:13, marginTop:4 },
  genderRow: { flexDirection:"row", gap:12, marginTop:16 },
  genderBtn: { flex:1, backgroundColor:"#0f1724", borderRadius:14, padding:20, alignItems:"center", borderWidth:2, borderColor:"#333" },
  genderActive: { borderColor:"#a78bfa", backgroundColor:"#1e1b4b" },
  genderActiveMale: { borderColor:"#3b82f6", backgroundColor:"#1e3a5f" },
  genderEmoji: { fontSize:36, marginBottom:6 },
  genderText: { color:"#888", fontWeight:"700", fontSize:15 },
  genderTextActive: { color:"#fff" },
  testBtn: { backgroundColor:"#0f1724", borderRadius:14, padding:16, alignItems:"center", marginBottom:12, borderWidth:2, borderColor:"#7c3aed" },
  testBtnText: { color:"#a78bfa", fontWeight:"700", fontSize:16 },
  doneBtn: { backgroundColor:"#7c3aed", borderRadius:14, padding:16, alignItems:"center" },
  doneBtnText: { color:"#fff", fontWeight:"700", fontSize:16 },
});