import * as Notifications from 'expo-notifications';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SpeakButton from '../components/speak-button';
import {
  markTaken,
  useCareState,
  type Reminder,
} from '../services/caregiver-alerts';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
  soft: '#DCE9E4',
};

const patientContent = (item: Reminder, daily: boolean) => ({
  title: 'رفيق: حان موعد دوائك ⏰',
  body: `حان الآن موعد ${item.name}`,
  sound: true,
  data: { daily },
});

const caregiverContent = (item: Reminder, daily: boolean) => ({
  title: 'رفيق: تنبيه للمرافق 👥',
  body: `حان موعد دواء المريضة: ${item.name}`,
  sound: true,
  data: {
    daily,
    audience: 'caregiver',
    type: 'due',
    medicineName: item.name,
    time: item.time,
  },
});

export default function MedicationReminders() {
  const router = useRouter();

  const { from } = useLocalSearchParams<{ from?: string }>();

  const { takenIds, reminders } = useCareState();

  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(false);

  const isCaregiver = from === 'caregiver';

  const nextReminder = reminders.find(
    (item) => !takenIds.includes(item.id)
  );

  useEffect(() => {
    Notifications.getAllScheduledNotificationsAsync()
      .then((list) =>
        setEnabled(
          list.some((item) => item.content.data?.daily === true)
        )
      )
      .catch(() => setEnabled(false));
  }, []);

  const askPermission = async () => {
    const { status } =
      await Notifications.requestPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'الإشعارات غير مسموحة',
        'فعّل الإشعارات من إعدادات الهاتف حتى تصلك التذكيرات.'
      );

      return false;
    }

    return true;
  };

  const toggleReminders = async () => {
    if (busy) return;

    if (!enabled && reminders.length === 0) {
      Alert.alert(
        'لا توجد أدوية',
        'أضف دواءً واحدًا على الأقل قبل تفعيل التذكيرات.'
      );
      return;
    }

    setBusy(true);

    try {
      if (enabled) {
        await Notifications.cancelAllScheduledNotificationsAsync();

        setEnabled(false);

        Alert.alert(
          'تم الإيقاف',
          'لن تصلك التذكيرات اليومية.'
        );
      } else if (await askPermission()) {
        await Notifications.cancelAllScheduledNotificationsAsync();

        for (const item of reminders) {
          for (const content of [
            patientContent(item, true),
            caregiverContent(item, true),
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

        setEnabled(true);

        Alert.alert(
          'تم التفعيل',
          'ستصلك التذكيرات يوميًا في المواعيد المسجلة.'
        );
      }
    } catch {
      Alert.alert(
        'حدث خطأ',
        'تعذّر ضبط التذكيرات. حاول مرة أخرى.'
      );
    } finally {
      setBusy(false);
    }
  };

  const sendTest = async () => {
    try {
      if (reminders.length === 0) {
        Alert.alert(
          'لا توجد أدوية',
          'أضف دواءً أولًا لتجربة الإشعار.'
        );
        return;
      }

      if (!(await askPermission())) return;

      const item = nextReminder ?? reminders[0];

      await Notifications.scheduleNotificationAsync({
        content: patientContent(item, false),
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 5,
        },
      });

      await Notifications.scheduleNotificationAsync({
        content: caregiverContent(item, false),
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 8,
        },
      });

      Alert.alert(
        'اختبار',
        'سيصلك تذكير المريض ثم تنبيه المرافق خلال ثوانٍ.'
      );
    } catch {
      Alert.alert(
        'حدث خطأ',
        'تعذّر إرسال الإشعار التجريبي.'
      );
    }
  };

  const confirmTaken = async (item: Reminder) => {
    if (!markTaken(item)) return;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'رفيق: تنبيه للمرافق 👥',
          body: `أكّدت المريضة تناول ${item.name}`,
          sound: true,
          data: {
            audience: 'caregiver',
            type: 'taken',
          },
        },
        trigger: null,
      });
    } catch {
      // يبقى تسجيل الجرعة محفوظًا في لوحة المرافق
      // حتى لو تعذّر إرسال الإشعار.
    }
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
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="رجوع"
        >
          <Text style={styles.backText}>رجوع ←</Text>
        </Pressable>

        <Text style={styles.title}>تذكيراتي ⏰</Text>

        <Text style={styles.subtitle}>
          مواعيد الأدوية المسجلة
        </Text>

        <View style={styles.nextCard}>
          {nextReminder ? (
            <>
              <Text style={styles.nextLabel}>
                موعد الدواء القادم
              </Text>

              <Text style={styles.nextTime}>
                {nextReminder.time}
              </Text>

              <Text style={styles.nextName}>
                {nextReminder.name}
              </Text>

              {!!nextReminder.dose && (
                <Text style={styles.nextDose}>
                  الجرعة: {nextReminder.dose}
                </Text>
              )}
            </>
          ) : (
            <Text style={styles.nextName}>
              {reminders.length === 0
                ? 'لا توجد أدوية مسجلة'
                : '✓ سجّلت جميع أدوية اليوم'}
            </Text>
          )}

          <SpeakButton
            text={
              nextReminder
                ? `موعد الدواء القادم: ${nextReminder.name}، الساعة ${nextReminder.time}`
                : reminders.length === 0
                  ? 'لا توجد أدوية مسجلة'
                  : 'سجّلت جميع أدوية اليوم'
            }
          />

          <Pressable
            style={styles.toggleButton}
            onPress={toggleReminders}
            disabled={busy}
            accessibilityRole="button"
          >
            <Text style={styles.toggleText}>
              {enabled ? '🔕 إيقاف التذكيرات' : '🔔 تفعيل التذكيرات'}
            </Text>
          </Pressable>

          <Text style={styles.stateText}>
            {enabled
              ? '✓ التذكيرات مفعّلة'
              : 'التذكيرات غير مفعّلة'}
          </Text>
        </View>

        <Pressable
          style={styles.testButton}
          onPress={sendTest}
          accessibilityRole="button"
        >
          <Text style={styles.testText}>
            تجربة إشعار الآن
          </Text>
        </Pressable>

        <Text style={styles.sectionTitle}>جدول اليوم</Text>

        {reminders.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.emptyText}>
              لا توجد مواعيد لعرضها حاليًا.
            </Text>
          </View>
        ) : (
          reminders.map((item) => {
            const taken = takenIds.includes(item.id);

            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardInfo}>
                    <Text style={styles.cardName}>
                      {item.name}
                    </Text>

                    <Text style={styles.cardTime}>
                      {item.time}
                    </Text>

                    {!!item.dose && (
                      <Text style={styles.cardTime}>
                        الجرعة: {item.dose}
                      </Text>
                    )}
                  </View>

                  <View
                    style={[
                      styles.status,
                      taken && styles.statusTaken,
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {taken ? '✓ تم التسجيل' : '⏳ بالانتظار'}
                    </Text>
                  </View>
                </View>

                {!taken && !isCaregiver && (
                  <Pressable
                    style={styles.takenButton}
                    onPress={() => confirmTaken(item)}
                    accessibilityRole="button"
                  >
                    <Text style={styles.takenText}>
                      تناولت الدواء
                    </Text>
                  </Pressable>
                )}
              </View>
            );
          })
        )}

        <Pressable
          style={styles.homeButton}
          onPress={goToHome}
          accessibilityRole="button"
        >
          <Text style={styles.homeText}>
            {isCaregiver
              ? 'العودة إلى لوحة المرافق'
              : 'العودة إلى الصفحة الرئيسية'}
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
    fontSize: 16,
    fontWeight: '700',
  },
  title: {
    color: COLORS.teal,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'right',
    marginTop: 18,
  },
  subtitle: {
    color: COLORS.text,
    fontSize: 16,
    textAlign: 'right',
    marginTop: 7,
    marginBottom: 22,
  },
  nextCard: {
    backgroundColor: COLORS.teal,
    borderRadius: 23,
    padding: 23,
    marginBottom: 14,
  },
  nextLabel: {
    color: COLORS.mint,
    fontSize: 17,
    textAlign: 'right',
  },
  nextTime: {
    color: COLORS.cream,
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'right',
    marginTop: 13,
  },
  nextName: {
    color: COLORS.cream,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'right',
    marginTop: 8,
  },
  nextDose: {
    color: COLORS.mint,
    fontSize: 16,
    textAlign: 'right',
    marginTop: 7,
  },
  toggleButton: {
    backgroundColor: COLORS.cream,
    borderRadius: 13,
    minHeight: 58,
    justifyContent: 'center',
    marginTop: 20,
  },
  toggleText: {
    color: COLORS.teal,
    fontSize: 19,
    fontWeight: '700',
    textAlign: 'center',
  },
  stateText: {
    color: COLORS.mint,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 12,
  },
  testButton: {
    backgroundColor: COLORS.peach,
    borderRadius: 16,
    minHeight: 58,
    justifyContent: 'center',
    marginBottom: 30,
  },
  testText: {
    color: COLORS.teal,
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  sectionTitle: {
    color: COLORS.teal,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'right',
    marginBottom: 16,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    gap: 14,
  },
  cardHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  cardInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  cardName: {
    color: COLORS.teal,
    fontSize: 20,
    fontWeight: '700',
  },
  cardTime: {
    color: COLORS.text,
    fontSize: 17,
    marginTop: 5,
  },
  status: {
    backgroundColor: '#F1F0E9',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 10,
  },
  statusTaken: {
    backgroundColor: COLORS.mint,
  },
  statusText: {
    color: COLORS.teal,
    fontSize: 15,
    fontWeight: '700',
  },
  takenButton: {
    backgroundColor: COLORS.soft,
    borderRadius: 14,
    minHeight: 56,
    justifyContent: 'center',
  },
  takenText: {
    color: COLORS.teal,
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  emptyText: {
    color: COLORS.text,
    fontSize: 16,
    textAlign: 'center',
  },
  homeButton: {
    backgroundColor: COLORS.teal,
    borderRadius: 15,
    minHeight: 58,
    justifyContent: 'center',
    marginTop: 18,
  },
  homeText: {
    color: COLORS.cream,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
});