// screens/AuthScreen.js
import { useState, useEffect, useRef } from "react";

const CLIENT_ID = "271266130304-nrp94990c9bb8tpi3dus4rhacusudlef.apps.googleusercontent.com";

function loadGoogleScript() {
  return new Promise((resolve) => {
    if (document.getElementById("google-gsi")) return resolve();
    const s = document.createElement("script");
    s.id = "google-gsi";
    s.src = "https://accounts.google.com/gsi/client";
    s.onload = resolve;
    document.head.appendChild(s);
  });
}
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Animated, KeyboardAvoidingView, Platform, ScrollView, Dimensions } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
const isWeb = Platform.OS === "web";
const API_URL = isWeb ? "http://localhost:8080" : "http://192.168.1.2:8080";
const SESSION_KEY = "mv_session";
const SESSION_TTL = 30 * 24 * 60 * 60 * 1000;
function useWindowSize() {
  const [w, setW] = useState(Dimensions.get("window").width);
  useEffect(() => {
    if (Platform.OS !== "web") return;
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}
export default function AuthScreen({ navigation }) {
  const [mode,setMode]=useState("login");const [username,setUsername]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [loading,setLoading]=useState(false);const [checking,setChecking]=useState(true);
  const screenW=useWindowSize();const isDesktop=screenW>=768;
  const fadeIn=useRef(new Animated.Value(0)).current;const slideUp=useRef(new Animated.Value(30)).current;const btnScale=useRef(new Animated.Value(1)).current;
  useEffect(()=>{(async()=>{try{const raw=await AsyncStorage.getItem(SESSION_KEY);if(raw){const{username:u,token,savedAt}=JSON.parse(raw);if(Date.now()-savedAt<SESSION_TTL&&u&&token){navigation.replace("Home",{user:u});return;}}}catch(_){}setChecking(false);Animated.parallel([Animated.timing(fadeIn,{toValue:1,duration:700,useNativeDriver:true}),Animated.spring(slideUp,{toValue:0,tension:60,friction:9,useNativeDriver:true})]).start();})();},[]);
  const pressBtnIn=()=>Animated.spring(btnScale,{toValue:0.97,useNativeDriver:true}).start();
  const pressBtnOut=()=>Animated.spring(btnScale,{toValue:1,useNativeDriver:true}).start();
  const handleGoogleLogin=async()=>{
    if (typeof window === "undefined") return;
    await loadGoogleScript();
    window.google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: "email profile",
      callback: (tokenResponse) => {
        fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: "Bearer " + tokenResponse.access_token }
        })
        .then(r => r.json())
        .then(user => {
          navigation.replace("Home", { username: user.name || user.email });
        });
      },
    }).requestAccessToken();
  };
  const handleAuth=async()=>{setError("");const u=username.trim(),p=password.trim(),e=email.trim();if(!u){setError("Username is required");return;}if(!p){setError("Password is required");return;}if(mode==="signup"&&!e){setError("Email is required");return;}setLoading(true);try{const endpoint=mode==="signup"?"/api/auth/register":"/api/auth/login";const body=mode==="signup"?{username:u,email:e,password:p}:{username:u,password:p};const res=await fetch(`${API_URL}${endpoint}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const data=await res.json();if(!res.ok){setError(data.error||"Something went wrong.");setLoading(false);return;}await AsyncStorage.setItem(SESSION_KEY,JSON.stringify({username:data.username,token:data.token,savedAt:Date.now()}));
if(Platform.OS==="web"){try{const ctx=new(window.AudioContext||window.webkitAudioContext)();const master=ctx.createGain();master.gain.value=2.0;master.connect(ctx.destination);const boom=ctx.createOscillator();const boomG=ctx.createGain();boom.type="sine";boom.frequency.setValueAtTime(40,ctx.currentTime);boom.frequency.exponentialRampToValueAtTime(25,ctx.currentTime+0.6);boomG.gain.setValueAtTime(3.0,ctx.currentTime);boomG.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.8);boom.connect(boomG);boomG.connect(master);boom.start(ctx.currentTime);boom.stop(ctx.currentTime+0.8);const dum=ctx.createOscillator();const dumG=ctx.createGain();dum.type="triangle";dum.frequency.setValueAtTime(180,ctx.currentTime+0.2);dum.frequency.exponentialRampToValueAtTime(120,ctx.currentTime+1.5);dumG.gain.setValueAtTime(0,ctx.currentTime+0.2);dumG.gain.linearRampToValueAtTime(2.5,ctx.currentTime+0.3);dumG.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+2.0);dum.connect(dumG);dumG.connect(master);dum.start(ctx.currentTime+0.2);dum.stop(ctx.currentTime+2.0);const sparkle=ctx.createOscillator();const sparkleG=ctx.createGain();sparkle.type="sine";sparkle.frequency.setValueAtTime(880,ctx.currentTime+0.25);sparkle.frequency.exponentialRampToValueAtTime(440,ctx.currentTime+1.0);sparkleG.gain.setValueAtTime(0,ctx.currentTime+0.25);sparkleG.gain.linearRampToValueAtTime(0.8,ctx.currentTime+0.35);sparkleG.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+1.5);sparkle.connect(sparkleG);sparkleG.connect(master);sparkle.start(ctx.currentTime+0.25);sparkle.stop(ctx.currentTime+1.5);}catch(e){}}
navigation.replace("Home",{user:data.username});}catch{setError("Cannot reach server.");}setLoading(false);};
  if(checking)return(<View style={s.splash}><Text style={s.splashLogo}>MV</Text><Text style={s.splashSub}>MYSTERYVERSE</Text></View>);
  if(isDesktop)return(
    <View style={s.root}>
      <View style={s.left}>
        <View style={s.topLogo}><View style={s.lc}><Text style={s.lct}>MV</Text></View><Text style={s.ln}>MysteryVerse</Text></View>
        <View style={s.hero}><Text style={s.ht}>{"Crack every\ninterview."}</Text><Text style={s.hs}>{"Gamified escape rooms, real company\nquestions, and live multiplayer battles."}</Text><View style={s.pills}>{["40+ Companies","2000+ Questions","Live Battles"].map(p=>(<View key={p} style={s.pill}><Text style={s.pt}>{p}</Text></View>))}</View></View>
        <View style={s.card}><View style={s.crow}><View style={s.cdot}/><Text style={s.clab}>Google  Technical  Level 5</Text></View><Text style={s.cq}>What is the time complexity of HashMap.get()?</Text><View style={{gap:8}}>{["O(1) average","O(n) worst","O(log n)","O(n log n)"].map((o,i)=>(<View key={i} style={[s.co,i===0&&s.coa]}><Text style={[s.cot,i===0&&s.cota]}>{o}</Text></View>))}</View></View>
      </View>
      <Animated.View style={[s.right,{opacity:fadeIn,transform:[{translateY:slideUp}]}]}>
        <Text style={s.ft}>{mode==="login"?"Welcome back":"Create account"}</Text>
        <Text style={s.fs}>{mode==="login"?"Sign in to continue your journey":"Start your placement journey today"}</Text>
        <View style={s.mt}><TouchableOpacity style={[s.mb,mode==="login"&&s.mba]} onPress={()=>{setMode("login");setError("");}}><Text style={[s.mbt,mode==="login"&&s.mbta]}>Sign In</Text></TouchableOpacity><TouchableOpacity style={[s.mb,mode==="signup"&&s.mba]} onPress={()=>{setMode("signup");setError("");}}><Text style={[s.mbt,mode==="signup"&&s.mbta]}>Sign Up</Text></TouchableOpacity></View>
        <View style={s.iw}><Text style={s.il}>USERNAME</Text><TextInput style={s.id} placeholder="Enter your username..." placeholderTextColor="#4a5568" value={username} onChangeText={setUsername} autoCapitalize="none" autoCorrect={false}/></View>
        {mode==="signup"&&<View style={s.iw}><Text style={s.il}>EMAIL</Text><TextInput style={s.id} placeholder="your@email.com" placeholderTextColor="#4a5568" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoCorrect={false}/></View>}
        <View style={s.iw}><Text style={s.il}>PASSWORD</Text><TextInput style={s.id} placeholder="Min 4 characters..." placeholderTextColor="#4a5568" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" returnKeyType="go" onSubmitEditing={handleAuth}/></View>
        {error?<Text style={s.err}>{error}</Text>:null}
        <TouchableOpacity style={[s.cta,{backgroundColor:"#fff",marginBottom:10}]} onPress={handleGoogleLogin}>
            <View style={{flexDirection:"row",alignItems:"center",justifyContent:"center"}}>
              {Platform.OS==="web" && <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" style={{width:20,height:20,marginRight:10}} alt="G"/>}
              <Text style={[s.ctaText,{color:"#1a1a2e"}]}>Continue with Google</Text>
            </View>
          </TouchableOpacity>
          <Text style={{color:"#3d4d66",textAlign:"center",marginBottom:10,fontSize:12}}>— or —</Text>
          <Animated.View style={{transform:[{scale:btnScale}]}}><TouchableOpacity style={[s.cta,loading&&s.ctad]} onPress={handleAuth} onPressIn={pressBtnIn} onPressOut={pressBtnOut} activeOpacity={0.85} disabled={loading}><Text style={s.ctat}>{loading?(mode==="signup"?"Creating...":"Signing in..."):(mode==="signup"?"Create Account":"Continue")}</Text></TouchableOpacity></Animated.View>
        {mode==="signup"&&<Text style={s.en}>A welcome email will be sent to you</Text>}
        <Text style={s.leg}>{mode==="login"?"No account? Switch to Sign Up":"Have an account? Switch to Sign In"}</Text>
      {mode==="login"&&<TouchableOpacity onPress={()=>navigation.navigate("ForgotPassword")} style={{marginTop:8}}><Text style={{color:"#b06eff",fontSize:13,textAlign:"center",fontWeight:"600"}}>Forgot Password?</Text></TouchableOpacity>}
      </Animated.View>
    </View>
  );
  return(
    <SafeAreaView style={s.splash2}><Animated.View style={s.o1}/><Animated.View style={s.o2}/><Animated.View style={s.o3}/>
    <KeyboardAvoidingView behavior={Platform.OS==="ios"?"padding":"height"} style={{flex:1}}>
    <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:"center"}} keyboardShouldPersistTaps="handled">
    <Animated.View style={[{padding:28},{opacity:fadeIn,transform:[{translateY:slideUp}]}]}>
      <View style={s.lr}><View style={s.lb}><Text style={s.lt}>MV</Text></View><View><Text style={s.an}>MYSTERYVERSE</Text><Text style={s.at}>Master every question</Text></View></View>
      <Text style={s.st}>{"\u2726 \u2727 \u2726 \u2727 \u2726"}</Text>
      <View style={s.mt}><TouchableOpacity style={[s.mb,mode==="login"&&s.mba]} onPress={()=>{setMode("login");setError("");}}><Text style={[s.mbt,mode==="login"&&s.mbta]}>Sign In</Text></TouchableOpacity><TouchableOpacity style={[s.mb,mode==="signup"&&s.mba]} onPress={()=>{setMode("signup");setError("");}}><Text style={[s.mbt,mode==="signup"&&s.mbta]}>Sign Up</Text></TouchableOpacity></View>
      <View style={s.iw}><Text style={s.il}>USERNAME</Text><TextInput style={s.inp} placeholder="Enter your username..." placeholderTextColor="#3d4d66" value={username} onChangeText={setUsername} autoCapitalize="none" autoCorrect={false}/></View>
      {mode==="signup"&&<View style={s.iw}><Text style={s.il}>EMAIL</Text><TextInput style={s.inp} placeholder="your@email.com" placeholderTextColor="#3d4d66" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoCorrect={false}/></View>}
      <View style={s.iw}><Text style={s.il}>PASSWORD</Text><TextInput style={s.inp} placeholder="Min 4 characters..." placeholderTextColor="#3d4d66" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" returnKeyType="go" onSubmitEditing={handleAuth}/></View>
      {error?<Text style={s.err}>{error}</Text>:null}
      <TouchableOpacity style={[s.cta,{backgroundColor:"#fff",marginBottom:10}]} onPress={handleGoogleLogin}>
            <View style={{flexDirection:"row",alignItems:"center",justifyContent:"center"}}>
              {Platform.OS==="web" && <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" style={{width:20,height:20,marginRight:10}} alt="G"/>}
              <Text style={[s.ctaText,{color:"#1a1a2e"}]}>Continue with Google</Text>
            </View>
          </TouchableOpacity>
          <Text style={{color:"#3d4d66",textAlign:"center",marginBottom:10,fontSize:12}}>— or —</Text>
          <Animated.View style={{transform:[{scale:btnScale}]}}><TouchableOpacity style={[s.cta,loading&&s.ctad]} onPress={handleAuth} onPressIn={pressBtnIn} onPressOut={pressBtnOut} activeOpacity={0.85} disabled={loading}><Text style={s.ctat}>{loading?(mode==="signup"?"Creating Account...":"Signing In..."):(mode==="signup"?"Create Account \u2192":"Enter the Verse \u2192")}</Text></TouchableOpacity></Animated.View>
      {mode==="signup"&&<View style={{backgroundColor:"#0f1724",borderRadius:10,borderWidth:1,borderColor:"#1a2235",padding:12,marginBottom:16,alignItems:"center"}}><Text style={{color:"#7a8baa",fontSize:13}}>{"\uD83D\uDCE7"} A welcome email will be sent to you</Text></View>}
      <Text style={{color:"#3d4d66",fontSize:13,textAlign:"center"}}>{mode==="login"?"New here? Tap Sign Up above":"Already have an account? Tap Sign In"}</Text>
    </Animated.View></ScrollView></KeyboardAvoidingView></SafeAreaView>
  );
}
const s=StyleSheet.create({
  splash:{flex:1,backgroundColor:"#020408",alignItems:"center",justifyContent:"center"},
  splashLogo:{color:"#b06eff",fontSize:64,fontWeight:"900",letterSpacing:4},
  splashSub:{color:"#3d4d66",fontSize:14,fontWeight:"700",letterSpacing:6,marginTop:8},
  splash2:{flex:1,backgroundColor:"#020408"},
  root:{flex:1,flexDirection:"row",backgroundColor:"#0a0a0f"},
  left:{flex:1,backgroundColor:"#0d0d14",borderRightWidth:1,borderRightColor:"#1e1e2e",padding:56,justifyContent:"space-between"},
  topLogo:{flexDirection:"row",alignItems:"center",gap:12},
  lc:{width:40,height:40,borderRadius:10,backgroundColor:"#1a0d2e",borderWidth:1.5,borderColor:"#b06eff",alignItems:"center",justifyContent:"center"},
  lct:{color:"#b06eff",fontSize:15,fontWeight:"900"},
  ln:{color:"#e2e8f0",fontSize:18,fontWeight:"800",letterSpacing:1},
  hero:{flex:1,justifyContent:"center"},
  ht:{color:"#f0f4ff",fontSize:56,fontWeight:"900",lineHeight:64,letterSpacing:-1.5,marginBottom:20},
  hs:{color:"#64748b",fontSize:18,lineHeight:30,marginBottom:40},
  pills:{flexDirection:"row",gap:10,flexWrap:"wrap"},
  pill:{backgroundColor:"#1e1e2e",borderWidth:1,borderColor:"#2d2d40",borderRadius:20,paddingVertical:8,paddingHorizontal:16},
  pt:{color:"#94a3b8",fontSize:13,fontWeight:"600"},
  card:{backgroundColor:"#13131f",borderWidth:1,borderColor:"#1e1e2e",borderRadius:16,padding:24},
  crow:{flexDirection:"row",alignItems:"center",gap:8,marginBottom:12},
  cdot:{width:8,height:8,borderRadius:4,backgroundColor:"#b06eff"},
  clab:{color:"#64748b",fontSize:13,fontWeight:"600"},
  cq:{color:"#e2e8f0",fontSize:16,fontWeight:"700",marginBottom:16,lineHeight:24},
  co:{backgroundColor:"#1e1e2e",borderRadius:10,padding:12},
  coa:{backgroundColor:"#2d1a4e",borderWidth:1,borderColor:"#b06eff"},
  cot:{color:"#64748b",fontSize:14},
  cota:{color:"#b06eff",fontWeight:"700"},
  right:{width:460,backgroundColor:"#0a0a0f",justifyContent:"center",padding:56},
  ft:{color:"#f0f4ff",fontSize:34,fontWeight:"900",marginBottom:8,letterSpacing:-0.5},
  fs:{color:"#64748b",fontSize:15,lineHeight:24,marginBottom:36},
  mt:{flexDirection:"row",backgroundColor:"#13131f",borderRadius:12,borderWidth:1,borderColor:"#1e1e2e",padding:4,marginBottom:28},
  mb:{flex:1,paddingVertical:11,borderRadius:9,alignItems:"center"},
  mba:{backgroundColor:"#1a0d2e",borderWidth:1,borderColor:"#b06eff55"},
  mbt:{color:"#4a5568",fontWeight:"700",fontSize:14},
  mbta:{color:"#b06eff"},
  iw:{marginBottom:16},
  il:{color:"#64748b",fontSize:11,fontWeight:"700",letterSpacing:2,marginBottom:8},
  id:{backgroundColor:"#13131f",borderWidth:1,borderColor:"#1e1e2e",borderRadius:12,paddingHorizontal:18,paddingVertical:16,color:"#f0f4ff",fontSize:16,fontWeight:"500"},
  err:{color:"#f87171",fontSize:13,fontWeight:"600",textAlign:"center",marginBottom:12},
  cta:{backgroundColor:"#b06eff",borderRadius:12,paddingVertical:18,alignItems:"center",marginBottom:16,shadowColor:"#b06eff",shadowOpacity:0.5,shadowRadius:20,elevation:8},
  ctad:{backgroundColor:"#5a3a8a"},
  ctat:{color:"#fff",fontSize:16,fontWeight:"800",letterSpacing:0.5},
  en:{color:"#4a5568",fontSize:13,textAlign:"center",marginBottom:10},
  leg:{color:"#374151",fontSize:13,textAlign:"center"},
  fp:{color:"#b06eff",fontSize:13,textAlign:"center",fontWeight:"600",marginTop:12},
  o1:{position:"absolute",width:280,height:280,borderRadius:140,backgroundColor:"#b06eff18",top:-60,right:-80},
  o2:{position:"absolute",width:220,height:220,borderRadius:110,backgroundColor:"#00e5ff12",bottom:100,left:-60},
  o3:{position:"absolute",width:160,height:160,borderRadius:80,backgroundColor:"#ffd06010",bottom:40,right:40},
  lr:{flexDirection:"row",alignItems:"center",gap:16,marginBottom:12},
  lb:{width:64,height:64,borderRadius:18,backgroundColor:"#1a0d2e",borderWidth:2,borderColor:"#b06eff",alignItems:"center",justifyContent:"center"},
  lt:{color:"#b06eff",fontSize:24,fontWeight:"900"},
  an:{color:"#f0f4ff",fontSize:22,fontWeight:"900",letterSpacing:3},
  at:{color:"#7a8baa",fontSize:13,fontWeight:"500",marginTop:2},
  st:{color:"#3d4d66",fontSize:16,textAlign:"center",marginBottom:36,letterSpacing:8},
  inp:{backgroundColor:"#0c1220",borderWidth:1,borderColor:"#1a2235",borderRadius:14,paddingHorizontal:18,paddingVertical:16,color:"#f0f4ff",fontSize:17,fontWeight:"500"},
});


