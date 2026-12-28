import { useRouter } from 'expo-router';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { REMINDERS, useCareState } from '../services/caregiver-alerts';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
  gray: '#71817C',
};

export default function CaregiverDashboard() {
  const router = useRouter();
  const { takenIds, alerts } = useCareState();

  const now = new Date();
  const minutesNow = now.getHours() * 60 + now.getMinutes();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>→ العودة</Text>
        </Pressable>

        <Text style={styles.greeting}>أهلًا بك 👋</Text>
        <Text style={styles.subtitle}>لوحة متابعة المريض</Text>

        <View style={styles.patientCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <Text style={styles.patientName}>المريض التجريبي</Text>
          <Text style={styles.patientDescription}>
            ملخص متابعة الأدوية اليومية
          </Text>
        </View>

        <Text style={styles.sectionTitle}>التنبيهات 🔔</Text>

        {alerts.length === 0 ? (
          <View style={styles.activityCard}>
            <Text style={styles.alertDetail}>لا توجد تنبيهات حتى الآن</Text>
          </View>
        ) : (
          alerts.map((alert) => (
            <View
              key={alert.key}
              style={[
                styles.activityCard,
                alert.type === 'taken' ? styles.takenAlert : styles.dueAlert,
              ]}
            >
              <Text style={styles.alertTitle}>{alert.title}</Text>
              <Text style={styles.alertDetail}>{alert.detail}</Text>
            </View>
          ))
        )}

        <Text style={[styles.sectionTitle, styles.spaced]}>ملخص اليوم</Text>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, styles.mintStat]}>
            <Text style={styles.statNumber}>{REMINDERS.length}</Text>
            <Text style={styles.statLabel}>مواعيد اليوم</Text>
          </View>

          <View style={[styles.statCard, styles.softStat]}>
            <Text style={styles.statNumber}>{takenIds.length}</Text>
            <Text style={styles.statLabel}>تم تسجيلها</Text>
          </View>

          <View style={[styles.statCard, styles.peachStat]}>
            <Text style={styles.statNumber}>
              {REMINDERS.length - takenIds.length}
            </Text>
            <Text style={styles.statLabel}>متبقية</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>جدول الأدوية</Text>
          <Text style={styles.demoLabel}>بيانات تجريبية</Text>
        </View>

        {REMINDERS.map((item) => {
          const taken = takenIds.includes(item.id);
          const due = minutesNow >= item.hour * 60 + item.minute;

          return (
            <View key={item.id} style={styles.activityCard}>
              <View style={styles.activityInfo}>
                <Text style={styles.activityName}>{item.name}</Text>
                <Text style={styles.activityTime}>{item.time}</Text>
              </View>
              <View style={[styles.statusBadge, taken && styles.takenBadge]}>
                <Text style={styles.statusText}>
                  {taken ? '✓ أكّد المريض' : due ? 'بانتظار التأكيد' : 'موعد لاحق'}
                </Text>
              </View>
            </View>
          );
        })}

        <Text style={styles.sectionTitle}>الخدمات</Text>

        <Pressable
          style={styles.serviceCard}
          onPress={() =>
            router.push({
              pathname: '/my-medications',
              params: { from: 'caregiver' },
            })
          }
        >
          <Text style={styles.serviceIcon}>💊</Text>
          <View style={styles.serviceInfo}>
            <Text style={styles.serviceTitle}>قائمة الأدوية</Text>
            <Text style={styles.serviceDescription}>عرض الأدوية المسجلة</Text>
          </View>
          <Text style={styles.arrow}>←</Text>
        </Pressable>

        <Pressable
          style={styles.serviceCard}
          onPress={() =>
            router.push({
              pathname: '/medication-reminders',
              params: { from: 'caregiver' },
            })
          }
        >
          <Text style={styles.serviceIcon}>⏰</Text>
          <View style={styles.serviceInfo}>
            <Text style={styles.serviceTitle}>التذكيرات اليومية</Text>
            <Text style={styles.serviceDescription}>متابعة مواعيد الأدوية</Text>
          </View>
          <Text style={styles.arrow}>←</Text>
        </Pressable>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            هذه لوحة تجريبية. التنبيهات محاكاة على هذا الجهاز فقط، ولا تصل إلى
            هاتف آخر.
          </Text>
        </View>

        <Pressable
          style={styles.homeButton}
          onPress={() => router.dismissTo('/role-selection')}
        >
          <Text style={styles.homeButtonText}>العودة لاختيار الدور</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.cream },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 22, paddingBottom: 35 },
  backButton: { alignSelf: 'flex-start', backgroundColor: COLORS.mint, paddingHorizontal: 15, borderRadius: 12, minHeight: 48, justifyContent: 'center' },
  backText: { color: COLORS.teal, fontSize: 17, fontWeight: '600' },
  greeting: { color: COLORS.teal, fontSize: 30, fontWeight: '800', textAlign: 'right', marginTop: 15 },
  subtitle: { color: COLORS.gray, fontSize: 17, textAlign: 'right', marginTop: 7, marginBottom: 22 },
  patientCard: { backgroundColor: COLORS.teal, borderRadius: 22, padding: 22, alignItems: 'center', marginBottom: 28 },
  avatar: { width: 65, height: 65, borderRadius: 33, backgroundColor: COLORS.mint, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 32 },
  patientName: { color: COLORS.white, fontSize: 22, fontWeight: '800' },
  patientDescription: { color: COLORS.mint, fontSize: 15, marginTop: 7 },
  sectionTitle: { color: COLORS.teal, fontSize: 21, fontWeight: '800', textAlign: 'right', marginBottom: 15 },
  spaced: { marginTop: 16 },
  dueAlert: { backgroundColor: '#FFF0E5' },
  takenAlert: { backgroundColor: '#E7F1EB' },
  alertTitle: { color: COLORS.teal, fontSize: 18, fontWeight: '700', textAlign: 'right' },
  alertDetail: { color: COLORS.text, fontSize: 15, textAlign: 'right' },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 28 },
  statCard: { flex: 1, borderRadius: 19, paddingVertical: 17, alignItems: 'center' },
  mintStat: { backgroundColor: COLORS.mint },
  softStat: { backgroundColor: '#DCE9E4' },
  peachStat: { backgroundColor: COLORS.peach },
  statNumber: { color: COLORS.teal, fontSize: 27, fontWeight: '800' },
  statLabel: { color: COLORS.text, fontSize: 13, textAlign: 'center', marginTop: 5 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  demoLabel: { color: COLORS.gray, fontSize: 12, marginBottom: 15 },
  activityCard: { backgroundColor: COLORS.white, borderRadius: 16, padding: 17, marginBottom: 12, gap: 12 },
  activityInfo: { alignItems: 'flex-end' },
  activityName: { color: COLORS.teal, fontSize: 18, fontWeight: '700' },
  activityTime: { color: COLORS.gray, fontSize: 15, marginTop: 5 },
  statusBadge: { alignSelf: 'flex-end', backgroundColor: '#FFF0E5', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  takenBadge: { backgroundColor: COLORS.mint },
  statusText: { color: COLORS.text, fontSize: 14 },
  serviceCard: { backgroundColor: COLORS.white, borderRadius: 17, padding: 18, marginBottom: 12, flexDirection: 'row-reverse', alignItems: 'center', gap: 14 },
  serviceIcon: { fontSize: 29 },
  serviceInfo: { flex: 1, alignItems: 'flex-end' },
  serviceTitle: { color: COLORS.teal, fontSize: 18, fontWeight: '700' },
  serviceDescription: { color: COLORS.gray, fontSize: 14, marginTop: 5 },
  arrow: { color: COLORS.teal, fontSize: 22 },
  notice: { backgroundColor: '#E7F1EB', padding: 16, borderRadius: 15, marginTop: 12 },
  noticeText: { color: COLORS.text, fontSize: 14, textAlign: 'right', lineHeight: 23 },
  homeButton: { backgroundColor: COLORS.teal, borderRadius: 15, padding: 17, alignItems: 'center', marginTop: 22 },
  homeButtonText: { color: COLORS.white, fontSize: 17, fontWeight: '700' },
});
