import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import SpeakButton from '../components/speak-button';
import {
  identifyMedicine,
  isApiConfigured,
  MEDICINE_NAMES,
  type MedicineId,
} from '../services/api';
import * as Speech from 'expo-speech';
const COLORS = {
  teal: '#155B52',
  cream: '#F7F5EA',
  mint: '#A8DCCB',
  peach: '#F2B78F',
  white: '#FFFFFF',
  text: '#284B45',
};

type ScanState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'done'; medicineId: MedicineId }
  | { status: 'error' };

function getStatusContent(scan: ScanState, hasPhoto: boolean) {
  if (scan.status === 'loading') {
    return {
      icon: '⏳',
      title: 'جارٍ الفحص...',
      description: 'يتم الآن تحليل الصورة، انتظر قليلًا.',
      label: 'الفحص جارٍ',
      speech: 'جارٍ فحص الصورة، انتظر قليلًا.',
    };
  }

  if (scan.status === 'error') {
    return {
      icon: '⚠️',
      title: 'خطأ في الاتصال',
      description:
        'تعذّر فحص الصورة. تأكد من الاتصال بالشبكة ثم أعد تصوير الدواء.',
      label: 'الفحص غير مكتمل',
      speech: 'حدث خطأ في الاتصال. أعد تصوير الدواء.',
    };
  }

  if (scan.status === 'done' && scan.medicineId !== 'unknown') {
    const name = MEDICINE_NAMES[scan.medicineId];

    return {
      icon: '💊',
      title: name,
      description:
        'هذا هو الدواء الذي رجّحه الفحص من الصورة. تأكد من الاسم على العلبة، وراجع الصيدلي عند أي شك.',
      label: 'تم الفحص',
      speech: `الدواء المرجّح هو ${name}. تأكد من الاسم على العلبة، وراجع الصيدلي عند أي شك.`,
    };
  }

  if (scan.status === 'done') {
    return {
      icon: '❓',
      title: 'لم يتم التعرف',
      description:
        'لم نتمكن من التعرف على الدواء. أعد التصوير بوضوح أو اسأل الصيدلي.',
      label: 'لم يتم التعرف',
      speech:
        'لم يتم التعرف على الدواء. أعد التصوير بوضوح أو اسأل الصيدلي.',
    };
  }

  return {
    icon: '⏳',
    title: 'بانتظار تحليل الصورة',
    description:
      'لم يتم التعرف على الدواء بعد. نحتاج إلى ربط خدمة الذكاء الاصطناعي حتى نتمكن من تحليل الصورة وعرض المعلومات.',
    label: 'الفحص غير مكتمل',
    speech: hasPhoto
      ? 'تم التقاط الصورة، لكن لم يتم التعرف على الدواء بعد. لا تعتمد على هذه الشاشة لتحديد الدواء أو جرعته. ارجع إلى الوصفة الطبية أو الصيدلي.'
      : 'لا توجد صورة متاحة. أعد تصوير الدواء.',
  };
}

export default function MedicationResultScreen() {
  const router = useRouter();
  const { photoUri } = useLocalSearchParams<{ photoUri: string }>();

  const [scan, setScan] = useState<ScanState>(
    isApiConfigured && photoUri ? { status: 'loading' } : { status: 'idle' },
  );

  useEffect(() => {
    if (!isApiConfigured || !photoUri) return;

    let active = true;
    setScan({ status: 'loading' });

    identifyMedicine(photoUri)
      .then((result) => {
        if (active) {
          setScan({ status: 'done', medicineId: result.medicine_id });
        }
      })
      .catch(() => {
        if (active) setScan({ status: 'error' });
      });

    return () => {
      active = false;
    };
  }, [photoUri]);

  const status = getStatusContent(scan, Boolean(photoUri));
useEffect(() => {
  if (scan.status !== 'done' && scan.status !== 'error') {
    return;
  }

  Speech.stop();

  Speech.speak(status.speech, {
    language: 'ar-SA',
    rate: 0.85,
  });
}, [scan.status, status.speech]);
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>رجوع ←</Text>
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.title}>نتيجة الفحص</Text>
            <Text style={styles.subtitle}>
              مراجعة صورة الدواء
            </Text>
          </View>
        </View>

        <View style={styles.successIcon}>
          <Text style={styles.successEmoji}>📷</Text>
        </View>

        <Text style={styles.mainTitle}>تم التقاط الصورة بنجاح</Text>
        <Text style={styles.mainDescription}>
          أصبحت الصورة جاهزة للمعالجة والتعرّف على الدواء.
        </Text>

        <Text style={styles.sectionTitle}>الصورة الملتقطة</Text>

        <View style={styles.imageContainer}>
          {photoUri ? (
            <Image
              source={{ uri: photoUri }}
              style={styles.previewImage}
              resizeMode="contain"
            />
          ) : (
            <View style={styles.noImage}>
              <Text style={styles.noImageText}>
                لا توجد صورة متاحة
              </Text>
            </View>
          )}
        </View>

        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Text style={styles.statusIcon}>{status.icon}</Text>
            <Text style={styles.statusTitle}>{status.title}</Text>
          </View>

          <Text style={styles.statusDescription}>
            {status.description}
          </Text>

          <View style={styles.statusLabel}>
            <Text style={styles.statusLabelText}>{status.label}</Text>
          </View>

          <SpeakButton text={status.speech} />
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>تنبيه مهم</Text>
          <Text style={styles.noticeText}>
            {scan.status === 'idle'
              ? 'لا تستخدم هذه الشاشة لتحديد الدواء أو جرعته. يجب التأكد من معلومات الدواء بالرجوع إلى الوصفة الطبية أو الصيدلي.'
              : 'لا تعتمد على هذه الشاشة وحدها لتحديد الدواء، ولا لمعرفة جرعته. ارجع إلى الوصفة الطبية أو الصيدلي.'}
          </Text>
        </View>

        <Pressable
          style={styles.primaryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.primaryButtonText}>
            إعادة تصوير الدواء
          </Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.dismissTo('/patient-home')}
        >
          <Text style={styles.secondaryButtonText}>
            العودة إلى الصفحة الرئيسية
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
  safeArea: { flex: 1, backgroundColor: COLORS.cream },
  container: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: 20,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 25,
  },
  headerText: { flex: 1, alignItems: 'flex-end' },
  title: {
    fontSize: 27,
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
  backButton: {
    backgroundColor: COLORS.mint,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    minHeight: 46,
    justifyContent: 'center',
  },
  backButtonText: { color: COLORS.teal, fontSize: 15, fontWeight: '700' },
  successIcon: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: COLORS.mint,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  successEmoji: { fontSize: 38 },
  mainTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'center',
    marginTop: 18,
  },
  mainDescription: {
    color: COLORS.text,
    fontSize: 16,
    lineHeight: 25,
    textAlign: 'center',
    marginTop: 9,
    marginBottom: 27,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.teal,
    textAlign: 'right',
    marginBottom: 13,
  },
  imageContainer: {
    height: 260,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewImage: { width: '100%', height: '100%' },
  noImage: { flex: 1, justifyContent: 'center' },
  noImageText: { color: COLORS.text, fontSize: 16 },
  statusCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 19,
    marginTop: 22,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
  },
  statusIcon: { fontSize: 23 },
  statusTitle: { color: COLORS.teal, fontSize: 19, fontWeight: '800' },
  statusDescription: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 25,
    textAlign: 'right',
    marginTop: 13,
  },
  statusLabel: {
    alignSelf: 'flex-end',
    backgroundColor: '#FFF1E6',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 10,
    marginTop: 15,
  },
  statusLabelText: { color: COLORS.text, fontSize: 14, fontWeight: '700' },
  notice: {
    backgroundColor: '#FFF1E6',
    borderRadius: 16,
    padding: 17,
    marginTop: 18,
  },
  noticeTitle: {
    color: COLORS.teal,
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'right',
    marginBottom: 8,
  },
  noticeText: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 24,
    textAlign: 'right',
  },
  primaryButton: {
    backgroundColor: COLORS.teal,
    borderRadius: 15,
    padding: 17,
    minHeight: 58,
    justifyContent: 'center',
    marginTop: 23,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: COLORS.mint,
    borderRadius: 15,
    padding: 17,
    minHeight: 58,
    justifyContent: 'center',
    marginTop: 12,
  },
  secondaryButtonText: {
    color: COLORS.teal,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  footer: {
    color: COLORS.teal,
    fontSize: 15,
    textAlign: 'center',
    marginTop: 23,
  },
});