import { useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
  gray: '#71817C',
};

const patients = [
  { id: '1', name: 'مريض تجريبي 1', note: 'وصفة مسجلة' },
  { id: '2', name: 'مريض تجريبي 2', note: 'وصفة مسجلة' },
  { id: '3', name: 'مريض تجريبي 3', note: 'لا توجد وصفة بعد' },
];

export default function DoctorDashboard() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>→ العودة</Text>
        </Pressable>

        <Text style={styles.greeting}>أهلًا دكتور 👋</Text>
        <Text style={styles.subtitle}>لوحة الطبيب</Text>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, styles.mintStat]}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>المرضى</Text>
          </View>

          <View style={[styles.statCard, styles.softStat]}>
            <Text style={styles.statNumber}>2</Text>
            <Text style={styles.statLabel}>لديهم وصفة</Text>
          </View>

          <View style={[styles.statCard, styles.peachStat]}>
            <Text style={styles.statNumber}>1</Text>
            <Text style={styles.statLabel}>بدون وصفة</Text>
          </View>
        </View>

        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push('/add-prescription')}
          accessibilityRole="button"
        >
          <Text style={styles.primaryButtonText}>＋ إضافة وصفة طبية</Text>
        </Pressable>

        <View style={styles.sectionHeader}>
          <Text style={styles.demoLabel}>بيانات تجريبية</Text>
          <Text style={styles.sectionTitle}>المرضى</Text>
        </View>

        {patients.map((patient) => (
          <View key={patient.id} style={styles.patientCard}>
            <Text style={styles.patientIcon}>👤</Text>
            <View style={styles.patientInfo}>
              <Text style={styles.patientName}>{patient.name}</Text>
              <Text style={styles.patientNote}>{patient.note}</Text>
            </View>
          </View>
        ))}

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            هذه لوحة تجريبية. لم يتم ربط بيانات المرضى أو الوصفات الفعلية بعد.
          </Text>
        </View>

        <Pressable
          style={styles.homeButton}
          onPress={() => router.dismissTo('/role-selection')}
          accessibilityRole="button"
        >
          <Text style={styles.homeButtonText}>العودة لاختيار الدور</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: 22,
    paddingBottom: 35,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.mint,
    paddingHorizontal: 15,
    borderRadius: 12,
    minHeight: 48,
    justifyContent: 'center',
  },
  backText: {
    color: COLORS.teal,
    fontSize: 17,
    fontWeight: '600',
  },
  greeting: {
    color: COLORS.teal,
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'right',
    marginTop: 15,
  },
  subtitle: {
    color: COLORS.gray,
    fontSize: 17,
    textAlign: 'right',
    marginTop: 7,
    marginBottom: 22,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  statCard: {
    flex: 1,
    borderRadius: 19,
    paddingVertical: 17,
    alignItems: 'center',
  },
  mintStat: {
    backgroundColor: COLORS.mint,
  },
  softStat: {
    backgroundColor: '#DCE9E4',
  },
  peachStat: {
    backgroundColor: COLORS.peach,
  },
  statNumber: {
    color: COLORS.teal,
    fontSize: 27,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.text,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 5,
  },
  primaryButton: {
    backgroundColor: COLORS.teal,
    borderRadius: 17,
    minHeight: 65,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    color: COLORS.teal,
    fontSize: 21,
    fontWeight: '800',
  },
  demoLabel: {
    color: COLORS.gray,
    fontSize: 12,
  },
  patientCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 14,
  },
  patientIcon: {
    fontSize: 29,
  },
  patientInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  patientName: {
    color: COLORS.teal,
    fontSize: 18,
    fontWeight: '700',
  },
  patientNote: {
    color: COLORS.gray,
    fontSize: 15,
    marginTop: 5,
  },
  notice: {
    backgroundColor: '#E7F1EB',
    padding: 16,
    borderRadius: 15,
    marginTop: 12,
  },
  noticeText: {
    color: COLORS.text,
    fontSize: 14,
    textAlign: 'right',
    lineHeight: 23,
  },
  homeButton: {
    backgroundColor: COLORS.teal,
    borderRadius: 15,
    padding: 17,
    alignItems: 'center',
    marginTop: 22,
  },
  homeButtonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
  },
});
