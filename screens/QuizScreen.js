// screens/QuizScreen.js

// Neon Cosmos  mascot reactions, voice on wrong+correct, swipe-left to exit, level desc



import { useState, useEffect, useRef } from "react";

import useWebScroll from "../hooks/useWebScroll";

import AppFooter from "../components/AppFooter";

import {

  View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView,

  Animated, PanResponder, Dimensions, Alert,

} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import * as Speech from "expo-speech";

import useScreenProtection from "../hooks/useScreenProtection";

import MascotReaction from "../components/MascotReaction";





const { width: SW } = Dimensions.get("window");



const CORRECT_PHRASES = [

  "BOOM! ", "GENIUS! ", "FLAWLESS ", "ON FIRE ",

  "INCREDIBLE ", "YES YES YES! ", "UNSTOPPABLE ", "PERFECT ",

];

const WRONG_PHRASES = [

  "Almost! ", "Nice try! ", "Keep going! ",

  "You got this! ", "Stay sharp! ",

];



//  Full question bank (same as before, kept for brevity  paste your existing ALL_QUESTIONS here) 

const ALL_QUESTIONS = {

  google: {

    technical: [

      {q:"What is Big O notation?",opts:["Code beauty measure","Algorithm complexity measure","Google search algo","None"],ans:1,exp:"Big O describes how algorithm performance scales with input size."},

      {q:"What does REST stand for?",opts:["Remote Execution State Transfer","Representational State Transfer","Real-time Event Streaming","Resource Endpoint Service"],ans:1,exp:"REST = Representational State Transfer, an architectural style for APIs."},

      {q:"What is a binary search tree?",opts:["Left < Root < Right","Tree with 2 nodes","Sorted array","Graph with no cycles"],ans:0,exp:"In BST, left child < parent < right child."},

      {q:"What is polymorphism?",opts:["Multiple inheritance","One interface many implementations","Hiding data","Copying objects"],ans:1,exp:"Polymorphism = one interface, many implementations."},

      {q:"What is a deadlock?",opts:["Slow network","Two processes waiting forever","Memory overflow","CPU overload"],ans:1,exp:"Deadlock = two processes stuck waiting for each other."},

      {q:"What is recursion?",opts:["A loop","Function calling itself","Array iteration","None"],ans:1,exp:"Recursion is when a function calls itself to solve smaller subproblems."},

      {q:"What does HTTP stand for?",opts:["HyperText Transfer Protocol","High Transfer Technology Protocol","Hyper Text Transmission Protocol","None"],ans:0,exp:"HTTP = HyperText Transfer Protocol, the foundation of data communication on the web."},

      {q:"What is a stack data structure?",opts:["FIFO","LIFO","Random access","Sorted list"],ans:1,exp:"Stack follows LIFO  Last In, First Out."},

      {q:"What is Git used for?",opts:["Database management","Version control","UI design","Testing"],ans:1,exp:"Git is a distributed version control system for tracking code changes."},

      {q:"What is an API?",opts:["A database","Application Programming Interface","A UI framework","None"],ans:1,exp:"API = Application Programming Interface  allows software to communicate."},

    ],

    quantitative: [

      {q:"If 2x + 4 = 14, x = ?",opts:["3","4","5","6"],ans:2,exp:"2x = 10, x = 5"},

      {q:"What is 25% of 80?",opts:["15","20","25","30"],ans:1,exp:"25% of 80 = 0.25  80 = 20"},

      {q:"Next in series: 3, 6, 12, 24, ?",opts:["36","48","42","50"],ans:1,exp:"Each term doubles: 24  2 = 48."},

      {q:"A train travels 90km in 1.5hrs. Speed?",opts:["45","60","75","90"],ans:1,exp:"Speed = Distance/Time = 90/1.5 = 60 km/h"},

      {q:"Profit if cost=100, sell=130?",opts:["20%","25%","30%","35%"],ans:2,exp:"Profit% = (30/100)100 = 30%"},

      {q:"LCM of 4 and 6?",opts:["8","10","12","24"],ans:2,exp:"LCM(4,6) = 12"},

      {q:"225 = ?",opts:["13","14","15","16"],ans:2,exp:"15  15 = 225"},

      {q:"If 5 workers finish in 10 days, 10 workers finish in?",opts:["3","4","5","6"],ans:2,exp:"Work = 50 man-days. 10 workers = 50/10 = 5 days."},

      {q:"Odd one out: 2,3,5,7,9",opts:["2","3","7","9"],ans:3,exp:"9 = 33, not a prime. All others are prime."},

      {q:"Simple interest: P=1000, R=5%, T=2yrs",opts:["50","75","100","150"],ans:2,exp:"SI = (100052)/100 = 100"},

    ],

    hr: [

      {q:"'Tell me about yourself'  best approach?",opts:["Recite full resume","Present-Past-Future structure","Only talk about hobbies","List achievements only"],ans:1,exp:"Present (current role)  Past (experience)  Future (goals) is the best structure."},

      {q:"'What is your greatest weakness?'  best answer?",opts:["I have no weaknesses","Fake weakness like 'I work too hard'","Real weakness + how you're improving","Refuse to answer"],ans:2,exp:"Show self-awareness: state a real weakness and the steps you're taking to improve."},

      {q:"'Why do you want to join Google?'  avoid saying?",opts:["I love the mission","Brand name and salary only","I want to solve global problems","I align with Google's culture"],ans:1,exp:"Mentioning only brand/salary shows lack of genuine interest. Focus on mission and growth."},

      {q:"STAR method stands for?",opts:["Situation Task Action Result","Strong Thinking And Reasoning","Skills Talent Ability Role","None"],ans:0,exp:"STAR = Situation, Task, Action, Result  used for behavioural interview answers."},

      {q:"'Where do you see yourself in 5 years?'",opts:["CEO of Google","Align with role growth","Say you don't know","Talk about personal life"],ans:1,exp:"Align your answer with the role's growth path and company direction."},

      {q:"Best response to 'Why should we hire you?'",opts:["I need the money","I'm the best candidate","Match your skills to their needs","I'll work very hard"],ans:2,exp:"Specifically map your unique skills and experience to what the role needs."},

      {q:"'Describe a conflict at work'  goal is to show?",opts:["You always win","Problem-solving and maturity","Others were wrong","You avoid conflict"],ans:1,exp:"Show you handle conflict maturely and constructively, focusing on the solution."},

      {q:"Notice period negotiation  best approach?",opts:["Refuse to negotiate","Be flexible and discuss","Demand immediate joining","Ignore the question"],ans:1,exp:"Show flexibility  say you'll try your best while being honest about your situation."},

      {q:"'Do you have any questions?'  best practice?",opts:["Say no questions","Ask about salary only","Ask thoughtful questions about role","Ask about leave policy"],ans:2,exp:"Always prepare 2-3 thoughtful questions about the role, team, or company direction."},

      {q:"How to handle 'We'll pay less than expected'?",opts:["Walk out","Accept immediately","Negotiate with market data","Say yes and complain later"],ans:2,exp:"Politely negotiate using market research data. Show you know your worth professionally."},

    ],

  },

  tcs: {

    quantitative: [

      {q:"60km in 1hr. Distance in 2.5hrs?",opts:["120","150","180","200"],ans:1,exp:"60  2.5 = 150km"},

      {q:"15% of 200?",opts:["25","30","35","40"],ans:1,exp:"0.15  200 = 30"},

      {q:"6 workers, 12 days. 9 workers = ?",opts:["6","8","9","10"],ans:1,exp:"72 man-days  9 = 8 days"},

      {q:"Next: 2, 6, 12, 20, ?",opts:["28","30","32","36"],ans:1,exp:"+4,+6,+8,+10  30"},

      {q:"Mark 20% up, discount 10%. Profit?",opts:["8%","10%","12%","15%"],ans:0,exp:"20-10-(2)=8%"},

      {q:"HCF of 24 and 36?",opts:["6","8","12","18"],ans:2,exp:"HCF(24,36)=12"},

      {q:"If A:B = 2:3 and B:C = 4:5, A:C?",opts:["6:10","8:15","2:5","4:9"],ans:1,exp:"A:C = 8:15"},

      {q:"Pipe A fills in 6hrs, B in 4hrs. Together?",opts:["2","2.4","3","3.6"],ans:1,exp:"1/6+1/4=5/12. Time=12/5=2.4hrs"},

      {q:"Compound interest: P=1000, R=10%, 2yrs",opts:["200","210","220","230"],ans:1,exp:"1000(1.1)-1000=210"},

      {q:"Speed ratio 3:4. Time ratio?",opts:["3:4","4:3","1:2","2:1"],ans:1,exp:"Speed inversely proportional to time  4:3"},

    ],

    technical: [

      {q:"What is normalization in DB?",opts:["Speeding up queries","Removing data redundancy","Adding indexes","Encrypting data"],ans:1,exp:"Normalization organizes a DB to reduce redundancy and improve data integrity."},

      {q:"What is a foreign key?",opts:["Primary key copy","Links two tables","Unique constraint","Index field"],ans:1,exp:"A foreign key references the primary key of another table, linking them."},

      {q:"What does SQL SELECT do?",opts:["Insert data","Retrieve data","Delete data","Update data"],ans:1,exp:"SELECT retrieves data from a database table."},

      {q:"What is OOP?",opts:["Object Oriented Programming","Online Object Processing","Open Operation Protocol","None"],ans:0,exp:"OOP organizes code using objects that combine data and behavior."},

      {q:"What is inheritance in OOP?",opts:["Hiding data","Child class gets parent properties","Multiple classes","None"],ans:1,exp:"Inheritance lets a child class inherit properties and methods from a parent class."},

      {q:"What is an index in a database?",opts:["A backup","Speeds up data retrieval","Stores passwords","Creates tables"],ans:1,exp:"An index speeds up data retrieval operations on a database table."},

      {q:"What is a JOIN in SQL?",opts:["Delete rows","Combine rows from two tables","Sort results","Group data"],ans:1,exp:"JOIN combines rows from two or more tables based on a related column."},

      {q:"What is encapsulation?",opts:["Multiple inheritance","Bundling data and methods together","Overriding methods","None"],ans:1,exp:"Encapsulation bundles data and methods into a single unit (class) and hides internals."},

      {q:"What does 'NULL' mean in SQL?",opts:["Zero","Empty string","Unknown/missing value","False"],ans:2,exp:"NULL in SQL means the value is unknown or missing  not zero or empty."},

      {q:"What is a primary key?",opts:["First column","Uniquely identifies each row","Foreign reference","Auto increment only"],ans:1,exp:"A primary key uniquely identifies each record in a table."},

    ],

    hr: [

      {q:"TCS values include?",opts:["Speed only","Integrity, Respect, Excellence","Profit first","Competition"],ans:1,exp:"TCS core values: Integrity, Respect, Excellence."},

      {q:"'Why TCS?' best answer?",opts:["Big salary","Global reach, learning culture, scale","Brand name only","Easy work"],ans:1,exp:"Mention TCS's global presence, learning opportunities, and the scale of impact."},

      {q:"How to handle repetitive work?",opts:["Complain","Find ways to optimize it","Refuse","Do it slowly"],ans:1,exp:"Show initiative  look for ways to automate or improve repetitive processes."},

      {q:"What is work-life balance to you?",opts:["Leave by 5 always","Deliver work + personal time","Work 24/7","Avoid extra tasks"],ans:1,exp:"Show you can deliver results while maintaining sustainable personal wellbeing."},

      {q:"If you disagree with your manager, you?",opts:["Ignore them","Politely discuss with data","Escalate immediately","Do it your way silently"],ans:1,exp:"Raise your concern respectfully with evidence  constructive disagreement is healthy."},

      {q:"Team vs individual work preference?",opts:["Only team","Only individual","Both, depending on task","Neither"],ans:2,exp:"Show adaptability  some tasks suit individuals, others need collaboration."},

      {q:"How do you handle tight deadlines?",opts:["Panic","Prioritize and communicate","Ignore some tasks","Ask for extension always"],ans:1,exp:"Prioritize tasks, communicate proactively, and focus on high-impact items first."},

      {q:"What motivates you at work?",opts:["Salary","Learning, impact, growth","Free time","Avoiding criticism"],ans:1,exp:"Show intrinsic motivation  learning, solving problems, and making an impact."},

      {q:"Describe yourself in 3 words",opts:["Lazy, slow, quiet","Hardworking, adaptable, curious","Perfect, flawless, best","Fast, reckless, bold"],ans:1,exp:"Choose words that are honest and relevant to professional strengths."},

      {q:"What do you know about TCS?",opts:["Nothing","India's largest IT company, global ops","A product company","A startup"],ans:1,exp:"TCS = Tata Consultancy Services, India's largest IT firm with global operations."},

    ],

  },

};



// Fallback for unknown companies

function getQuestions(companyId, category, level) {

  const base = (ALL_QUESTIONS[companyId]?.[category]) || ALL_QUESTIONS.google.technical;

  const start = ((level - 1) * 10) % base.length;

  const pool = [...base, ...base];

  return pool.slice(start, start + 10);

}



const LEVEL_DESCRIPTIONS = {

  1: { title: "Level 1  Foundations",    desc: "Core concepts every candidate must know. Build your base!" },

  2: { title: "Level 2  Building Up",    desc: "Slightly trickier. Apply what you learned and go deeper." },

  3: { title: "Level 3  Intermediate",   desc: "Real interview territory. Think carefully before answering." },

  4: { title: "Level 4  Advanced",       desc: "Senior-level thinking required. You're doing great!" },

  5: { title: "Level 5  Expert Mode",    desc: "Only the sharpest minds pass this. Give it everything!" },

};



export default function QuizScreen({ navigation, route }) {

  useWebScroll();

  const { user, company, category, level = 1, levelKey } = route.params;

  const [questions]  = useState(() => {

   const pool = getQuestions(company?.id || company, category, level);

    return pool && pool.length > 0 ? pool : [];

  });

  const [current,    setCurrent]    = useState(0);

  const [selected,   setSelected]   = useState(null);

  const [showExp,    setShowExp]     = useState(false);

  const [answers,    setAnswers]     = useState([]);

  const [timeLeft,   setTimeLeft]    = useState(300);

  const [finished,   setFinished]    = useState(false);

  const [voiceOn,    setVoiceOn]     = useState(true);

  const [voiceGender,setVoiceGender] = useState("female");

  const [showDesc,   setShowDesc]    = useState(true);
  const [resumeData, setResumeData]  = useState(null);

  const [mascot,     setMascot]      = useState({ visible: false, phrase: "", type: "correct" });
  const [hint,       setHint]        = useState("");
  const [hintUsed,   setHintUsed]    = useState(false);
  const [hintLoading,setHintLoading] = useState(false);



  const timerRef     = useRef(null);

  const slideAnim    = useRef(new Animated.Value(0)).current;

  const questionAnim = useRef(new Animated.Value(1)).current;

  const shakeAnim    = useRef(new Animated.Value(0)).current;

  const progressAnim = useRef(new Animated.Value(0)).current;

  const translateX   = useRef(new Animated.Value(0)).current;



  useScreenProtection();



  // Swipe-left to exit gesture

  const panResponder = useRef(

    PanResponder.create({

      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 20 && Math.abs(g.dy) < 40,

      onPanResponderMove: (_, g) => {

        if (g.dx < 0) translateX.setValue(g.dx);

      },

      onPanResponderRelease: (_, g) => {

        if (g.dx < -SW * 0.35) {

          Alert.alert("Exit Quiz?", "Your progress on this attempt will be lost.", [

            { text: "Stay", onPress: () => Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start() },

            {

              text: "Exit", style: "destructive",

              onPress: () => {

                Speech.stop();

                navigation.goBack();

              },

            },

          ]);

        } else {

          Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();

        }

      },

    })

  ).current;



  useEffect(() => {

    loadVoice();

  }, []);



  useEffect(() => {

    if (showDesc) return;

    Speech.stop();

    const t = setTimeout(() => speakQuestion(), 300);

    animateProgress();

    return () => { clearTimeout(t); Speech.stop(); };

  }, [current, showDesc]);



  const loadVoice = async () => {

    const d = await AsyncStorage.getItem("voice_" + user);

    if (d) { const v = JSON.parse(d); setVoiceOn(v.on); setVoiceGender(v.gender); }

  };



  const speakQuestion = () => {

    if (!voiceOn) return;

    if (questions[current]) {

      Speech.speak(`Question ${current + 1}. ${questions[current].q}`, {

        language: "en",

        pitch: voiceGender === "female" ? 1.3 : 0.8,

        rate: 0.85,

      });

    }

  };



  const animateProgress = () => {

    Animated.timing(progressAnim, {

      toValue: ((current + 1) / questions.length),

      duration: 400,

      useNativeDriver: false,

    }).start();

  };



  useEffect(() => {

    if (finished || showDesc) return;

    timerRef.current = setInterval(() => {

      setTimeLeft(t => {

        if (t <= 1) { clearInterval(timerRef.current); handleFinish([...answers]); return 0; }

        return t - 1;

      });

    }, 1000);

    return () => clearInterval(timerRef.current);

  }, [finished, showDesc]);

  useEffect(() => { setHint(''); setHintUsed(false); setHintLoading(false); }, [current]);




  const shakeCard = () => {

    Animated.sequence([

      Animated.timing(shakeAnim, { toValue:  8, duration: 60, useNativeDriver: true }),

      Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),

      Animated.timing(shakeAnim, { toValue:  6, duration: 60, useNativeDriver: true }),

      Animated.timing(shakeAnim, { toValue:  0, duration: 60, useNativeDriver: true }),

    ]).start();

  };



  const slideNextQuestion = (onDone) => {

    Animated.sequence([

      Animated.timing(questionAnim, { toValue: 0, duration: 200, useNativeDriver: true }),

      Animated.timing(questionAnim, { toValue: 1, duration: 200, useNativeDriver: true }),

    ]).start(onDone);

  };



  const handleSelect = (idx) => {

    if (selected !== null) return;

    setSelected(idx);

    setShowExp(true);



    const correct = idx === questions[current].ans;

    const newAnswers = [...answers, { correct }];
    if (levelKey) {
      AsyncStorage.setItem(
        'quiz_progress_' + levelKey,
        JSON.stringify({ current: current + 1, answers: newAnswers, timeLeft })
      );
    }

    setAnswers(newAnswers);



    const phrase = correct

      ? CORRECT_PHRASES[Math.floor(Math.random() * CORRECT_PHRASES.length)]

      : WRONG_PHRASES[Math.floor(Math.random() * WRONG_PHRASES.length)];



    setMascot({ visible: true, phrase, type: correct ? "correct" : "wrong" });



    Speech.stop();

    if (voiceOn) {

      if (correct) {

        Speech.speak("Super! Correct answer!", {

          pitch: voiceGender === "female" ? 1.3 : 0.8, rate: 0.95,

        });

      } else {

        Speech.speak("Oops! Wrong answer.", {

          pitch: voiceGender === "female" ? 1.3 : 0.8, rate: 0.95,

        });

        shakeCard();

      }

    } else if (!correct) {

      shakeCard();

    }

  };



  const handleFinish = async (ans) => {

    clearInterval(timerRef.current);

    Speech.stop();

    setFinished(true);



    if (levelKey) AsyncStorage.removeItem('quiz_progress_' + levelKey);
    const correct = ans.filter(a => a.correct).length;

    const pct     = Math.round((correct / questions.length) * 100);

    const passed  = pct >= 90;



    if (levelKey) {

      const key  = "interview_levels_" + user;

      const prev = JSON.parse(await AsyncStorage.getItem(key) || "{}");

      await AsyncStorage.setItem(key, JSON.stringify({ ...prev, [levelKey]: passed ? "passed" : "failed" }));

    }



    // Streak

    const today = new Date().toDateString();

    const sk    = "streak_" + user;

    const sd    = JSON.parse(await AsyncStorage.getItem(sk) || '{"count":0,"lastDate":""}');

    if (sd.lastDate !== today) {

      sd.count += 1; sd.lastDate = today;

      await AsyncStorage.setItem(sk, JSON.stringify(sd));

    }



    navigation.replace("Result", {

      user, correct, total: questions.length, pct, passed, company, category, level, levelKey,

    });

  };



  //  Level description overlay 

  if (showDesc) {

    const info = LEVEL_DESCRIPTIONS[level] || LEVEL_DESCRIPTIONS[1];

    const themeColor = "#b06eff";

    return (

      <SafeAreaView style={s.container}>

        <View style={s.descOverlay}>

          <View style={s.descCard}>

            <Text style={s.descEmoji}>{level === 5 ? "" : level === 4 ? "" : level === 3 ? "" : level === 2 ? "" : ""}</Text>

            <Text style={[s.descTitle, { color: themeColor }]}>{info.title}</Text>

            <Text style={s.descText}>{info.desc}</Text>

            <Text style={s.descCompany}>{company.emoji} {company.name}  {category}</Text>

            <Text style={s.descCount}>10 questions  Need 90% to pass</Text>

            <TouchableOpacity

              style={[s.descBtn, { backgroundColor: themeColor }]}

              onPress={() => {

                setShowDesc(false);

                animateProgress();

                Speech.stop();

              }}

            >

              <Text style={s.descBtnText}>Let's Go! </Text>

            </TouchableOpacity>

          </View>

        </View>

      </SafeAreaView>

    );

  }



  if (finished) return (

    <View style={s.container}>

      <Text style={s.savingText}>Saving your progress </Text>

    </View>

  );



  const q    = questions[current];



  const mins = Math.floor(timeLeft / 60);

  const secs = timeLeft % 60;

  const isLow = timeLeft <= 60;



  const progressWidth = progressAnim.interpolate({

    inputRange: [0, 1],

    outputRange: ["0%", "100%"],

  });



  return (

    <SafeAreaView style={s.container}>

      <Animated.View

        style={[s.screen, { transform: [{ translateX }] }]}

        {...panResponder.panHandlers}

      >

        {/* Mascot overlay */}

        <MascotReaction

          phrase={mascot.phrase}

          type={mascot.type}

          visible={mascot.visible}

          onDone={() => setMascot(m => ({ ...m, visible: false }))}

        />



        {/* Header */}

        <View style={s.header}>

          <View style={s.headerLeft}>

            <TouchableOpacity onPress={() => { Speech.stop(); navigation.goBack(); }} style={s.backBtn}>

              <Text style={s.backBtnText}> Back</Text>

            </TouchableOpacity>

          <Text style={s.swipeHint}> swipe to exit</Text>

          </View>

          <View style={s.headerRight}>

            <TouchableOpacity

              style={s.voiceBtn}

              onPress={() => {

                const nv = !voiceOn;

                setVoiceOn(nv);

                AsyncStorage.getItem("voice_" + user).then(d => {

                  const v = d ? JSON.parse(d) : { gender: "female" };

                  AsyncStorage.setItem("voice_" + user, JSON.stringify({ ...v, on: nv }));

                });

                if (nv) Speech.speak(q.q, { pitch: voiceGender === "female" ? 1.3 : 0.8, rate: 0.85 });

                else Speech.stop();

              }}

            >

              <Text style={s.voiceIcon}>{voiceOn ? "" : ""}</Text>

            </TouchableOpacity>

            <View style={[s.timerBox, isLow && s.timerBoxLow]}>

              <Text style={[s.timerText, isLow && s.timerTextLow]}>

                {mins}:{secs.toString().padStart(2, "0")}

              </Text>

            </View>

          </View>

        </View>



        {/* Progress bar */}

        <View style={s.progressBg}>

          <Animated.View style={[s.progressFill, { width: progressWidth }]} />

        </View>

        <Text style={s.progressLabel}>

          {company.emoji} {company.name}  Level {level}  Q{current + 1}/10

        </Text>



        <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>



          {/* Question card */}

          <Animated.View style={[

            s.questionCard,

            { transform: [{ translateX: shakeAnim }, { scale: questionAnim }] },

          ]}>

            <View style={s.qNumRow}>

              <Text style={s.qNum}>Q{current + 1}</Text>

              <Text style={s.qCategory}>{category.toUpperCase()}</Text>

            </View>

            <Text style={s.question}>{q.q}</Text>

            {voiceOn && <Text style={s.speakIndicator}> Reading aloud</Text>}
            {!hintUsed && selected === null && (
              <TouchableOpacity
                style={s.hintBtn}
                onPress={async () => {
                  if (hintLoading) return;
                  setHintLoading(true);
                  setHintUsed(true);
                  try {
                    const res = await fetch('http://localhost:3001', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', 'x-api-key': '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', 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
                      body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1000, messages: [{ role: 'user', content: 'Give a short 1-2 sentence hint (no answer) for: ' + q.q + ' Options: ' + q.opts.join(', ') }] })
                    });
                    const data = await res.json();
                    setHint(data.content?.[0]?.text || 'Think carefully!');
                  } catch(e) { setHint('Think about the core concept!'); }
                  setHintLoading(false);
                }}
              >
                <Text style={s.hintBtnText}>{hintLoading ? 'Getting hint...' : 'AI Hint'}</Text>
              </TouchableOpacity>
            )}
            {hint !== '' && (
              <View style={s.hintBox}>
                <Text style={{ color:'#f59e0b', fontWeight:'800', fontSize:13, marginBottom:4 }}>Hint</Text>
                <Text style={{ color:'#c0a060', fontSize:13, lineHeight:20 }}>{hint}</Text>
              </View>
            )}

          </Animated.View>



          {/* Options */}

          {q.opts.map((opt, i) => {

            const isCorrect   = selected !== null && i === q.ans;

            const isWrongPick = selected !== null && i === selected && selected !== q.ans;

            return (

              <TouchableOpacity

                key={i}

                style={[

                  s.option,

                  isCorrect   && s.optionCorrect,

                  isWrongPick && s.optionWrong,

                  selected !== null && !isCorrect && !isWrongPick && s.optionDim,

                ]}

                onPress={() => handleSelect(i)}

                disabled={selected !== null}

                activeOpacity={0.8}

              >

                <View style={[

                  s.optLetter,

                  isCorrect   && s.optLetterCorrect,

                  isWrongPick && s.optLetterWrong,

                ]}>

                  <Text style={[

                    s.optLetterText,

                    isCorrect   && { color: "#39ff8f" },

                    isWrongPick && { color: "#ff6b6b" },

                  ]}>{"ABCD"[i]}</Text>

                </View>

                <Text style={[

                  s.optText,

                  isCorrect   && { color: "#39ff8f" },

                  isWrongPick && { color: "#ff6b6b" },

                  selected !== null && !isCorrect && !isWrongPick && { color: "#3d4d66" },

                ]}>{opt}</Text>

                {isCorrect   && <Text style={s.checkmark}></Text>}

                {isWrongPick && <Text style={s.crossmark}></Text>}

              </TouchableOpacity>

            );

          })}



          {/* Explanation box */}

          {showExp && (

            <Animated.View style={[

              s.expBox,

              selected === q.ans ? s.expBoxCorrect : s.expBoxWrong,

              { opacity: questionAnim },

            ]}>

              <Text style={[

                s.expTitle,

                { color: selected === q.ans ? "#39ff8f" : "#ff6b6b" },

              ]}>

                {selected === q.ans ? " Correct!" : " Incorrect"}

              </Text>

              <Text style={s.expText}>{q.exp}</Text>

            </Animated.View>

          )}



          {selected !== null && (

            <TouchableOpacity

              style={s.nextBtn}

              onPress={() => {

                Speech.stop();

                setMascot(m => ({ ...m, visible: false }));

                if (current + 1 >= questions.length) {

                  handleFinish(answers);

                } else {

                  slideNextQuestion(() => {

                    setCurrent(c => c + 1);

                    setSelected(null);
                    setHint('');
                    setHintUsed(false);

                    setShowExp(false);

                  });

                }

              }}

            >

              <Text style={s.nextBtnText}>

                {current + 1 >= questions.length ? "Finish " : "Next "}

              </Text>

            </TouchableOpacity>

          )}





          <View style={{ height: 32 }} />

        </ScrollView>

      </Animated.View>

    </SafeAreaView>

  );

}



const s = StyleSheet.create({

  container: { flex: 1, backgroundColor: "#020408" },

  screen:    { flex: 1 },

  savingText: {

    color: "#b06eff", fontSize: 20, fontWeight: "700",

    textAlign: "center", marginTop: 200,

  },



  // Level description overlay

  descOverlay: { flex: 1, alignItems: "center", justifyContent: "center", padding: 28 },

  descCard: {

    backgroundColor: "#0c1220", borderRadius: 24,

    borderWidth: 1, borderColor: "#1a2235",

    padding: 32, alignItems: "center", width: "100%",

  },

  descEmoji:   { fontSize: 64, marginBottom: 16 },

  descTitle:   { fontSize: 22, fontWeight: "900", textAlign: "center", marginBottom: 12 },

  descText:    { color: "#7a8baa", fontSize: 15, textAlign: "center", lineHeight: 22, marginBottom: 20 },

  descCompany: { color: "#f0f4ff", fontSize: 14, fontWeight: "700", marginBottom: 6 },

  descCount:   { color: "#3d4d66", fontSize: 13, marginBottom: 28 },

  descBtn: {

    width: "100%", borderRadius: 14, paddingVertical: 16,

    alignItems: "center",

    shadowOpacity: 0.4, shadowRadius: 16, elevation: 8,

  },

  descBtnText: { color: "#fff", fontWeight: "900", fontSize: 17 },



  header: {

    flexDirection: "row", justifyContent: "space-between", alignItems: "center",

    paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8,

  },

  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },

  backBtn: { paddingHorizontal: 6, paddingVertical: 4 },

  backBtnText: { color: "#b06eff", fontSize: 15, fontWeight: "700" },

  swipeHint: { color: "#3d4d66", fontSize: 12 },

  voiceBtn: {

    backgroundColor: "#0c1220", borderRadius: 10, padding: 8,

    borderWidth: 1, borderColor: "#1a2235",

  },

  voiceIcon: { fontSize: 18 },

  timerBox: {

    backgroundColor: "#0c1220", borderRadius: 10,

    borderWidth: 1, borderColor: "#1a2235",

    paddingHorizontal: 12, paddingVertical: 8,

  },

  timerBoxLow: { borderColor: "#ff6b6b55", backgroundColor: "#2e0000" },

  timerText:    { color: "#f0f4ff", fontWeight: "700", fontSize: 16 },

  timerTextLow: { color: "#ff6b6b" },



  // Progress

  progressBg: {

    height: 4, backgroundColor: "#0c1220",

    marginHorizontal: 20, borderRadius: 2, overflow: "hidden", marginBottom: 8,

  },

  progressFill: { height: "100%", backgroundColor: "#b06eff", borderRadius: 2 },

  progressLabel: {

    color: "#3d4d66", fontSize: 12, textAlign: "center", marginBottom: 16,

  },



  scroll: { paddingHorizontal: 20 },



  // Question card

  questionCard: {

    backgroundColor: "#0c1220",

    borderRadius: 20, borderWidth: 1, borderColor: "#1a2235",

    padding: 24, marginBottom: 16,

  },

  qNumRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },

  qNum:      { color: "#3d4d66", fontSize: 13, fontWeight: "700" },

  qCategory: { color: "#3d4d66", fontSize: 11, fontWeight: "700", letterSpacing: 1 },

  question:  { color: "#f0f4ff", fontSize: 18, fontWeight: "600", lineHeight: 28 },

  speakIndicator: { color: "#b06eff", fontSize: 11, marginTop: 10, fontWeight: "600" },

  nextBtn: { marginHorizontal: 20, marginTop: 16, marginBottom: 8, backgroundColor: "#b06eff", borderRadius: 14, paddingVertical: 16, alignItems: "center" },

  nextBtnText: { color: "#fff", fontSize: 17, fontWeight: "900" },

  nextBtn: {

    marginHorizontal: 20, marginTop: 16, marginBottom: 8,

    backgroundColor: "#b06eff", borderRadius: 14,

    paddingVertical: 16, alignItems: "center",

    shadowColor: "#b06eff", shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,

  },

  nextBtnText: { color: "#fff", fontSize: 17, fontWeight: "900", letterSpacing: 0.5 },



  // Options

  option: {

    backgroundColor: "#0c1220",

    borderRadius: 14, borderWidth: 1, borderColor: "#1a2235",

    padding: 16, marginBottom: 10,

    flexDirection: "row", alignItems: "center", gap: 12,

  },

  optionCorrect: { backgroundColor: "#0a2010", borderColor: "#39ff8f55" },

  optionWrong:   { backgroundColor: "#200a0a", borderColor: "#ff6b6b55" },

  optionDim:     { opacity: 0.4 },

  optLetter: {

    width: 32, height: 32, borderRadius: 10,

    backgroundColor: "#1a2235",

    alignItems: "center", justifyContent: "center",

  },

  optLetterCorrect: { backgroundColor: "#0a3020" },

  optLetterWrong:   { backgroundColor: "#3a0a0a" },

  optLetterText: { color: "#7a8baa", fontSize: 14, fontWeight: "700" },

  optText:   { flex: 1, color: "#f0f4ff", fontSize: 15 },

  checkmark: { color: "#39ff8f", fontSize: 18, fontWeight: "900" },

  crossmark: { color: "#ff6b6b", fontSize: 18, fontWeight: "900" },



  // Explanation

  expBox: {

    borderRadius: 16, padding: 18,

    borderWidth: 1, marginTop: 4, marginBottom: 4,

  },

  expBoxCorrect: { backgroundColor: "#0a2010", borderColor: "#39ff8f33" },

  expBoxWrong:   { backgroundColor: "#200a0a", borderColor: "#ff6b6b33" },

  expTitle: { fontSize: 15, fontWeight: "800", marginBottom: 8 },

  expText:  { color: "#7a8baa", fontSize: 14, lineHeight: 22 },
  hintBtn: { marginTop:10, backgroundColor:"#1a2235", borderRadius:10, paddingVertical:8, paddingHorizontal:14, alignSelf:"flex-start", borderWidth:1, borderColor:"#f59e0b44" },
  hintBtnText: { color:"#f59e0b", fontSize:13, fontWeight:"700" },
  hintBox: { marginTop:10, backgroundColor:"#1a1500", borderRadius:12, padding:14, borderWidth:1, borderColor:"#f59e0b33" },
  hintTitle: { color:"#f59e0b", fontWeight:"800", fontSize:13, marginBottom:4 },
  hintText: { color:"#c0a060", fontSize:13, lineHeight:20 },

});





