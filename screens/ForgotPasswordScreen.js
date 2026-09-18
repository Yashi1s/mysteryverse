// screens/ForgotPasswordScreen.js
import { useState, useRef } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  SafeAreaView, Animated, KeyboardAvoidingView, Platform,
  ScrollView, Dimensions
} from "react-native";

const isWeb = Platform.OS === "web";
const API_URL = isWeb ? "http://localhost:8080" : "http://192.168.1.2:8080";

function useWindowSize() {
  const [w, setW] = useState(Dimensions.get("window").width);
  return w;
}

export default function ForgotPasswordScreen({ navigation }) {
  const [step, setStep] = useState("email"); // "email" | "code" | "newpass" | "done"
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const screenW = useWindowSize();
  const isDesktop = screenW >= 768;
  const fadeIn = useRef(new Animated.Value(1)).current;

  const animateTransition = (fn) => {
    Animated.timing(fadeIn, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => {
      fn();
      Animated.timing(fadeIn, { toValue: 1, duration: 300, useNativeDriver: true }).start();
    });
  };

  const sendCode = async () => {
    setError("");
    if (!email.trim()) { setError("Please enter your email"); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong"); setLoading(false); return; }
      animateTransition(() => setStep("code"));
    } catch { setError("Cannot reach server"); }
    setLoading(false);
  };

  const verifyCode = async () => {
    setError("");
    if (!code.trim() || code.trim().length !== 6) { setError("Enter the 6-digit code"); return; }
    animateTransition(() => setStep("newpass"));
  };

  const resetPassword = async () => {
    setError("");
    if (!newPassword.trim()) { setError("Enter a new password"); return; }
    if (newPassword.length < 4) { setError("Password must be at least 4 characters"); return; }
    if (newPassword !== confirmPassword) { setError("Passwords do not match"); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), code: code.trim(), newPassword }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong"); setLoading(false); return; }
      animateTransition(() => setStep("done"));
    } catch { setError("Cannot reach server"); }
    setLoading(false);
  };

  const formContent = (
    <Animated.View style={{ opacity: fadeIn }}>
      {/* STEP: EMAIL */}
      {step === "email" && (
        <>
          <Text style={s.stepTitle}>Reset your password</Text>
          <Text style={s.stepSub}>Enter the email linked to your account and we'll send a reset code.</Text>
          <View style={s.iw}>
            <Text style={s.il}>EMAIL ADDRESS</Text>
            <TextInput
              style={isDesktop ? s.id : s.inp}
              placeholder="your@email.com"
              placeholderTextColor="#4a5568"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
            />
          </View>
          {error ? <Text style={s.err}>{error}</Text> : null}
          <TouchableOpacity style={[s.cta, loading && s.ctad]} onPress={sendCode} disabled={loading}>
            <Text style={s.ctat}>{loading ? "Sending code..." : "Send Reset Code →"}</Text>
          </TouchableOpacity>
        </>
      )}

      {/* STEP: CODE */}
      {step === "code" && (
        <>
          <Text style={s.stepTitle}>Check your email</Text>
          <Text style={s.stepSub}>We sent a 6-digit code to <Text style={{ color: "#b06eff" }}>{email}</Text>. Enter it below.</Text>
          <View style={s.iw}>
            <Text style={s.il}>6-DIGIT CODE</Text>
            <TextInput
              style={[isDesktop ? s.id : s.inp, s.codeInput]}
              placeholder="000000"
              placeholderTextColor="#4a5568"
              value={code}
              onChangeText={setCode}
              keyboardType="numeric"
              maxLength={6}
            />
          </View>
          {error ? <Text style={s.err}>{error}</Text> : null}
          <TouchableOpacity style={s.cta} onPress={verifyCode}>
            <Text style={s.ctat}>Verify Code →</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { animateTransition(() => setStep("email")); setError(""); }}>
            <Text style={s.back}>← Change email</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={sendCode}>
            <Text style={s.resend}>Didn't get it? Resend code</Text>
          </TouchableOpacity>
        </>
      )}

      {/* STEP: NEW PASSWORD */}
      {step === "newpass" && (
        <>
          <Text style={s.stepTitle}>Set new password</Text>
          <Text style={s.stepSub}>Choose a strong password for your account.</Text>
          <View style={s.iw}>
            <Text style={s.il}>NEW PASSWORD</Text>
            <TextInput
              style={isDesktop ? s.id : s.inp}
              placeholder="Min 4 characters..."
              placeholderTextColor="#4a5568"
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>
          <View style={s.iw}>
            <Text style={s.il}>CONFIRM PASSWORD</Text>
            <TextInput
              style={isDesktop ? s.id : s.inp}
              placeholder="Repeat your password..."
              placeholderTextColor="#4a5568"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              autoCapitalize="none"
              returnKeyType="go"
              onSubmitEditing={resetPassword}
            />
          </View>
          {error ? <Text style={s.err}>{error}</Text> : null}
          <TouchableOpacity style={[s.cta, loading && s.ctad]} onPress={resetPassword} disabled={loading}>
            <Text style={s.ctat}>{loading ? "Resetting..." : "Reset Password →"}</Text>
          </TouchableOpacity>
        </>
      )}

      {/* STEP: DONE */}
      {step === "done" && (
        <View style={{ alignItems: "center", paddingVertical: 24 }}>
          <Text style={s.doneIcon}>✓</Text>
          <Text style={s.stepTitle}>Password reset!</Text>
          <Text style={s.stepSub}>Your password has been updated successfully. Sign in with your new password.</Text>
          <TouchableOpacity style={[s.cta, { marginTop: 24 }]} onPress={() => navigation.replace("Auth")}>
            <Text style={s.ctat}>Back to Sign In →</Text>
          </TouchableOpacity>
        </View>
      )}

      {step !== "done" && (
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 8 }}>
          <Text style={s.back}>← Back to Sign In</Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  );

  if (isDesktop) {
    return (
      <View style={s.root}>
        {/* Left panel */}
        <View style={s.left}>
          <View style={s.topLogo}>
            <View style={s.lc}><Text style={s.lct}>MV</Text></View>
            <Text style={s.ln}>MysteryVerse</Text>
          </View>
          <View style={s.hero}>
            <Text style={s.ht}>{"Your account,\nsecured."}</Text>
            <Text style={s.hs}>{"Reset your password in seconds.\nWe've got you covered."}</Text>
            <View style={s.pills}>
              {["256-bit Encryption", "Code expires in 15 min", "Instant Email Delivery"].map(p => (
                <View key={p} style={s.pill}><Text style={s.pt}>{p}</Text></View>
              ))}
            </View>
          </View>
          <View style={s.infoCard}>
            <Text style={s.infoTitle}>How it works</Text>
            {["Enter your registered email", "Get a 6-digit code in your inbox", "Set your new password"].map((t, i) => (
              <View key={i} style={s.infoRow}>
                <View style={s.infoNum}><Text style={s.infoNumText}>{i + 1}</Text></View>
                <Text style={s.infoText}>{t}</Text>
              </View>
            ))}
          </View>
        </View>
        {/* Right form */}
        <View style={s.right}>{formContent}</View>
      </View>
    );
  }

  return (
    <SafeAreaView style={s.mobile}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }} keyboardShouldPersistTaps="handled">
          <View style={{ padding: 28 }}>
            <View style={s.mLogo}>
              <View style={s.lb}><Text style={s.lt}>MV</Text></View>
              <Text style={s.ln}>MysteryVerse</Text>
            </View>
            {formContent}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, flexDirection: "row", backgroundColor: "#0a0a0f" },
  mobile: { flex: 1, backgroundColor: "#020408" },
  left: { flex: 1, backgroundColor: "#0d0d14", borderRightWidth: 1, borderRightColor: "#1e1e2e", padding: 56, justifyContent: "space-between" },
  topLogo: { flexDirection: "row", alignItems: "center", gap: 12 },
  lc: { width: 40, height: 40, borderRadius: 10, backgroundColor: "#1a0d2e", borderWidth: 1.5, borderColor: "#b06eff", alignItems: "center", justifyContent: "center" },
  lct: { color: "#b06eff", fontSize: 15, fontWeight: "900" },
  ln: { color: "#e2e8f0", fontSize: 18, fontWeight: "800", letterSpacing: 1 },
  hero: { flex: 1, justifyContent: "center" },
  ht: { color: "#f0f4ff", fontSize: 52, fontWeight: "900", lineHeight: 60, letterSpacing: -1.5, marginBottom: 20 },
  hs: { color: "#64748b", fontSize: 18, lineHeight: 30, marginBottom: 40 },
  pills: { flexDirection: "row", gap: 10, flexWrap: "wrap" },
  pill: { backgroundColor: "#1e1e2e", borderWidth: 1, borderColor: "#2d2d40", borderRadius: 20, paddingVertical: 8, paddingHorizontal: 16 },
  pt: { color: "#94a3b8", fontSize: 13, fontWeight: "600" },
  infoCard: { backgroundColor: "#13131f", borderWidth: 1, borderColor: "#1e1e2e", borderRadius: 16, padding: 24 },
  infoTitle: { color: "#64748b", fontSize: 12, fontWeight: "700", letterSpacing: 2, marginBottom: 16 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 },
  infoNum: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#1a0d2e", borderWidth: 1, borderColor: "#b06eff", alignItems: "center", justifyContent: "center" },
  infoNumText: { color: "#b06eff", fontSize: 13, fontWeight: "900" },
  infoText: { color: "#94a3b8", fontSize: 14 },
  right: { width: 460, backgroundColor: "#0a0a0f", justifyContent: "center", padding: 56 },
  stepTitle: { color: "#f0f4ff", fontSize: 30, fontWeight: "900", marginBottom: 10, letterSpacing: -0.5 },
  stepSub: { color: "#64748b", fontSize: 15, lineHeight: 24, marginBottom: 28 },
  iw: { marginBottom: 16 },
  il: { color: "#64748b", fontSize: 11, fontWeight: "700", letterSpacing: 2, marginBottom: 8 },
  id: { backgroundColor: "#13131f", borderWidth: 1, borderColor: "#1e1e2e", borderRadius: 12, paddingHorizontal: 18, paddingVertical: 16, color: "#f0f4ff", fontSize: 16, fontWeight: "500" },
  inp: { backgroundColor: "#0c1220", borderWidth: 1, borderColor: "#1a2235", borderRadius: 14, paddingHorizontal: 18, paddingVertical: 16, color: "#f0f4ff", fontSize: 17, fontWeight: "500" },
  codeInput: { fontSize: 28, fontWeight: "900", letterSpacing: 8, textAlign: "center" },
  err: { color: "#f87171", fontSize: 13, fontWeight: "600", textAlign: "center", marginBottom: 12 },
  cta: { backgroundColor: "#b06eff", borderRadius: 12, paddingVertical: 18, alignItems: "center", marginBottom: 12, shadowColor: "#b06eff", shadowOpacity: 0.4, shadowRadius: 20, elevation: 8 },
  ctad: { backgroundColor: "#5a3a8a" },
  ctat: { color: "#fff", fontSize: 16, fontWeight: "800", letterSpacing: 0.5 },
  back: { color: "#4a5568", fontSize: 13, textAlign: "center", marginTop: 8, marginBottom: 4 },
  resend: { color: "#b06eff", fontSize: 13, textAlign: "center", marginTop: 4, fontWeight: "600" },
  doneIcon: { fontSize: 56, color: "#b06eff", marginBottom: 16 },
  mLogo: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 36 },
  lb: { width: 48, height: 48, borderRadius: 14, backgroundColor: "#1a0d2e", borderWidth: 2, borderColor: "#b06eff", alignItems: "center", justifyContent: "center" },
  lt: { color: "#b06eff", fontSize: 18, fontWeight: "900" },
});
