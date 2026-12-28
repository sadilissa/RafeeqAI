import { useFocusEffect } from 'expo-router';
import * as Speech from 'expo-speech';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function SpeakButton({ text }: { text: string }) {
  const [speaking, setSpeaking] = useState(false);

  // إيقاف الصوت عند مغادرة الشاشة
  useFocusEffect(
    useCallback(() => {
      return () => {
        Speech.stop();
        setSpeaking(false);
      };
    }, [])
  );

  const toggleSpeech = () => {
    Speech.stop();

    if (speaking) {
      setSpeaking(false);
      return;
    }

    setSpeaking(true);
    Speech.speak(text, {
      language: 'ar-SA',
      rate: 0.85,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <Pressable
      style={styles.button}
      onPress={toggleSpeech}
      accessibilityRole="button"
    >
      <Text style={styles.text}>
        {speaking ? '⏹ إيقاف الصوت' : '🔊 استمع'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#F2B78F',
    borderRadius: 13,
    minHeight: 56,
    justifyContent: 'center',
    marginTop: 12,
  },
  text: {
    color: '#155B52',
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'center',
  },
});