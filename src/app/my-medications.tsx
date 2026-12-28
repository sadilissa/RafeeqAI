import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
  muted: '#71847F',
};

const medicines = [
  {
    id: '1',
    name: 'دواء تجريبي 1',
    time: '09:00 صباحًا',
    label: 'الموعد القادم',
    color: COLORS.mint,
    icon: '💊',
  },
  {
    id: '2',
    name: 'دواء تجريبي 2',
    time: '02:00 مساءً',
    label: 'موعد لاحق',
    color: COLORS.peach,
    icon: '💊',
  },
  {
    id: '3',
    name: 'دواء تجريبي 3',
    time: '08:00 مساءً',
    label: 'موعد لاحق',
    color: '#E8E8DC',
    icon: '💊',
  },
];

export default function MyMedicationsScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams<{ from?: string }>();

  const isCaregiver = from === 'caregiver';

  const goToHome = () => {
    if (isCaregiver) {
      router.dismissTo('/caregiver-dashboard');
    } else {
      router.dismissTo('/patient-home');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="رجوع"
          >
            <Text style={styles.backText}>رجوع ←</Text>
          </Pressable>

          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>أدويتي 💊</Text>
            <Text style={styles.subtitle}>
              هذه قائمة الأدوية المسجلة لديك
            </Text>
          </View>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>3</Text>
          <Text style={styles.summaryTitle}>أدوية مسجلة</Text>
          <Text style={styles.summaryDescription}>
            هذه بيانات تجريبية للعرض فقط
          </Text>
        </View>

        <Text style={styles.sectionTitle}>قائمة الأدوية</Text>

        {medicines.map((medicine) => (
          <View key={medicine.id} style={styles.medicineCard}>
            <View style={styles.cardTop}>
              <View style={styles.medicineInfo}>
                <Text style={styles.medicineName}>
                  {medicine.name}
                </Text>
                <Text style={styles.medicineTime}>
                  {medicine.time}
                </Text>
              </View>

              <View
                style={[
                  styles.medicineIcon,
                  { backgroundColor: medicine.color },
                ]}
              >
                <Text style={styles.iconText}>
                  {medicine.icon}
                </Text>
              </View>
            </View>

            <View style={styles.cardDivider} />

            <View style={styles.cardBottom}>
              <Text style={styles.medicineLabel}>
                {medicine.label}
              </Text>
              <Text style={styles.clockIcon}>🕒</Text>
            </View>
          </View>
        ))}

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>ملاحظة مهمة</Text>
          <Text style={styles.noticeText}>
            تأكد دائمًا من أن أسماء الأدوية ومواعيدها مطابقة للوصفة
            الطبية المعتمدة.
          </Text>
        </View>

        <Pressable
          style={styles.homeButton}
          onPress={goToHome}
          accessibilityRole="button"
        >
          <Text style={styles.homeButtonText}>
            {isCaregiver
              ? 'العودة إلى لوحة المرافق'
              : 'العودة إلى الصفحة الرئيسية'}
          </Text>
        </Pressable>

        <Text style={styles.footer}>
          رفيق معك خطوة بخطوة 💚
        </Text>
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 25,
  },
  headerTextContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  backButton: {
    backgroundColor: COLORS.mint,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    minHeight: 46,
    justifyContent: 'center',
  },
  backText: {
    color: COLORS.teal,
    fontSize: 15,
    fontWeight: '700',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.text,
    marginTop: 7,
    textAlign: 'right',
  },
  summaryCard: {
    backgroundColor: COLORS.teal,
    borderRadius: 22,
    padding: 23,
    alignItems: 'center',
    marginBottom: 30,
  },
  summaryNumber: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.cream,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.cream,
    marginTop: 3,
  },
  summaryDescription: {
    fontSize: 14,
    color: COLORS.mint,
    marginTop: 9,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
    marginBottom: 15,
  },
  medicineCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 19,
    marginBottom: 14,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  medicineInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  medicineName: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
  },
  medicineTime: {
    fontSize: 16,
    color: COLORS.text,
    marginTop: 7,
  },
  medicineIcon: {
    width: 55,
    height: 55,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 14,
  },
  iconText: {
    fontSize: 27,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#E9EDE8',
    marginVertical: 15,
  },
  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },
  medicineLabel: {
    fontSize: 15,
    color: COLORS.muted,
  },
  clockIcon: {
    fontSize: 17,
  },
  notice: {
    backgroundColor: '#FFF1E6',
    borderRadius: 16,
    padding: 18,
    marginTop: 12,
  },
  noticeTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
    marginBottom: 8,
  },
  noticeText: {
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.text,
    textAlign: 'right',
  },
  homeButton: {
    backgroundColor: COLORS.teal,
    borderRadius: 15,
    padding: 17,
    minHeight: 58,
    justifyContent: 'center',
    marginTop: 23,
  },
  homeButtonText: {
    color: COLORS.cream,
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  footer: {
    textAlign: 'center',
    color: COLORS.teal,
    fontSize: 15,
    marginTop: 23,
  },
});
