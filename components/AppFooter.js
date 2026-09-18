import { View, Text, TouchableOpacity, StyleSheet, Linking, Platform } from "react-native";

export default function AppFooter() {
  if (Platform.OS !== "web") return null;
  return (
    <View style={s.footer}>
      <View style={s.divider} />
      <View style={s.row}>
        <Text style={s.text}>✦ Crafted with </Text>
        <Text style={s.heart}>♥</Text>
        <Text style={s.text}> by </Text>
        <TouchableOpacity onPress={() => Linking.openURL("https://linkedin.com/in/yashikasripathy")}>
          <Text style={s.name}>Yashika S</Text>
        </TouchableOpacity>
      </View>
      <View style={s.links}>
        <TouchableOpacity onPress={() => Linking.openURL("https://linkedin.com/in/yashikasripathy")}>
          <Text style={s.link}>LinkedIn</Text>
        </TouchableOpacity>
        <Text style={s.dot}>·</Text>
        <TouchableOpacity onPress={() => Linking.openURL("https://github.com/Yashi1s")}>
          <Text style={s.link}>GitHub</Text>
        </TouchableOpacity>
        <Text style={s.dot}>·</Text>
        <TouchableOpacity onPress={() => Linking.openURL("mailto:yashikasoff@gmail.com")}>
          <Text style={s.link}>yashikasoff@gmail.com</Text>
        </TouchableOpacity>
      </View>
      <Text style={s.copy}>© 2026 MysteryVerse · Full Stack Developer · AI/ML · Cybersecurity</Text>
    </View>
  );
}

const s = StyleSheet.create({
  footer: {
    marginTop: 40,
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: "center",
  },
  divider: {
    width: "100%", height: 1,
    backgroundColor: "#1a2235",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row", alignItems: "center", marginBottom: 10,
  },
  text: { color: "#3d4d66", fontSize: 14 },
  heart: { color: "#ff6b6b", fontSize: 16 },
  name: {
    color: "#b06eff", fontSize: 14, fontWeight: "900",
    textDecorationLine: "underline",
  },
  links: {
    flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 10,
  },
  link: { color: "#00e5ff", fontSize: 13, fontWeight: "600" },
  dot: { color: "#3d4d66", fontSize: 13 },
  copy: { color: "#3d4d66", fontSize: 11, textAlign: "center", marginTop: 4 },
});
