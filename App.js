import { NavigationContainer } from "@react-navigation/native";
import { useState } from "react";
import SplashScreen from "./screens/SplashScreen";
import { createStackNavigator } from "@react-navigation/stack";
import { StatusBar } from "expo-status-bar";

import AuthScreen from "./screens/AuthScreen";
import HomeScreen from "./screens/HomeScreen";
import LevelsScreen from "./screens/LevelsScreen";
import InterviewScreen from "./screens/InterviewScreen";
import MultiplayerScreen from "./screens/MultiplayerScreen";
import LeaderboardScreen from "./screens/LeaderboardScreen";
import QuizScreen from "./screens/QuizScreen";
import ResultScreen from "./screens/ResultScreen";
import EscapeQuizScreen from "./screens/EscapeQuizScreen";
import EscapeResultScreen from "./screens/EscapeResultScreen";
import VoiceSettingsScreen from "./screens/VoiceSettingsScreen";
import ForgotPasswordScreen from "./screens/ForgotPasswordScreen";

const Stack = createStackNavigator();

export default function App() {
  const [splash, setSplash] = useState(true);

  return (
    <NavigationContainer>
      <StatusBar style="light" />

      {splash ? (
        <SplashScreen
          variant="startup"
          onDone={() => setSplash(false)}
        />
      ) : (
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen
            name="Auth"
            component={AuthScreen}
          />

          <Stack.Screen
            name="Home"
            component={HomeScreen}
          />

          <Stack.Screen
            name="Levels"
            component={LevelsScreen}
          />

          <Stack.Screen
            name="Interview"
            component={InterviewScreen}
          />

          <Stack.Screen
            name="Multiplayer"
            component={MultiplayerScreen}
          />

          <Stack.Screen
            name="Leaderboard"
            component={LeaderboardScreen}
          />

          <Stack.Screen
            name="Quiz"
            component={QuizScreen}
          />

          <Stack.Screen
            name="Result"
            component={ResultScreen}
          />

          <Stack.Screen
            name="EscapeQuiz"
            component={EscapeQuizScreen}
          />

          <Stack.Screen
            name="EscapeResult"
            component={EscapeResultScreen}
          />

          <Stack.Screen
            name="VoiceSettings"
            component={VoiceSettingsScreen}
          />

          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPasswordScreen}
          />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}