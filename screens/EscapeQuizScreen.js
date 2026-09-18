import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { escapeRooms } from '../data/questionsData';

const EscapeQuizScreen = ({ route, navigation }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [roomName, setRoomName] = useState('');
  const [levelNum, setLevelNum] = useState(0);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get roomId and levelId from route params
      const { roomId, levelId } = route.params || {};

      if (!roomId || !levelId) {
        setError('Missing room or level ID');
        setLoading(false);
        return;
      }

      // Find the room
      const room = escapeRooms.find((r) => r.id === parseInt(roomId));
      if (!room) {
        setError(`Room ${roomId} not found`);
        setLoading(false);
        return;
      }

      // Find the level
      const level = room.levels.find((l) => l.num === parseInt(levelId));
      if (!level || !level.questions || level.questions.length === 0) {
        setError(`Level ${levelId} or questions not found`);
        setLoading(false);
        return;
      }

      setRoomName(room.name);
      setLevelNum(levelId);
      setQuestions(level.questions);
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setLoading(false);
    } catch (err) {
      console.error('Error loading questions:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answerIndex) => {
    if (selectedAnswer !== null) return; // Already answered
    setSelectedAnswer(answerIndex);

    // Check if correct
    if (answerIndex === currentQuestion.correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = async () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      // Quiz finished - save score and unlock next level
      await finishQuiz();
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(null);
    } else {
      navigation.goBack();
    }
  };

  const finishQuiz = async () => {
    const percentage = Math.round((score / questions.length) * 100);
    const { roomId, levelId } = route.params;

    try {
      // Save score to AsyncStorage
      const key = `room_${roomId}_level_${levelId}`;
      await AsyncStorage.setItem(key, JSON.stringify({ score: percentage, completed: true }));

      // Unlock next level if score >= 90%
      if (percentage >= 90 && levelId < 4) {
        const nextKey = `room_${roomId}_level_${levelId + 1}`;
        await AsyncStorage.setItem(`${nextKey}_unlocked`, 'true');
      }

      // Navigate to result screen
      navigation.navigate('EscapeResult', {
        score: percentage,
        total: questions.length,
        correctAnswers: score,
        roomName: roomName,
        levelId: levelId,
      });
    } catch (err) {
      console.error('Error saving score:', err);
      Alert.alert('Error', 'Could not save your score');
    }
  };

  // Loading state
  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading questions...</Text>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // No questions
  if (!currentQuestion) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No questions available</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
          <Text style={styles.backBtnText}>← Back</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.roomName}>{roomName}</Text>
          <Text style={styles.levelInfo}>
            Level {levelNum} | Question {currentQuestionIndex + 1}/{questions.length}
          </Text>
        </View>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreText}>Score: {score}/{questions.length}</Text>
        </View>
      </View>

      {/* Question */}
      <ScrollView style={styles.content}>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                selectedAnswer === index && styles.optionSelected,
                selectedAnswer === index && index === currentQuestion.correctIndex && styles.optionCorrect,
                selectedAnswer === index && index !== currentQuestion.correctIndex && styles.optionWrong,
              ]}
              onPress={() => handleAnswerSelect(index)}
              disabled={selectedAnswer !== null}
            >
              <Text style={styles.optionLabel}>
                {String.fromCharCode(65 + index)}.
              </Text>
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Navigation Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.navButton} onPress={handleBack}>
          <Text style={styles.navButtonText}>← Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton, selectedAnswer === null && styles.navButtonDisabled]}
          onPress={handleNext}
          disabled={selectedAnswer === null}
        >
          <Text style={styles.navButtonText}>
            {currentQuestionIndex === questions.length - 1 ? 'Finish' : 'Next →'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#475569',
    gap: 10,
  },
  backBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#475569',
    borderRadius: 6,
  },
  backBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  roomName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  levelInfo: {
    color: '#cbd5e0',
    fontSize: 11,
  },
  scoreBox: {
    backgroundColor: '#1e293b',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  scoreText: {
    color: '#4ade80',
    fontSize: 12,
    fontWeight: '700',
  },
  loadingText: {
    color: '#cbd5e0',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 40,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  questionText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 24,
    lineHeight: 26,
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  optionButton: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 2,
    borderColor: '#334155',
    gap: 12,
  },
  optionSelected: {
    borderColor: '#3b82f6',
  },
  optionCorrect: {
    backgroundColor: '#10b981',
    borderColor: '#059669',
  },
  optionWrong: {
    backgroundColor: '#ef4444',
    borderColor: '#dc2626',
  },
  optionLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    minWidth: 20,
  },
  optionText: {
    color: '#cbd5e0',
    fontSize: 14,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#475569',
    gap: 12,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  navButtonDisabled: {
    backgroundColor: '#475569',
    opacity: 0.5,
  },
  navButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  backButton: {
    marginTop: 20,
    backgroundColor: '#3b82f6',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'center',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default EscapeQuizScreen;
