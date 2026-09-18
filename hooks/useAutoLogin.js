// hooks/useAutoLogin.js
// Persists user session so they don't re-login on every app launch

import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SESSION_KEY = "mv_session";
const SESSION_TTL = 30 * 24 * 60 * 60 * 1000; // 30 days

export default function useAutoLogin() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SESSION_KEY);
        if (raw) {
          const { username, savedAt } = JSON.parse(raw);
          const age = Date.now() - savedAt;
          if (age < SESSION_TTL && username) {
            setUser(username);
          } else {
            await AsyncStorage.removeItem(SESSION_KEY);
          }
        }
      } catch (_) {}
      setLoading(false);
    })();
  }, []);

  const saveSession = async (username) => {
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify({
      username,
      savedAt: Date.now(),
    }));
    setUser(username);
  };

  const clearSession = async () => {
    await AsyncStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return { user, loading, saveSession, clearSession };
}
