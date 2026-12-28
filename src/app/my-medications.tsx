
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import * as Notifications from 'expo-notifications';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';

import {
  useCareState,
  deleteMedication,
  type Medication,
  type Reminder,
} from '../services/caregiver-alerts';

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
  muted: '#71847F',
};

const patientContent = (item: Reminder) => ({
  title: 'رفيق: حان موعد دوائك ⏰',
  body: `حان الآن موعد ${item.name}`,
  sound: true,
  data: {
    daily: true,
    medicineId: item.medicineId,
    reminderId: item.id,
  },
});

const caregiverContent = (item: Reminder) => ({
  title: 'رفيق: تنبيه للمرافق 👥',
  body: `حان موعد دواء المريضة: ${item.name}`,
  sound: true,
  data: {
    daily: true,
    audience: 'caregiver',
    type: 'due',
    medicineId: item.medicineId,
    reminderId: item.id,
    medicineName: item.name,
    time: item.time,
  },
});

async function rescheduleRemainingReminders(
  reminders: Reminder[]
) {
  for (const item of reminders) {
    for (const content of [
      patientContent(item),
      caregiverContent(item),
    ]) {
      await Notifications.scheduleNotificationAsync({
        content,
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: item.hour,
          minute: item.minute,
        },
      });
    }
  }
}

export default function MyMedicationsScreen() {
  const router = useRouter();

  const { from } = useLocalSearchParams<{ from?: string }>();

  const { medications } = useCareState();

  const isCaregiver = from === 'caregiver';

  const performDelete = async (medicine: Medication) => {
    let dailyWasEnabled = false;
    let notificationError = false;

    // Check whether daily notifications were enabled.
    try {
      const scheduled =
        await Notifications.getAllScheduledNotificationsAsync();

      dailyWasEnabled = scheduled.some(
        (item) => item.content.data?.daily === true
      );

      if (dailyWasEnabled) {
        await Notifications.cancelAllScheduledNotificationsAsync();
      }
    } catch {
      notificationError = true;
    }

    // Remove the medicine from the shared application state.
    const remainingReminders = deleteMedication(medicine.id);

    if (remainingReminders === null) {
      Alert.alert('تنبيه', 'هذا الدواء غير موجود في القائمة.');
      return;
    }

    // Re-create daily reminders for the medicines that remain.
    if (dailyWasEnabled && !notificationError) {
      try {
        await rescheduleRemainingReminders(remainingReminders);
      } catch {
        notificationError = true;
      }
    }

    let message = `تم حذف ${medicine.name} من قائمة أدوية أم أحمد.`;

    if (notificationError) {
      message +=
        '\n\nتعذّر تحديث بعض الإشعارات. افتحي شاشة مواعيد أدويتي وأعيدي تفعيل التذكيرات.';
    } else if (dailyWasEnabled && remainingReminders.length > 0) {
      message += '\nتم تحديث التذكيرات للأدوية المتبقية.';
    } else if (dailyWasEnabled) {
      message += '\nلم تعد هناك أدوية تحتاج إلى تذكيرات.';
    }

    Alert.alert('تم الحذف', message);
  };

  const confirmDelete = (medicine: Medication) => {
    Alert.alert(
      'حذف الدواء',
      `هل أنت متأكد أنك تريد حذف ${medicine.name} من قائمة أم أحمد؟ سيتم حذف مواعيده وتأكيدات الجرعات المرتبطة به أيضًا.`,
      [
        {
          text: 'إلغاء',
          style: 'cancel',
        },
        {
          text: 'حذف',
          style: 'destructive',
          onPress: () => {
            void performDelete(medicine);
          },
        },
      ]
    );
  };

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
          >
          <Text style={styles.backText}>→ العودة</Text>
          </Pressable>

          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>
              {isCaregiver ? 'أدوية أم أحمد 💊' : 'أدويتي 💊'}
            </Text>

            <Text style={styles.subtitle}>
              هذه قائمة الأدوية المسجلة للمريضة
            </Text>
          </View>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>
            {medications.length}
          </Text>

          <Text style={styles.summaryTitle}>
            أدوية مسجلة
          </Text>

          <Text style={styles.summaryDescription}>
            الأدوية التي أضيفت إلى ملف المريضة
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          قائمة الأدوية
        </Text>

        {medications.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>💊</Text>

            <Text style={styles.emptyTitle}>
              لا توجد أدوية مسجلة بعد
            </Text>

            <Text style={styles.emptyDescription}>
              {isCaregiver
                ? 'يمكنك العودة إلى لوحة المرافق وإضافة الأدوية لأم أحمد.'
                : 'ستظهر الأدوية هنا عندما يقوم المرافق بإضافتها.'}
            </Text>
          </View>
        ) : (
          medications.map((medicine) => (
            <View key={medicine.id} style={styles.medicineCard}>
              <View style={styles.cardTop}>
                <View style={styles.medicineInfo}>
                  <Text style={styles.medicineName}>
                    {medicine.name}
                  </Text>

                  <Text style={styles.englishName}>
                    {medicine.englishName}
                  </Text>

                  <Text style={styles.medicineDetail}>
                    الجرعة: {medicine.dose}
                  </Text>
                </View>

                <Image
                  source={medicine.image}
                  style={styles.medicineImage}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.cardDivider} />

              <Text style={styles.scheduleTitle}>
                مواعيد تناول الدواء
              </Text>

              {medicine.schedules.map((schedule) => (
                <View
                  key={schedule.id}
                  style={styles.scheduleRow}
                >
                  <Text style={styles.scheduleTime}>
                    {schedule.time}
                  </Text>

                  <Text style={styles.clockIcon}>🕒</Text>
                </View>
              ))}

              {!!medicine.notes && (
                <Text style={styles.notes}>
                  ملاحظات: {medicine.notes}
                </Text>
              )}

              {isCaregiver && (
                <Pressable
                  style={({ pressed }) => [
                    styles.deleteButton,
                    pressed && styles.pressed,
                  ]}
                  onPress={() => confirmDelete(medicine)}
                  accessibilityRole="button"
                  accessibilityLabel={`حذف ${medicine.name}`}
                >
                  <Text style={styles.deleteButtonText}>
                    🗑 حذف الدواء
                  </Text>
                </Pressable>
              )}
            </View>
          ))
        )}

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>
            ملاحظة مهمة
          </Text>

          <Text style={styles.noticeText}>
            التزمي بالجرعة والمواعيد المحددة في الوصفة الطبية.
            عند الشك في أي دواء، استشيري الطبيب أو الصيدلي.
          </Text>
        </View>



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
    fontSize: 27,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.text,
    marginTop: 7,
    textAlign: 'right',
  },
  summaryCard: {
    backgroundColor: COLORS.teal,
    borderRadius: 22,
    padding: 23,
    alignItems: 'center',
    marginBottom: 28,
  },
  summaryNumber: {
    fontSize: 40,
    fontWeight: '800',
    color: COLORS.cream,
  },
  summaryTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.cream,
    marginTop: 3,
  },
  summaryDescription: {
    fontSize: 13,
    color: COLORS.mint,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
    marginBottom: 14,
  },
  medicineCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 17,
    marginBottom: 14,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  medicineInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  medicineName: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
  },
  englishName: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 4,
  },
  medicineDetail: {
    fontSize: 15,
    color: COLORS.text,
    marginTop: 8,
    textAlign: 'right',
  },
  medicineImage: {
    width: 105,
    height: 105,
    backgroundColor: COLORS.cream,
    borderRadius: 14,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#E9EDE8',
    marginVertical: 14,
  },
  scheduleTitle: {
    color: COLORS.teal,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'right',
    marginBottom: 8,
  },
  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  scheduleTime: {
    color: COLORS.text,
    fontSize: 15,
  },
  clockIcon: {
    fontSize: 16,
  },
  notes: {
    color: COLORS.muted,
    fontSize: 14,
    textAlign: 'right',
    marginTop: 12,
    lineHeight: 22,
  },
  deleteButton: {
    backgroundColor: '#FCE8E5',
    borderRadius: 13,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 17,
  },
  deleteButtonText: {
    color: '#A63232',
    fontSize: 16,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.75,
  },
  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 35,
  },
  emptyTitle: {
    color: COLORS.teal,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 12,
  },
  emptyDescription: {
    color: COLORS.muted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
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
    fontSize: 14,
    lineHeight: 24,
    color: COLORS.text,
    textAlign: 'right',
  },

  footer: {
    textAlign: 'center',
    color: COLORS.teal,
    fontSize: 14,
    marginTop: 22,
  },
});
