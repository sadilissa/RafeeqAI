import { useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import RafiqLogo from '@/components/rafiq-logo';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  text: '#284B45',
};

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>

          <View style={styles.topLabel}>
            <View style={styles.statusDot} />
            <Text style={styles.topLabelText}>
              رفيقك الصحي الذكي
            </Text>
          </View>

          <View style={styles.hero}>
            <View style={styles.logoContainer}>
              <RafiqLogo size={180} />
            </View>

            <Text style={styles.appName}>رفيق</Text>

            <Text style={styles.englishName}>
              RAFEEQ AI
            </Text>

            <Text style={styles.headline}>
              صحتك تستحق{'\n'}اهتمامًا أسهل
            </Text>

            <Text style={styles.description}>
              رفيقك الذكي لإدارة أدويتك اليومية،
              وتذكيرك بمواعيدها، ومساعدتك على
              استخدامها بثقة واستقلالية.
            </Text>
          </View>

          <View style={styles.bottomSection}>
            <Pressable
              style={({ pressed }) => [
                styles.startButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => router.push('/role-selection')}
              accessibilityRole="button"
            >
              <Text style={styles.startButtonText}>
                ابدأ الآن
              </Text>
              <Text style={styles.arrow}>←</Text>
            </Pressable>

            <Text style={styles.footer}>
              معك خطوة بخطوة، كل يوم
            </Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
  },

  container: {
    width: '100%',
    maxWidth: 520,
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 24,
    justifyContent: 'space-between',
  },

  topLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#E5F1E9',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 30,
    gap: 9,
  },

  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.teal,
  },

  topLabelText: {
    color: COLORS.teal,
    fontSize: 15,
    fontWeight: '600',
    writingDirection: 'rtl',
  },

  hero: {
    alignItems: 'center',
    paddingVertical: 28,
  },

  logoContainer: {
    marginBottom: 10,
  },

  appName: {
    color: COLORS.teal,
    fontSize: 43,
    fontWeight: '800',
    writingDirection: 'rtl',
  },

  englishName: {
    color: COLORS.teal,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 4,
    marginTop: 2,
  },

  headline: {
    color: COLORS.teal,
    fontSize: 31,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 45,
    marginTop: 30,
    writingDirection: 'rtl',
  },

  description: {
    color: COLORS.text,
    fontSize: 18,
    lineHeight: 32,
    textAlign: 'center',
    marginTop: 17,
    writingDirection: 'rtl',
  },

  bottomSection: {
    gap: 17,
    paddingBottom: 15,
  },

  startButton: {
    backgroundColor: COLORS.teal,
    minHeight: 68,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15,
    paddingHorizontal: 24,
  },

  startButtonText: {
    color: COLORS.cream,
    fontSize: 22,
    fontWeight: '700',
  },

  arrow: {
    color: COLORS.mint,
    fontSize: 25,
  },

  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  footer: {
    color: COLORS.teal,
    fontSize: 14,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
});
