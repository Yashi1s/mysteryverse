import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  useWindowDimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { escapeRooms } from "../data/questionsData";

const LevelsScreen = ({ navigation }) => {
  const { height: screenHeight } = useWindowDimensions();

  const [expandedRoom, setExpandedRoom] = useState(null);
  const [unlockedLevels, setUnlockedLevels] = useState({});

  // ---------------------------------------------------------
  // LOAD UNLOCKED LEVELS
  // ---------------------------------------------------------
  useEffect(() => {
    loadUnlockedLevels();

    const unsubscribe = navigation.addListener("focus", () => {
      loadUnlockedLevels();
    });

    return unsubscribe;
  }, [navigation]);

  const loadUnlockedLevels = async () => {
    try {
      const stored = await AsyncStorage.getItem("unlockedLevels");

      if (stored) {
        setUnlockedLevels(JSON.parse(stored));
      } else {
        // Level 1 is unlocked by default for every room
        const initial = {};

        escapeRooms.forEach((room) => {
          initial[`room_${room.id}_level_1`] = true;
        });

        setUnlockedLevels(initial);

        await AsyncStorage.setItem(
          "unlockedLevels",
          JSON.stringify(initial)
        );
      }
    } catch (error) {
      console.error("Error loading unlocked levels:", error);
    }
  };

  // ---------------------------------------------------------
  // CHECK LEVEL UNLOCK
  // ---------------------------------------------------------
  const isLevelUnlocked = (roomId, levelNum) => {
    return unlockedLevels[`room_${roomId}_level_${levelNum}`] === true;
  };

  // ---------------------------------------------------------
  // LEVEL PRESS
  // ---------------------------------------------------------
  const handleLevelPress = (roomId, levelNum) => {
    if (!isLevelUnlocked(roomId, levelNum)) {
      return;
    }

    navigation.navigate("EscapeQuiz", {
      roomId: roomId,
      levelId: levelNum,
    });
  };

  // ---------------------------------------------------------
  // EXPAND / COLLAPSE ROOM
  // ---------------------------------------------------------
  const toggleRoom = (roomId) => {
    setExpandedRoom((current) =>
      current === roomId ? null : roomId
    );
  };

  // ---------------------------------------------------------
  // GET UNLOCKED COUNT
  // ---------------------------------------------------------
  const getUnlockedCount = (roomId) => {
    return Object.keys(unlockedLevels).filter((key) =>
      key.startsWith(`room_${roomId}_level_`)
    ).length;
  };

  // ---------------------------------------------------------
  // PROGRESS %
  // ---------------------------------------------------------
  const getProgressPercentage = (roomId) => {
    const unlockedCount = getUnlockedCount(roomId);

    return Math.min((unlockedCount / 4) * 100, 100);
  };

  // ---------------------------------------------------------
  // IMPORTANT:
  // On web, give ScrollView a real height.
  // This prevents React Navigation from trapping the page
  // inside a non-scrollable viewport.
  // ---------------------------------------------------------
  const scrollHeight =
    Platform.OS === "web"
      ? Math.max(screenHeight - 250, 300)
      : undefined;

  return (
    <View style={styles.container}>

      {/* =====================================================
          HEADER
      ===================================================== */}
      <View style={styles.header}>

        {/* BACK BUTTON */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Text style={styles.backButtonText}>
            ← Back to Home
          </Text>
        </TouchableOpacity>

        {/* TITLE */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>
            🕹️ Escape Rooms
          </Text>

          <Text style={styles.subtitle}>
            5 Rooms × 4 Levels × 10 Questions = 200 Total Challenges
          </Text>
        </View>
      </View>

      {/* =====================================================
          MAIN PAGE SCROLL
          ONLY ONE VERTICAL SCROLLVIEW
      ===================================================== */}
      <ScrollView
        style={[
          styles.roomsScroll,
          Platform.OS === "web" && {
            height: scrollHeight,
          },
        ]}
        contentContainerStyle={styles.roomsContent}
        showsVerticalScrollIndicator={true}
        scrollEnabled={true}
        nestedScrollEnabled={true}
        keyboardShouldPersistTaps="handled"
        directionalLockEnabled={true}
        overScrollMode="always"
        bounces={true}
      >

        {/* ===================================================
            ROOMS
        =================================================== */}
        {escapeRooms.map((room) => {
          const isExpanded = expandedRoom === room.id;

          const unlockedCount = getUnlockedCount(room.id);

          const progressPercentage =
            getProgressPercentage(room.id);

          return (
            <View
              key={room.id}
              style={styles.roomWrapper}
            >

              {/* =================================================
                  ROOM CARD
              ================================================= */}
              <TouchableOpacity
                style={[
                  styles.roomCard,
                  {
                    backgroundColor:
                      room.color || "#7c3aed",
                  },
                ]}
                onPress={() => toggleRoom(room.id)}
                activeOpacity={0.85}
              >

                {/* ROOM HEADER */}
                <View style={styles.roomHeader}>

                  <View style={styles.roomTitleArea}>

                    {/* EMOJI */}
                    <Text style={styles.roomEmoji}>
                      {room.emoji}
                    </Text>

                    {/* NAME + DESCRIPTION */}
                    <View style={styles.roomTextArea}>

                      <Text style={styles.roomName}>
                        {room.name}
                      </Text>

                      <Text style={styles.roomSubtitle}>
                        4 Levels × 10 Questions = 40 Total
                      </Text>

                    </View>
                  </View>

                  {/* ARROW */}
                  <Text style={styles.expandIcon}>
                    {isExpanded ? "▼" : "▶"}
                  </Text>

                </View>

                {/* =================================================
                    PROGRESS
                ================================================= */}
                <View style={styles.progressSection}>

                  <View style={styles.progressBar}>

                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${progressPercentage}%`,
                        },
                      ]}
                    />

                  </View>

                  <Text style={styles.progressText}>
                    {unlockedCount}/4 Levels Unlocked
                  </Text>

                </View>

              </TouchableOpacity>

              {/* =================================================
                  EXPANDED LEVELS

                  IMPORTANT:
                  NO ScrollView HERE.

                  The MAIN ScrollView above handles all scrolling.
              ================================================= */}
              {isExpanded && (
                <View style={styles.levelsPanel}>

                  {room.levels.map((level) => {

                    const isUnlocked =
                      isLevelUnlocked(
                        room.id,
                        level.num
                      );

                    return (
                      <TouchableOpacity
                        key={level.num}
                        style={[
                          styles.levelButton,
                          !isUnlocked &&
                            styles.levelButtonLocked,
                        ]}
                        onPress={() =>
                          handleLevelPress(
                            room.id,
                            level.num
                          )
                        }
                        disabled={!isUnlocked}
                        activeOpacity={
                          isUnlocked ? 0.7 : 1
                        }
                      >

                        {/* LEFT SIDE */}
                        <View style={styles.levelLeft}>

                          <Text style={styles.levelIcon}>
                            {isUnlocked ? "🔓" : "🔒"}
                          </Text>

                          <View style={styles.levelInfo}>

                            <Text
                              style={styles.levelTitle}
                              numberOfLines={2}
                            >
                              Level {level.num}:{" "}
                              {level.name}
                            </Text>

                            <Text
                              style={
                                styles.levelQuestions
                              }
                            >
                              10 Questions
                            </Text>

                          </View>

                        </View>

                        {/* RIGHT ARROW */}
                        <Text style={styles.levelArrow}>
                          →
                        </Text>

                      </TouchableOpacity>
                    );
                  })}

                  {/* SMALL SPACE AFTER LEVELS */}
                  <View style={styles.levelBottomSpace} />

                </View>
              )}

            </View>
          );
        })}

        {/* =====================================================
            BOTTOM SPACE
        ===================================================== */}
        <View style={styles.bottomPadding} />

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({

  // =========================================================
  // ROOT
  // =========================================================
  container: {
    flex: 1,
    width: "100%",
    minHeight: 0,
    backgroundColor: "#0f172a",

    ...(Platform.OS === "web"
      ? {
          height: "100vh",
          overflow: "hidden",
        }
      : {}),
  },

  // =========================================================
  // HEADER
  // =========================================================
  header: {
    width: "100%",
    flexShrink: 0,
    backgroundColor: "#1e293b",
    borderBottomWidth: 2,
    borderBottomColor: "#475569",
  },

  // =========================================================
  // BACK BUTTON
  // =========================================================
  backButton: {
    alignSelf: "flex-start",
    marginLeft: 16,
    marginTop: 16,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#334155",
    borderWidth: 1,
    borderColor: "#64748b",

    ...(Platform.OS === "web"
      ? {
          cursor: "pointer",
        }
      : {}),
  },

  backButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },

  // =========================================================
  // TITLE SECTION
  // =========================================================
  titleSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },

  mainTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 13,
    color: "#94a3b8",
    fontStyle: "italic",
  },

  // =========================================================
  // MAIN SCROLLVIEW
  // =========================================================
  roomsScroll: {
    width: "100%",
    minHeight: 0,

    ...(Platform.OS === "web"
      ? {
          overflowY: "auto",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
        }
      : {}),
  },

  roomsContent: {
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 100,

    // IMPORTANT
    // Do NOT use flexGrow: 1 here.
    flexGrow: 0,
  },

  // =========================================================
  // ROOM WRAPPER
  // =========================================================
  roomWrapper: {
    width: "100%",
    marginBottom: 14,
    flexShrink: 0,
  },

  // =========================================================
  // ROOM CARD
  // =========================================================
  roomCard: {
    width: "100%",
    borderRadius: 16,
    overflow: "hidden",

    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.15)",

    elevation: 8,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,

    ...(Platform.OS === "web"
      ? {
          cursor: "pointer",
        }
      : {}),
  },

  // =========================================================
  // ROOM HEADER
  // =========================================================
  roomHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    paddingVertical: 18,
    paddingHorizontal: 16,
  },

  roomTitleArea: {
    flexDirection: "row",
    alignItems: "center",

    flex: 1,

    gap: 14,
  },

  roomEmoji: {
    fontSize: 40,
    width: 48,
    textAlign: "center",
  },

  roomTextArea: {
    flex: 1,
    minWidth: 0,
  },

  roomName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 2,
  },

  roomSubtitle: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
  },

  expandIcon: {
    fontSize: 20,
    color: "#ffffff",
    fontWeight: "bold",
    marginLeft: 12,
  },

  // =========================================================
  // PROGRESS
  // =========================================================
  progressSection: {
    paddingHorizontal: 16,
    paddingBottom: 14,

    gap: 8,
  },

  progressBar: {
    width: "100%",
    height: 8,

    backgroundColor: "rgba(0,0,0,0.3)",

    borderRadius: 4,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",

    backgroundColor: "#4ade80",

    borderRadius: 4,
  },

  progressText: {
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    fontWeight: "500",
  },

  // =========================================================
  // LEVEL PANEL
  // =========================================================
  levelsPanel: {
    width: "100%",

    backgroundColor: "rgba(0,0,0,0.3)",

    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,

    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 4,

    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.1)",
  },

  // =========================================================
  // LEVEL BUTTON
  // =========================================================
  levelButton: {
    width: "100%",

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    backgroundColor: "rgba(255,255,255,0.1)",

    borderRadius: 12,

    paddingVertical: 14,
    paddingHorizontal: 14,

    marginBottom: 10,

    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.2)",

    ...(Platform.OS === "web"
      ? {
          cursor: "pointer",
        }
      : {}),
  },

  levelButtonLocked: {
    opacity: 0.4,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  // =========================================================
  // LEVEL LEFT
  // =========================================================
  levelLeft: {
    flexDirection: "row",
    alignItems: "center",

    gap: 12,

    flex: 1,
    minWidth: 0,
  },

  levelIcon: {
    fontSize: 24,

    width: 30,

    textAlign: "center",
  },

  levelInfo: {
    flex: 1,
    minWidth: 0,
  },

  levelTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#ffffff",

    marginBottom: 2,
  },

  levelQuestions: {
    fontSize: 12,
    color: "#cbd5e0",
  },

  levelArrow: {
    fontSize: 18,

    color: "rgba(255,255,255,0.6)",

    marginLeft: 8,
  },

  // =========================================================
  // SPACING
  // =========================================================
  levelBottomSpace: {
    height: 6,
  },

  bottomPadding: {
    height: 80,
  },
});

export default LevelsScreen;