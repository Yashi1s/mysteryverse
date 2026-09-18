// data/userStats.js
import AsyncStorage from "@react-native-async-storage/async-storage";

export const BADGES = [
  { id:"first_win",    label:"First Win",       emoji:"🏅", desc:"Complete your first quiz",         check:(s)=>s.totalDone>=1 },
  { id:"streak_3",     label:"On Fire",          emoji:"🔥", desc:"3 day streak",                     check:(s)=>s.streak>=3 },
  { id:"streak_7",     label:"Week Warrior",     emoji:"⚡", desc:"7 day streak",                     check:(s)=>s.streak>=7 },
  { id:"xp_500",       label:"Rising Star",      emoji:"⭐", desc:"Earn 500 XP",                      check:(s)=>s.xp>=500 },
  { id:"xp_2000",      label:"Expert",           emoji:"💎", desc:"Earn 2000 XP",                     check:(s)=>s.xp>=2000 },
  { id:"google_done",  label:"Google Cracker",   emoji:"🔵", desc:"Complete all Google levels",       check:(s)=>s.companiesDone?.includes("google") },
  { id:"speed_demon",  label:"Speed Demon",      emoji:"🚀", desc:"Finish a quiz under 60 seconds",   check:(s)=>s.fastFinish },
  { id:"perfect",      label:"Perfectionist",    emoji:"💯", desc:"Score 100% on any quiz",           check:(s)=>s.perfect },
];

export async function loadUserStats(user) {
  const streak = JSON.parse(await AsyncStorage.getItem("streak_"+user)||'{"count":0}');
  const progress = JSON.parse(await AsyncStorage.getItem("interview_levels_"+user)||"{}");
  const escProgress = JSON.parse(await AsyncStorage.getItem("levels_"+user)||"{}");
  const totalDone = Object.values(progress).reduce((a,b)=>a+(b==="passed"?1:0),0)
                  + Object.values(escProgress).reduce((a,b)=>a+(typeof b==="number"?b:0),0);
  const xp = totalDone * 50;
  const companiesDone = Object.entries(progress)
    .filter(([k,v])=>v==="passed").map(([k])=>k.split("_")[0]);
  const fastFinish = JSON.parse(await AsyncStorage.getItem("fast_finish_"+user)||"false");
  const perfect = JSON.parse(await AsyncStorage.getItem("perfect_"+user)||"false");
  return { streak: streak.count||0, xp, totalDone, companiesDone, fastFinish, perfect };
}

export async function updateStreak(user) {
  const today = new Date().toDateString();
  const data = JSON.parse(await AsyncStorage.getItem("streak_"+user)||'{"count":0,"last":""}');
  const yesterday = new Date(Date.now()-86400000).toDateString();
  if (data.last === today) return data.count;
  const newCount = data.last === yesterday ? data.count + 1 : 1;
  await AsyncStorage.setItem("streak_"+user, JSON.stringify({count:newCount, last:today}));
  return newCount;
}

export async function markFastFinish(user) {
  await AsyncStorage.setItem("fast_finish_"+user, "true");
}

export async function markPerfect(user) {
  await AsyncStorage.setItem("perfect_"+user, "true");
}