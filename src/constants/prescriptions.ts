// بيانات تجريبية مؤقتة: تُعاد إلى حالتها الأولى عند إعادة تحميل التطبيق
export type Prescription = {
  id: string;
  patient: string;
  medicine: string;
  dispensed: boolean;
};

let prescriptions: Prescription[] = [
  { id: '1', patient: 'مريض تجريبي 1', medicine: 'دواء تجريبي 1', dispensed: false },
  { id: '2', patient: 'مريض تجريبي 2', medicine: 'دواء تجريبي 2', dispensed: false },
  { id: '3', patient: 'مريض تجريبي 3', medicine: 'دواء تجريبي 3', dispensed: true },
];

export const getPrescriptions = () => prescriptions;

export const markDispensed = (id: string) => {
  prescriptions = prescriptions.map((item) =>
    item.id === id ? { ...item, dispensed: true } : item
  );
};
