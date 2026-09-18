// screens/InterviewScreen.js
import { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "react-native";
import useScreenProtection from "../hooks/useScreenProtection";
import useWebScroll from "../hooks/useWebScroll";
import AppFooter from "../components/AppFooter";

const LOGO_TOKEN = "pk_ZmOJklnFRqS20JKSlfVuqA";
const logoUrl = (domain) => `https://img.logo.dev/${domain}?token=${LOGO_TOKEN}&size=80`;

const COMPANIES = {
  product: [
    {id:"google",     name:"Google",      domain:"google.com",      color:"#4285f4"},
    {id:"amazon",     name:"Amazon",      domain:"amazon.com",      color:"#f97316"},
    {id:"microsoft",  name:"Microsoft",   domain:"microsoft.com",   color:"#0078d4"},
    {id:"meta",       name:"Meta",        domain:"meta.com",        color:"#1877f2"},
    {id:"apple",      name:"Apple",       domain:"apple.com",       color:"#555"},
    {id:"netflix",    name:"Netflix",     domain:"netflix.com",     color:"#ef4444"},
    {id:"uber",       name:"Uber",        domain:"uber.com",        color:"#000"},
    {id:"airbnb",     name:"Airbnb",      domain:"airbnb.com",      color:"#ff5a5f"},
    {id:"linkedin",   name:"LinkedIn",    domain:"linkedin.com",    color:"#0077b5"},
    {id:"spotify",    name:"Spotify",     domain:"spotify.com",     color:"#1db954"},
    {id:"adobe",      name:"Adobe",       domain:"adobe.com",       color:"#ff0000"},
    {id:"salesforce", name:"Salesforce",  domain:"salesforce.com",  color:"#00a1e0"},
    {id:"flipkart",   name:"Flipkart",    domain:"flipkart.com",    color:"#2874f0"},
    {id:"razorpay",   name:"Razorpay",    domain:"razorpay.com",    color:"#3395ff"},
    {id:"paytm",      name:"Paytm",       domain:"paytm.com",       color:"#00b9f1"},
    {id:"cred",       name:"CRED",        domain:"cred.club",       color:"#c8a951"},
    {id:"zerodha",    name:"Zerodha",     domain:"zerodha.com",     color:"#387ed1"},
    {id:"swiggy",     name:"Swiggy",      domain:"swiggy.com",      color:"#fc8019"},
    {id:"zomato",     name:"Zomato",      domain:"zomato.com",      color:"#e23744"},
    {id:"ola",        name:"Ola",         domain:"olacabs.com",     color:"#ffd700"},
  ],
  service: [
    {id:"tcs",          name:"TCS",           domain:"tcs.com",           color:"#6366f1"},
    {id:"infosys",      name:"Infosys",        domain:"infosys.com",       color:"#22c55e"},
    {id:"wipro",        name:"Wipro",          domain:"wipro.com",         color:"#a78bfa"},
    {id:"hcl",          name:"HCL",            domain:"hcltech.com",       color:"#f59e0b"},
    {id:"cognizant",    name:"Cognizant",      domain:"cognizant.com",     color:"#3b82f6"},
    {id:"accenture",    name:"Accenture",      domain:"accenture.com",     color:"#ec4899"},
    {id:"ibm",          name:"IBM",            domain:"ibm.com",           color:"#1f70c1"},
    {id:"capgemini",    name:"Capgemini",      domain:"capgemini.com",     color:"#0070ad"},
    {id:"deloitte",     name:"Deloitte",       domain:"deloitte.com",      color:"#86bc25"},
    {id:"techmahindra", name:"Tech Mahindra",  domain:"techmahindra.com",  color:"#e3002b"},
    {id:"hexaware",     name:"Hexaware",       domain:"hexaware.com",      color:"#ff6600"},
    {id:"mphasis",      name:"Mphasis",        domain:"mphasis.com",       color:"#e87722"},
    {id:"ltinfotech",   name:"LTI Mindtree",   domain:"ltimindtree.com",   color:"#00a651"},
    {id:"persistent",   name:"Persistent",     domain:"persistent.com",    color:"#1e3a8a"},
    {id:"kpmg",         name:"KPMG",           domain:"kpmg.com",          color:"#00338d"},
    {id:"pwc",          name:"PwC",            domain:"pwc.com",           color:"#e0301e"},
    {id:"ey",           name:"EY",             domain:"ey.com",            color:"#ffe600"},
    {id:"cgi",          name:"CGI",            domain:"cgi.com",           color:"#e2002b"},
    {id:"niit",         name:"NIIT Tech",      domain:"niit.com",          color:"#f15a22"},
    {id:"oracle",       name:"Oracle",         domain:"oracle.com",        color:"#c74634"},
  ]
};

const CATEGORIES = [
  { id:"technical",    label:"💻 Technical",    desc:"DSA, System Design, OOP",  color:"#6366f1" },
  { id:"quantitative", label:"🔢 Quantitative",  desc:"Aptitude, Logic, Maths",   color:"#f59e0b" },
  { id:"hr",           label:"🤝 HR",            desc:"Behavioural, Situational", color:"#22c55e" },
];

function CompanyLogo({ domain, name, color, size = 44 }) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <View style={[s.fallbackLogo, { width: size, height: size, borderRadius: size/2, backgroundColor: color + "22", borderColor: color }]}>
        <Text style={[s.fallbackText, { color, fontSize: size * 0.35 }]}>{name.slice(0,2).toUpperCase()}</Text>
      </View>
    );
  }
  return (
    <Image
      source={{ uri: logoUrl(domain) }}
      style={{ width: size, height: size, borderRadius: 8 }}
      resizeMode="contain"
      onError={() => setError(true)}
    />
  );
}

export default function InterviewScreen({ navigation, route }) {
  useWebScroll();
  const { user } = route.params;
  const [step, setStep] = useState("type");
  const [companyType, setCompanyType] = useState(null);
  const [company, setCompany] = useState(null);
  const [category, setCategory] = useState(null);
  const [levelProgress, setLevelProgress] = useState({});
  const [darkMode, setDarkMode] = useState(true);
  const bg   = darkMode ? "#050510" : "#f0f4ff";
  const card = darkMode ? "#1a1a2e" : "#ffffff";
  const text = darkMode ? "#ffffff" : "#111111";
  const sub  = darkMode ? "#64748b" : "#64748b";
  useScreenProtection();

  useEffect(() => {
    AsyncStorage.getItem("interview_levels_" + user).then(d => {
      if (d) setLevelProgress(JSON.parse(d));
    });
  }, []);

  const getLevelKey = (co, cat, lvl) => `${co.id}_${cat}_${lvl}`;
  const getCompanyProgress = (co) => {
    let total = 0, done = 0;
    CATEGORIES.forEach(c => {
      for (let lvl = 1; lvl <= 10; lvl++) {
        total++;
        if (levelProgress[co.id + '_' + c.id + '_' + lvl] === 'passed') done++;
      }
    });
    return total > 0 ? Math.round((done / total) * 100) : 0;
  };
  const isLevelUnlocked = (co, cat, lvl) => {
    if (lvl === 1) return true;
    return levelProgress[getLevelKey(co, cat, lvl - 1)] === "passed";
  };
  const getLevelStatus = (co, cat, lvl) => levelProgress[getLevelKey(co, cat, lvl)] || "locked";

  // LEVEL SELECT
  if (step === "levels") return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.content}>
        <TouchableOpacity onPress={() => setStep("category")} style={s.back}>
          <Text style={s.backText}>← Back</Text>
        </TouchableOpacity>
        <CompanyLogo domain={company.domain} name={company.name} color={company.color} size={64} />
        <Text style={s.title}>{company.name}</Text>
        <Text style={[s.catBadge, { backgroundColor: category.color + "33", borderColor: category.color }]}>
          {category.label}
        </Text>
        <Text style={s.sub}>Complete levels in order • 10 questions each</Text>
        <View style={s.levelsPath}>
          {[1,2,3,4,5,6,7,8,9,10].map(lvl => {
            const unlocked = isLevelUnlocked(company, category.id, lvl);
            const status = getLevelStatus(company, category.id, lvl);
            const passed = status === "passed";
            return (
              <View key={lvl} style={s.levelRow}>
                {lvl > 1 && (
                  <View style={[s.connector, { backgroundColor: unlocked ? category.color : "#333" }]} />
                )}
                <TouchableOpacity
                  style={[s.levelCircle,
                    passed && { backgroundColor: category.color, borderColor: category.color },
                    unlocked && !passed && { borderColor: category.color },
                    !unlocked && s.levelLocked
                  ]}
                  onPress={() => unlocked && navigation.navigate("Quiz", {
                    user, company, category: category.id, level: lvl,
                    levelKey: getLevelKey(company, category.id, lvl)
                  })}
                  disabled={!unlocked}>
                  <Text style={s.levelNum}>{passed ? "✓" : unlocked ? lvl : "🔒"}</Text>
                </TouchableOpacity>
                <View style={s.levelInfo}>
                  <Text style={[s.levelLabel, !unlocked && { color:"#444" }]}>
                    Level {lvl} {passed ? "✅" : unlocked ? "▶" : "🔒"}
                  </Text>
                  <Text style={[s.levelDesc, !unlocked && { color:"#333" }]}>
                    {passed ? "Completed!" : unlocked ? "10 questions • Tap to start" : "Complete previous level"}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  // CATEGORY
  if (step === "category") return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.content}>
        <TouchableOpacity onPress={() => setStep("company")} style={s.back}>
          <Text style={s.backText}>← Back</Text>
        </TouchableOpacity>
        <CompanyLogo domain={company.domain} name={company.name} color={company.color} size={64} />
        <Text style={s.title}>{company.name}</Text>
        <Text style={s.sub}>Choose interview category</Text>
        {CATEGORIES.map(cat => (
          <TouchableOpacity key={cat.id}
            style={[s.catCard, { borderColor: cat.color }]}
            onPress={() => { setCategory(cat); setStep("levels"); }}>
            <Text style={s.catLabel}>{cat.label}</Text>
            <Text style={s.catDesc}>{cat.desc}</Text>
            <Text style={[s.catLevels, { color: cat.color }]}>10 Levels • 10 Questions each →</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );

  // COMPANY
  if (step === "company") return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.content}>
        <TouchableOpacity onPress={() => setStep("type")} style={s.back}>
          <Text style={s.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={s.title}>
          {companyType === "product" ? "🏭 Product Companies" : "🏢 Service Companies"}
        </Text>
        <Text style={s.sub}>{COMPANIES[companyType].length} companies • Tap to start</Text>
        <View style={s.grid}>
          {COMPANIES[companyType].map(c => (
            <TouchableOpacity key={c.id}
              style={[s.companyCard, { borderColor: c.color + "66" }]}
              onPress={() => { setCompany(c); setStep("category"); }}>
              <CompanyLogo domain={c.domain} name={c.name} color={c.color} size={48} />
              <Text style={s.companyName}>{c.name}</Text>
              <View style={s.cpBarBg}>
                <View style={[s.cpBarFill, { width: getCompanyProgress(c) + '%', backgroundColor: c.color }]} />
              </View>
              <Text style={[s.cpPct, { color: c.color }]}>{getCompanyProgress(c)}%</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  // TYPE screen
  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.content}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
          <Text style={s.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={s.bigEmoji}>🎯</Text>
        <Text style={s.title}>Interview Quest</Text>
        <Text style={s.sub}>Master real interview questions level by level</Text>

        <TouchableOpacity style={[s.typeCard, { borderColor:"#6366f1" }]}
          onPress={() => { setCompanyType("product"); setStep("company"); }}>
          <View style={s.typeLogoRow}>
            {["google.com","amazon.com","microsoft.com","meta.com"].map(d => (
              <CompanyLogo key={d} domain={d} name={d} color="#6366f1" size={36} />
            ))}
          </View>
          <Text style={s.typeTitle}>Product Companies</Text>
          <Text style={s.typeSub}>Google · Amazon · Microsoft · Meta + 16 more</Text>
          <Text style={[s.typeCount, {color:"#6366f1"}]}>20 Companies · 3 Categories · 10 Levels each</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[s.typeCard, { borderColor:"#f97316" }]}
          onPress={() => { setCompanyType("service"); setStep("company"); }}>
          <View style={s.typeLogoRow}>
            {["tcs.com","infosys.com","wipro.com","accenture.com"].map(d => (
              <CompanyLogo key={d} domain={d} name={d} color="#f97316" size={36} />
            ))}
          </View>
          <Text style={s.typeTitle}>Service Companies</Text>
          <Text style={s.typeSub}>TCS · Infosys · Wipro · HCL + 16 more</Text>
          <Text style={[s.typeCount, {color:"#f97316"}]}>20 Companies · 3 Categories · 10 Levels each</Text>
        </TouchableOpacity>

        <TouchableOpacity style={s.voiceBtn}
          onPress={() => navigation.navigate("VoiceSettings", { user })}>
          <Text style={s.voiceBtnText}>🎙️ Voice Assistant Settings</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex:1, backgroundColor:"#050510" },
  modeBtn: { padding:8, borderRadius:12, borderWidth:1, borderColor:"#333", flexDirection:"row", alignItems:"center", gap:6 },
  content: { padding:24, alignItems:"center" },
  back: { alignSelf:"flex-start", marginBottom:16 },
  backText: { color:"#888", fontSize:16 },
  bigEmoji: { fontSize:64, marginBottom:12 },
  title: { color:"#fff", fontSize:26, fontWeight:"900", textAlign:"center", marginBottom:4, marginTop:12 },
  sub: { color:"#64748b", fontSize:13, marginBottom:20, textAlign:"center" },
  catBadge: { paddingHorizontal:16, paddingVertical:6, borderRadius:20, borderWidth:2, marginBottom:12, marginTop:8 },
  typeCard: { width:"100%", backgroundColor:"#1a1a2e", borderRadius:20, padding:24, marginBottom:16, alignItems:"center", borderWidth:2 },
  typeLogoRow: { flexDirection:"row", gap:10, marginBottom:12, alignItems:"center" },
  typeTitle: { color:"#fff", fontSize:20, fontWeight:"700" },
  typeSub: { color:"#888", fontSize:13, marginTop:4 },
  typeCount: { fontSize:12, marginTop:8, fontWeight:"700" },
  grid: { flexDirection:"row", flexWrap:"wrap", gap:12, justifyContent:"center" },
  companyCard: { width:"44%", backgroundColor:"#1a1a2e", borderRadius:16, padding:16, alignItems:"center", borderWidth:2, gap:10 },
  companyName: { color:"#fff", fontWeight:"700", fontSize:13, textAlign:"center" },
  cpBarBg: { width:"100%", height:4, backgroundColor:"#1a2235", borderRadius:2, marginTop:4, overflow:"hidden" },
  cpBarFill: { height:"100%", borderRadius:2 },
  cpPct: { fontSize:10, fontWeight:"700", marginTop:2 },
  catCard: { width:"100%", backgroundColor:"#1a1a2e", borderRadius:16, padding:20, marginBottom:12, borderWidth:2 },
  catLabel: { color:"#fff", fontSize:18, fontWeight:"700" },
  catDesc: { color:"#888", fontSize:13, marginTop:4 },
  catLevels: { fontSize:13, marginTop:8, fontWeight:"600" },
  levelsPath: { width:"100%", paddingVertical:8 },
  levelRow: { alignItems:"center", marginBottom:4 },
  connector: { width:4, height:24, borderRadius:2, marginBottom:4 },
  levelCircle: { width:64, height:64, borderRadius:32, borderWidth:3, borderColor:"#333", backgroundColor:"#1a1a2e", alignItems:"center", justifyContent:"center", marginBottom:8 },
  levelLocked: { borderColor:"#333", backgroundColor:"#0f172a", opacity:0.5 },
  levelNum: { color:"#fff", fontSize:22, fontWeight:"900" },
  levelInfo: { alignItems:"center", marginBottom:8 },
  levelLabel: { color:"#fff", fontWeight:"700", fontSize:16 },
  levelDesc: { color:"#64748b", fontSize:12, marginTop:2 },
  voiceBtn: { marginTop:16, width:"100%", backgroundColor:"#1a1a2e", borderRadius:14, padding:16, alignItems:"center", borderWidth:2, borderColor:"#7c3aed" },
  voiceBtnText: { color:"#a78bfa", fontWeight:"700", fontSize:15 },
  fallbackLogo: { borderWidth:2, alignItems:"center", justifyContent:"center" },
  fallbackText: { fontWeight:"900" },
});
