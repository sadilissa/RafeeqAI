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

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
};

const medicines = [
  { name: 'دواء تجريبي 1', time: '09:00 صباحًا', status: 'القادم' },
  { name: 'دواء تجريبي 2', time: '02:00 مساءً', status: 'لاحقًا' },
  { name: 'دواء تجريبي 3', time: '08:00 مساءً', status: 'لاحقًا' },
];

export default function PatientHomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.greetingContainer}>
            <Text style={styles.greeting}>صباح الخير 👋</Text>
            <Text style={styles.subtitle}>خلينا نتابع أدويتك اليوم</Text>
          </View>

          <View style={styles.profileIcon}>
            <Text style={styles.profileEmoji}>👤</Text>
          </View>
        </View>

        <View style={styles.nextCard}>
          <Text style={styles.nextLabel}>موعد الدواء القادم</Text>
          <Text style={styles.time}>09:00 صباحًا</Text>
          <Text style={styles.medicineName}>دواء تجريبي 1</Text>
          <Text style={styles.nextDescription}>
            تذكيرك القادم لإدارة أدويتك اليومية
          </Text>

          <Pressable
            style={styles.detailsButton}
            onPress={() => router.push('/my-medications')}
            accessibilityRole="button"
            accessibilityLabel="عرض قائمة الأدوية"
          >
            <Text style={styles.detailsText}>عرض أدويتي</Text>
          </Pressable>

          <SpeakButton
            text={`موعد الدواء القادم: ${medicines[0].name}، الساعة ${medicines[0].time}`}
          />
        </View>

        <Text style={styles.sectionTitle}>ماذا تريد أن تفعل؟</Text>

        <View style={styles.actions}>
          <Pressable
            style={[styles.actionCard, styles.mintCard]}
            onPress={() => router.push('/my-medications')}
            accessibilityRole="button"
          >
            <Text style={styles.actionIcon}>💊</Text>
            <Text style={styles.actionTitle}>أدويتي</Text>
            <Text style={styles.actionDescription}>عرض قائمة الأدوية</Text>
          </Pressable>

          <Pressable
            style={[styles.actionCard, { backgroundColor: '#DCE9E4' }]}
            onPress={() => router.push('/medication-reminders')}
            accessibilityRole="button"
          >
            <Text style={styles.actionIcon}>⏰</Text>
            <Text style={styles.actionTitle}>تذكيراتي</Text>
            <Text style={styles.actionDescription}>مواعيد أدويتي اليومية</Text>
          </Pressable>

          <Pressable
            style={[styles.actionCard, styles.peachCard]}
            onPress={() => router.push('/medication-scanner')}
            accessibilityRole="button"
          >
            <Text style={styles.actionIcon}>📷</Text>
            <Text style={styles.actionTitle}>فحص دواء</Text>
            <Text style={styles.actionDescription}>التعرف على الدواء</Text>
          </Pressable>
        </View>

        <View style={styles.scheduleHeader}>
          <Text style={styles.sectionTitle}>جدول اليوم</Text>
          <Text style={styles.scheduleCount}>3 مواعيد</Text>
        </View>

        {medicines.map((medicine, index) => (
          <View key={index} style={styles.medicineCard}>
            <View style={styles.medicineInfo}>
              <Text style={styles.medicineCardName}>{medicine.name}</Text>
              <Text style={styles.medicineTime}>{medicine.time}</Text>
            </View>

            <View
              style={[
                styles.status,
                index === 0 && styles.activeStatus,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  index === 0 && styles.activeStatusText,
                ]}
              >
                {medicine.status}
              </Text>
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>رفيق معك خطوة بخطوة 💚</Text>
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
  container: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: 22,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  greetingContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  greeting: {
    fontSize: 27,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.text,
    marginTop: 7,
    textAlign: 'right',
  },
  profileIcon: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: COLORS.mint,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 14,
  },
  profileEmoji: {
    fontSize: 27,
  },
  nextCard: {
    backgroundColor: COLORS.teal,
    borderRadius: 23,
    padding: 23,
    marginBottom: 30,
  },
  nextLabel: {
    color: COLORS.mint,
    fontSize: 17,
    textAlign: 'right',
  },
  time: {
    color: COLORS.cream,
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'right',
    marginTop: 13,
  },
  medicineName: {
    color: COLORS.cream,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'right',
    marginTop: 8,
  },
  nextDescription: {
    color: COLORS.mint,
    fontSize: 15,
    textAlign: 'right',
    marginTop: 9,
  },
  detailsButton: {
    backgroundColor: COLORS.cream,
    borderRadius: 13,
    padding: 16,
    marginTop: 20,
    minHeight: 54,
    justifyContent: 'center',
  },
  detailsText: {
    color: COLORS.teal,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
  },
  actionCard: {
    flex: 1,
    minHeight: 155,
    borderRadius: 19,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mintCard: {
    backgroundColor: COLORS.mint,
  },
  peachCard: {
    backgroundColor: COLORS.peach,
  },
  actionIcon: {
    fontSize: 34,
    marginBottom: 9,
  },
  actionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'center',
    width: '100%',
  },
  actionDescription: {
    fontSize: 14,
    color: COLORS.text,
    marginTop: 6,
    textAlign: 'center',
    width: '100%',
  },
  scheduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scheduleCount: {
    color: COLORS.teal,
    fontSize: 15,
    marginBottom: 16,
  },
  medicineCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  medicineInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  medicineCardName: {
    color: COLORS.teal,
    fontSize: 18,
    fontWeight: '700',
  },
  medicineTime: {
    color: COLORS.text,
    fontSize: 15,
    marginTop: 5,
  },
  status: {
    backgroundColor: '#F1F0E9',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 10,
    marginLeft: 10,
  },
  statusText: {
    color: COLORS.text,
    fontSize: 14,
  },
  activeStatus: {
    backgroundColor: COLORS.mint,
  },
  activeStatusText: {
    color: COLORS.teal,
    fontWeight: '700',
  },
  footer: {
    marginTop: 22,
    alignItems: 'center',
  },
  footerText: {
    color: COLORS.teal,
    fontSize: 15,
  },
});
