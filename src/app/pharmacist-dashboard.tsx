import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getPrescriptions } from '../constants/prescriptions';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
  gray: '#71817C',
};

export default function PharmacistDashboard() {
  const router = useRouter();
  const [prescriptions, setPrescriptions] = useState(getPrescriptions());

  // تحديث القائمة عند الرجوع من شاشة الصرف
  useFocusEffect(
    useCallback(() => {
      setPrescriptions(getPrescriptions());
    }, [])
  );

  const dispensedCount = prescriptions.filter((item) => item.dispensed).length;
  const waitingCount = prescriptions.length - dispensedCount;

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
        <Text style={styles.subtitle}>لوحة الصيدلي</Text>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, styles.mintStat]}>
            <Text style={styles.statNumber}>{prescriptions.length}</Text>
            <Text style={styles.statLabel}>الوصفات</Text>
          </View>

          <View style={[styles.statCard, styles.softStat]}>
            <Text style={styles.statNumber}>{waitingCount}</Text>
            <Text style={styles.statLabel}>بانتظار الصرف</Text>
          </View>

          <View style={[styles.statCard, styles.peachStat]}>
            <Text style={styles.statNumber}>{dispensedCount}</Text>
            <Text style={styles.statLabel}>تم صرفها</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.demoLabel}>بيانات تجريبية</Text>
          <Text style={styles.sectionTitle}>الوصفات الطبية</Text>
        </View>

        {prescriptions.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardInfo}>
              <Text style={styles.patientName}>{item.patient}</Text>
              <Text style={styles.medicineName}>{item.medicine}</Text>
            </View>

            <View
              style={[
                styles.statusBadge,
                item.dispensed && styles.statusBadgeDone,
              ]}
            >
              <Text style={styles.statusText}>
                {item.dispensed ? '✓ تم الصرف' : '⏳ بانتظار الصرف'}
              </Text>
            </View>

            {!item.dispensed && (
              <Pressable
                style={styles.dispenseButton}
                onPress={() =>
                  router.push({
                    pathname: '/dispense-medication',
                    params: { id: item.id },
                  })
                }
                accessibilityRole="button"
              >
                <Text style={styles.dispenseButtonText}>مراجعة وصرف الدواء</Text>
              </Pressable>
            )}
          </View>
        ))}

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            هذه لوحة تجريبية. لم يتم ربط الوصفات الفعلية بعد.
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
    marginBottom: 28,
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
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 18,
    marginBottom: 12,
    gap: 12,
  },
  cardInfo: {
    alignItems: 'flex-end',
  },
  patientName: {
    color: COLORS.teal,
    fontSize: 18,
    fontWeight: '700',
  },
  medicineName: {
    color: COLORS.gray,
    fontSize: 16,
    marginTop: 5,
  },
  statusBadge: {
    alignSelf: 'flex-end',
    backgroundColor: '#FFF0E5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  statusBadgeDone: {
    backgroundColor: '#E7F1EB',
  },
  statusText: {
    color: COLORS.text,
    fontSize: 15,
  },
  dispenseButton: {
    backgroundColor: COLORS.teal,
    borderRadius: 14,
    minHeight: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dispenseButtonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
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
