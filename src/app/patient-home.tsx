
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import SpeakButton from '../components/speak-button';
import { useCareState } from '../services/caregiver-alerts';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
  gray: '#71817C',
  soft: '#DCE9E4',
};

export default function PatientHomeScreen() {
  const router = useRouter();

  const { reminders, takenIds } = useCareState();

  const nextReminder = reminders.find(
    (item) => !takenIds.includes(item.id)
  );

  const noMedicines = reminders.length === 0;
  const allTaken = !noMedicines && !nextReminder;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.greetingContainer}>
            <Text style={styles.greeting}>
              أهلًا أم أحمد 👋
            </Text>
            <Text style={styles.subtitle}>
              خلينا نتابع أدويتك بسهولة
            </Text>
          </View>

          <View style={styles.profileIcon}>
            <Text style={styles.profileEmoji}>👵</Text>
          </View>
        </View>

        {/* Next Medication */}
        <View style={styles.nextCard}>
          {nextReminder ? (
            <>
              <Text style={styles.nextLabel}>
                الجرعة القادمة
              </Text>

              <Text style={styles.time}>
                {nextReminder.time}
              </Text>

              <Text style={styles.medicineName}>
                {nextReminder.name}
              </Text>

              {!!nextReminder.dose && (
                <Text style={styles.nextDescription}>
                  الجرعة: {nextReminder.dose}
                </Text>
              )}
            </>
          ) : (
            <>
              <Text style={styles.nextLabel}>
                {noMedicines ? 'أدويتك اليومية' : 'أحسنتِ 💚'}
              </Text>

              <Text style={styles.medicineName}>
                {noMedicines
                  ? 'لا توجد أدوية مسجلة'
                  : 'سجّلتِ جميع جرعات اليوم'}
              </Text>
            </>
          )}

          <View style={styles.speakContainer}>
            <SpeakButton
              text={
                nextReminder
                  ? `موعد الدواء القادم: ${nextReminder.name}، الساعة ${nextReminder.time}`
                  : noMedicines
                    ? 'لا توجد أدوية مسجلة'
                    : 'سجّلتِ جميع جرعات اليوم'
              }
            />
          </View>
        </View>

        {/* Main AI Scanner Action */}
        <Text style={styles.sectionTitle}>
          ماذا تريدين أن تفعلي؟
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.scannerCard,
            pressed && styles.pressed,
          ]}
          onPress={() => router.push('/medication-scanner')}
          accessibilityRole="button"
        >
          <View style={styles.scannerIcon}>
            <Text style={styles.scannerEmoji}>📷</Text>
          </View>

          <View style={styles.scannerInfo}>
            <Text style={styles.scannerTitle}>
              افحصي الدواء
            </Text>

            <Text style={styles.scannerDescription}>
              صوّري علبة الدواء للتأكد منها
            </Text>
          </View>

          <Text style={styles.arrow}>←</Text>
        </Pressable>

        {/* Two Simple Services */}
        <View style={styles.servicesRow}>
          <Pressable
            style={({ pressed }) => [
              styles.serviceCard,
              styles.mintCard,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push('/my-medications')}
            accessibilityRole="button"
          >
            <Text style={styles.serviceIcon}>💊</Text>

            <Text style={styles.serviceTitle}>
              أدويتي
            </Text>

            <Text style={styles.serviceDescription}>
              قائمة الأدوية
            </Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.serviceCard,
              styles.softCard,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push('/medication-reminders')}
            accessibilityRole="button"
          >
            <Text style={styles.serviceIcon}>⏰</Text>

            <Text style={styles.serviceTitle}>
              مواعيد أدويتي
            </Text>

            <Text style={styles.serviceDescription}>
              التذكيرات اليومية
            </Text>
          </Pressable>
        </View>

        {/* Change Role */}
        <Pressable
          style={styles.changeRoleButton}
          onPress={() => router.dismissTo('/role-selection')}
          accessibilityRole="button"
        >
          <Text style={styles.changeRoleText}>
            العودة لاختيار الدور

          </Text>
        </Pressable>



      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },

  container: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  greetingContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },

  greeting: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
  },

  subtitle: {
    fontSize: 15,
    color: COLORS.text,
    marginTop: 6,
    textAlign: 'right',
  },

  profileIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.mint,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 13,
  },

  profileEmoji: {
    fontSize: 29,
  },

  nextCard: {
    backgroundColor: COLORS.teal,
    borderRadius: 22,
    padding: 21,
    marginBottom: 25,
  },

  nextLabel: {
    color: COLORS.mint,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'right',
  },

  time: {
    color: COLORS.cream,
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'right',
    marginTop: 10,
  },

  medicineName: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'right',
    marginTop: 7,
  },

  nextDescription: {
    color: COLORS.mint,
    fontSize: 15,
    textAlign: 'right',
    marginTop: 8,
  },

  speakContainer: {
    marginTop: 15,
    alignItems: 'flex-end',
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
    marginBottom: 14,
  },

  scannerCard: {
    backgroundColor: COLORS.peach,
    borderRadius: 19,
    padding: 17,
    minHeight: 100,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 13,
    marginBottom: 16,
  },

  scannerIcon: {
    width: 57,
    height: 57,
    borderRadius: 16,
    backgroundColor: '#F9D4B8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  scannerEmoji: {
    fontSize: 30,
  },

  scannerInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },

  scannerTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
  },

  scannerDescription: {
    fontSize: 13,
    color: COLORS.text,
    marginTop: 5,
    textAlign: 'right',
  },

  arrow: {
    fontSize: 23,
    color: COLORS.teal,
  },

  servicesRow: {
    flexDirection: 'row',
    gap: 12,
  },

  serviceCard: {
    flex: 1,
    minHeight: 125,
    borderRadius: 18,
    padding: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  mintCard: {
    backgroundColor: COLORS.mint,
  },

  softCard: {
    backgroundColor: COLORS.soft,
  },

  serviceIcon: {
    fontSize: 29,
    marginBottom: 7,
  },

  serviceTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'center',
  },

  serviceDescription: {
    fontSize: 12,
    color: COLORS.text,
    marginTop: 5,
    textAlign: 'center',
  },

  pressed: {
    opacity: 0.8,
  },

  changeRoleButton: {
    backgroundColor: COLORS.teal,
    borderRadius: 15,
    minHeight: 58,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 19,
  },

  changeRoleText: {
    color: COLORS.cream,
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },

  footerText: {
    color: COLORS.teal,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 5,
  },
});
