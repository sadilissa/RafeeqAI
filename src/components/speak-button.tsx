
import { useFocusEffect } from 'expo-router';
import * as Speech from 'expo-speech';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

function prepareSpeechText(text: string) {
  return text
    .replace(/09:00\s*صباحًا/g, 'التاسعة صباحًا')
    .replace(/02:00\s*ظهرًا/g, 'الثانية ظهرًا')
    .replace(/02:00\s*مساءً/g, 'الثانية مساءً')
    .replace(/08:00\s*مساءً/g, 'الثامنة مساءً');
}

export default function SpeakButton({ text }: { text: string }) {
  const [speaking, setSpeaking] = useState(false);

  useFocusEffect(
    useCallback(() => {
      return () => {
        Speech.stop();
        setSpeaking(false);
      };
    }, [])
  );

  const toggleSpeech = () => {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }

    Speech.stop();
    setSpeaking(true);

    Speech.speak(prepareSpeechText(text), {
      language: 'ar-SA',
      rate: 0.85,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
      ]}
      onPress={toggleSpeech}
      accessibilityRole="button"
    >
      <Text style={styles.text}>
        {speaking ? '⏹ إيقاف الصوت' : '🔊 استمع للتذكير'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    alignSelf: 'stretch',
    backgroundColor: '#F2B78F',
    borderRadius: 16,
    minHeight: 68,
    paddingHorizontal: 18,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
  },

  text: {
    color: '#155B52',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },

  pressed: {
    opacity: 0.8,
  },
});
