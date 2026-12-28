// عقد الربط مع الخادم: اقتراح إلى أن تؤكده Maram
const API_URL = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, '');
const PREDICT_PATH = '/predict';
const IMAGE_FIELD = 'image';
const MIN_CONFIDENCE = 0.8; // أقل من هذا يعتبر unknown
const TIMEOUT_MS = 20000;

export const MEDICINE_NAMES = {
  trufen_extra: 'تروفين إكسترا',
  micropirin_100: 'ميكروبيرين 100',
  modex: 'Modex',
} as const;

export type MedicineId = keyof typeof MEDICINE_NAMES | 'unknown';

export type Prediction = {
  medicine_id: MedicineId;
  confidence: number;
};

export const isApiConfigured = Boolean(API_URL);

function parsePrediction(body: string): Prediction {
  const data = JSON.parse(body);

  if (
    typeof data?.medicine_id !== 'string' ||
    typeof data?.confidence !== 'number'
  ) {
    throw new Error('Unexpected server response');
  }

  const isKnown = Object.prototype.hasOwnProperty.call(
    MEDICINE_NAMES,
    data.medicine_id,
  );
  const isConfident =
    data.confidence >= MIN_CONFIDENCE && data.confidence <= 1;

  return {
    medicine_id:
      isKnown && isConfident ? (data.medicine_id as MedicineId) : 'unknown',
    confidence: data.confidence,
  };
}

export function identifyMedicine(photoUri: string): Promise<Prediction> {
  return new Promise((resolve, reject) => {
    if (!API_URL) {
      reject(new Error('EXPO_PUBLIC_API_URL is not set'));
      return;
    }

    const form = new FormData();
    form.append(IMAGE_FIELD, {
      uri: photoUri,
      name: 'medicine.jpg',
      type: 'image/jpeg',
    } as unknown as Blob);

    // XMLHttpRequest يرفع الصورة من مسارها دون حزم إضافية
    const request = new XMLHttpRequest();
    request.open('POST', `${API_URL}${PREDICT_PATH}`);
    request.timeout = TIMEOUT_MS;

    request.onload = () => {
      if (request.status < 200 || request.status >= 300) {
        reject(new Error(`Server error: ${request.status}`));
        return;
      }

      try {
        resolve(parsePrediction(request.responseText));
      } catch (error) {
        reject(error);
      }
    };

    request.onerror = () => reject(new Error('Network error'));
    request.ontimeout = () => reject(new Error('Request timed out'));
    request.send(form);
  });
}