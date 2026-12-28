import { useCallback, useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    ScrollView,
    Image,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    CameraView,
    useCameraPermissions,
} from 'expo-camera';
import { useFocusEffect, useRouter } from 'expo-router';
import SpeakButton from '../components/speak-button';

const COLORS = {
    teal: '#155B52',
    cream: '#F7F5EA',
    mint: '#A8DCCB',
    peach: '#F2B78F',
    white: '#FFFFFF',
    text: '#284B45',
};

export default function MedicationScannerScreen() {
    const router = useRouter();
    const cameraRef = useRef<CameraView>(null);

    const [permission, requestPermission] = useCameraPermissions();
    const [cameraReady, setCameraReady] = useState(false);
    const [photoUri, setPhotoUri] = useState<string | null>(null);
    const [isCapturing, setIsCapturing] = useState(false);
    const [facing, setFacing] = useState<'back' | 'front'>('back');
    const sentRef = useRef(false);

    // عند الرجوع من شاشة النتيجة نبدأ بكاميرا جاهزة لصورة جديدة
    useFocusEffect(
        useCallback(() => {
            if (sentRef.current) {
                sentRef.current = false;
                setPhotoUri(null);
                setCameraReady(false);
            }
        }, [])
    );

    const takePicture = async () => {
        if (!cameraRef.current || !cameraReady || isCapturing) {
            return;
        }

        try {
            setIsCapturing(true);

            const photo = await cameraRef.current.takePictureAsync({
                quality: 0.85,
            });

            if (photo?.uri) {
                setPhotoUri(photo.uri);
            }
        } catch {
            Alert.alert(
                'تعذّر التقاط الصورة',
                'حاول مرة أخرى وتأكد من وضوح الكاميرا.',
            );
        } finally {
            setIsCapturing(false);
        }
    };

    const retakePicture = () => {
        setPhotoUri(null);
        setCameraReady(false);
    };

    const confirmPicture = () => {
        if (!photoUri) return;

        sentRef.current = true;
        router.push({
            pathname: '/medication-result',
            params: { photoUri },
        });
    };

    if (!permission) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.center}>
                    <Text style={styles.message}>جارٍ تجهيز الكاميرا...</Text>
                </View>
            </SafeAreaView>
        );
    }

    if (!permission.granted) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.permissionContainer}>
                    <Text style={styles.permissionIcon}>📷</Text>

                    <Text style={styles.title}>نحتاج إلى إذن الكاميرا</Text>

                    <Text style={styles.description}>
                        نستخدم الكاميرا لتصوير علبة الدواء ومساعدتك في التعرف عليها.
                    </Text>

                    <Pressable
                        style={styles.primaryButton}
                        onPress={requestPermission}
                    >
                        <Text style={styles.primaryButtonText}>
                            السماح باستخدام الكاميرا
                        </Text>
                    </Pressable>

                    <Pressable
                        style={styles.secondaryButton}
                        onPress={() => router.back()}
                    >
                        <Text style={styles.secondaryButtonText}>رجوع</Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        );
    }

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
                    >
                        <Text style={styles.backButtonText}>رجوع ←</Text>
                    </Pressable>

                    <View style={styles.headerText}>
                        <Text style={styles.title}>فحص الدواء 📷</Text>
                        <Text style={styles.subtitle}>
                            صوّر علبة الدواء للتعرف عليها
                        </Text>
                    </View>
                </View>

                <View style={styles.instructionCard}>
                    <Text style={styles.instructionTitle}>
                        قبل التقاط الصورة
                    </Text>

                    <Text style={styles.instructionText}>
                        • ضع علبة الدواء أمام الكاميرا.
                    </Text>

                    <Text style={styles.instructionText}>
                        • اجعل اسم الدواء ظاهرًا بوضوح.
                    </Text>

                    <Text style={styles.instructionText}>
                        • حاول أن تكون الإضاءة جيدة.
                    </Text>

                    <SpeakButton text="ضع علبة الدواء أمام الكاميرا، واجعل اسم الدواء ظاهرًا بوضوح، وحاول أن تكون الإضاءة جيدة، ثم اضغط الزر الدائري لالتقاط الصورة." />
                </View>

                <View style={styles.cameraContainer}>
                    {photoUri ? (
                        <Image
                            source={{ uri: photoUri }}
                            style={styles.previewImage}
                            resizeMode="contain"
                        />
                    ) : (
                        <CameraView
                            ref={cameraRef}
                            style={styles.camera}
                            facing={facing}
                            onCameraReady={() => setCameraReady(true)}
                        />
                    )}
                </View>

                {!photoUri ? (
                    <>
                        <Text style={styles.cameraHint}>
                            وجّه الكاميرا نحو علبة الدواء
                        </Text>

                        <Pressable
                            style={[
                                styles.captureButton,
                                (!cameraReady || isCapturing) && styles.disabledButton,
                            ]}
                            onPress={takePicture}
                            disabled={!cameraReady || isCapturing}
                            accessibilityRole="button"
                            accessibilityLabel="التقاط صورة"
                        >
                            <View style={styles.captureButtonInner} />
                        </Pressable>

                        <Text style={styles.captureLabel}>
                            {isCapturing
                                ? 'جارٍ التقاط الصورة...'
                                : 'اضغط لالتقاط الصورة'}
                        </Text>
                        <Pressable
                            style={styles.retakeButton}
                            onPress={() => setFacing((f) => (f === 'back' ? 'front' : 'back'))}
                            accessibilityRole="button"
                        >
                            <Text style={styles.retakeButtonText}>🔄 تبديل الكاميرا</Text>
                        </Pressable>
                    </>
                ) : (
                    <View style={styles.previewActions}>
                        <Text style={styles.previewTitle}>
                            هل الصورة واضحة؟
                        </Text>

                        <Text style={styles.previewDescription}>
                            تأكد من ظهور اسم الدواء على العلبة.
                        </Text>

                        <Pressable
                            style={styles.primaryButton}
                            onPress={confirmPicture}
                        >
                            <Text style={styles.primaryButtonText}>
                                تأكيد وإرسال للفحص
                            </Text>
                        </Pressable>

                        <Pressable
                            style={styles.retakeButton}
                            onPress={retakePicture}
                        >
                            <Text style={styles.retakeButtonText}>
                                إعادة التصوير
                            </Text>
                        </Pressable>
                    </View>
                )}

                <View style={styles.notice}>
                    <Text style={styles.noticeText}>
                        نتيجة التعرف على الدواء تحتاج إلى ربط خدمة الذكاء الاصطناعي.
                        لا تعتمد على الصورة وحدها لاتخاذ قرار بشأن تناول الدواء.
                    </Text>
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
        padding: 20,
        paddingBottom: 35,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 22,
    },
    headerText: {
        flex: 1,
        alignItems: 'flex-end',
    },
    title: {
        fontSize: 26,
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
    backButtonText: {
        color: COLORS.teal,
        fontSize: 15,
        fontWeight: '700',
    },
    instructionCard: {
        backgroundColor: COLORS.white,
        padding: 20,
        borderRadius: 18,
        marginBottom: 20,
    },
    instructionTitle: {
        color: COLORS.teal,
        fontSize: 20,
        fontWeight: '800',
        textAlign: 'right',
        marginBottom: 12,
    },
    instructionText: {
        color: COLORS.text,
        fontSize: 16,
        lineHeight: 30,
        textAlign: 'right',
    },
    cameraContainer: {
        height: 340,
        overflow: 'hidden',
        borderRadius: 22,
        backgroundColor: '#243D39',
        justifyContent: 'center',
        alignItems: 'center',
    },
    camera: {
        flex: 1,
        width: '100%',
    },
    previewImage: {
        width: '100%',
        height: '100%',
    },
    cameraHint: {
        color: COLORS.text,
        fontSize: 16,
        textAlign: 'center',
        marginTop: 17,
    },
    captureButton: {
        width: 78,
        height: 78,
        borderRadius: 39,
        borderWidth: 5,
        borderColor: COLORS.teal,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: 22,
    },
    captureButtonInner: {
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: COLORS.teal,
    },
    disabledButton: {
        opacity: 0.45,
    },
    captureLabel: {
        color: COLORS.teal,
        fontSize: 16,
        fontWeight: '700',
        textAlign: 'center',
        marginTop: 10,
    },
    previewActions: {
        marginTop: 22,
        alignItems: 'center',
    },
    previewTitle: {
        color: COLORS.teal,
        fontSize: 21,
        fontWeight: '800',
    },
    previewDescription: {
        color: COLORS.text,
        fontSize: 15,
        marginTop: 8,
        marginBottom: 12,
    },
    primaryButton: {
        backgroundColor: COLORS.teal,
        borderRadius: 15,
        padding: 17,
        minHeight: 58,
        justifyContent: 'center',
        width: '100%',
        marginTop: 10,
    },
    primaryButtonText: {
        color: COLORS.white,
        fontSize: 17,
        fontWeight: '700',
        textAlign: 'center',
    },
    retakeButton: {
        backgroundColor: COLORS.mint,
        borderRadius: 15,
        padding: 17,
        minHeight: 55,
        justifyContent: 'center',
        width: '100%',
        marginTop: 12,
    },
    retakeButtonText: {
        color: COLORS.teal,
        fontSize: 17,
        fontWeight: '700',
        textAlign: 'center',
    },
    notice: {
        backgroundColor: '#FFF1E6',
        borderRadius: 15,
        padding: 16,
        marginTop: 22,
    },
    noticeText: {
        color: COLORS.text,
        fontSize: 14,
        lineHeight: 24,
        textAlign: 'right',
    },
    permissionContainer: {
        flex: 1,
        padding: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    permissionIcon: {
        fontSize: 48,
        marginBottom: 18,
    },
    description: {
        color: COLORS.text,
        fontSize: 16,
        lineHeight: 27,
        textAlign: 'center',
        marginVertical: 20,
    },
    secondaryButton: {
        padding: 16,
        marginTop: 10,
    },
    secondaryButtonText: {
        color: COLORS.teal,
        fontSize: 16,
        fontWeight: '700',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    message: {
        color: COLORS.teal,
        fontSize: 18,
    },
});