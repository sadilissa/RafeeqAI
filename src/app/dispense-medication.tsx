import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getPrescriptions, markDispensed } from '../constants/prescriptions';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
  gray: '#71817C',
};

const checks = [
  'تحققت من هوية المريض',
  'طابقت اسم الدواء مع الوصفة',
  'طابقت الجرعة مع الوصفة الأصلية',
];

export default function DispenseMedication() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [checked, setChecked] = useState<string[]>([]);

  const prescription = getPrescriptions().find((item) => item.id === id);

  const toggleCheck = (check: string) => {
    setChecked((current) =>
      current.includes(check)
        ? current.filter((item) => item !== check)
        : [...current, check]
    );
  };

  const confirmDispense = () => {
    if (!prescription) return;

    if (checked.length < checks.length) {
      Alert.alert('المراجعة غير مكتملة', 'يرجى تأكيد جميع نقاط المراجعة أولًا.');
      return;
    }

    markDispensed(prescription.id);
    Alert.alert(
      'تم التسجيل (تجريبي)',
      'سُجّل الصرف داخل التطبيق فقط، ولم يُرسل إلى الخادم.',
      [{ text: 'حسنًا', onPress: () => router.back() }]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable
        onPress={() => router.back()}
        style={styles.backButton}
        accessibilityRole="button"
      >
        <Text style={styles.backText}>→ العودة</Text>
      </Pressable>

      <Text style={styles.title}>صرف الدواء</Text>
      <Text style={styles.subtitle}>بيانات تجريبية</Text>

      {!prescription ? (
        <Text style={styles.empty}>لم يتم العثور على الوصفة.</Text>
      ) : (
        <>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>المريض</Text>
            <Text style={styles.cardValue}>{prescription.patient}</Text>
            <Text style={styles.cardLabel}>الدواء</Text>
            <Text style={styles.cardValue}>{prescription.medicine}</Text>
          </View>

          <Text style={styles.sectionTitle}>المراجعة قبل الصرف</Text>

          {checks.map((check) => {
            const selected = checked.includes(check);

            return (
              <Pressable
                key={check}
                onPress={() => toggleCheck(check)}
                style={[styles.check, selected && styles.checkSelected]}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected }}
              >
                <Text style={styles.checkIcon}>{selected ? '☑' : '☐'}</Text>
                <Text style={styles.checkText}>{check}</Text>
              </Pressable>
            );
          })}

          <Pressable
            style={styles.confirmButton}
            onPress={confirmDispense}
            accessibilityRole="button"
          >
            <Text style={styles.confirmButtonText}>تأكيد صرف الدواء</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  content: {
    padding: 22,
    paddingTop: 45,
    paddingBottom: 45,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
  },
  backText: {
    color: COLORS.teal,
    fontSize: 17,
    fontWeight: '600',
  },
  title: {
    color: COLORS.teal,
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'right',
    marginTop: 15,
  },
  subtitle: {
    color: COLORS.gray,
    fontSize: 16,
    textAlign: 'right',
    marginTop: 7,
    marginBottom: 22,
  },
  empty: {
    color: COLORS.text,
    fontSize: 18,
    textAlign: 'center',
    marginTop: 30,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 20,
    marginBottom: 28,
    alignItems: 'flex-end',
  },
  cardLabel: {
    color: COLORS.gray,
    fontSize: 15,
  },
  cardValue: {
    color: COLORS.teal,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 4,
    marginBottom: 14,
  },
  sectionTitle: {
    color: COLORS.teal,
    fontSize: 21,
    fontWeight: '800',
    textAlign: 'right',
    marginBottom: 15,
  },
  check: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    minHeight: 64,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
  },
  checkSelected: {
    borderColor: COLORS.teal,
    backgroundColor: '#E8F2EB',
  },
  checkIcon: {
    color: COLORS.teal,
    fontSize: 26,
  },
  checkText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 18,
    textAlign: 'right',
  },
  confirmButton: {
    backgroundColor: COLORS.teal,
    borderRadius: 17,
    minHeight: 65,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  confirmButtonText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '700',
  },
});
