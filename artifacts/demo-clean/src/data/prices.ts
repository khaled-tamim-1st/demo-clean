import fs from 'fs';
import path from 'path';

export interface PricePackageItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  price: string;
  unit: string;
  currency?: string;
  badge?: string;
  popular: boolean;
  order: number;
  status: 'active' | 'hidden';
  features: string[];
  warrantyMonths?: number;
  updatedAt?: string;
}

export const defaultPricePackages: PricePackageItem[] = [
  {
    id: 'pkg-cockroaches',
    slug: 'cockroaches',
    title: 'مكافحة الصراصير بالمطبخ',
    subtitle: 'مكافحة الصراصير بعد المعاينة',
    price: '20',
    unit: 'دينار كويتي (يبدأ من)',
    currency: 'KWD',
    badge: 'باقة أساسية',
    popular: true,
    order: 1,
    status: 'active',
    warrantyMonths: 6,
    features: [
      'معاينة الحالة وتحديد المعالجة المناسبة',
      'معالجة المطبخ وفتحات الصرف وغرف التفتيش',
      'متابعة مجانية خلال فترة الكفالة',
      'كفالة خطية 6 شهور',
    ],
    updatedAt: '2026-10-16',
  },
  {
    id: 'pkg-bedbugs',
    slug: 'bedbugs',
    title: 'مكافحة بق الفراش',
    subtitle: 'معالجة حرارية بحسب الحالة',
    price: '35',
    unit: 'دينار كويتي (للغرفة)',
    currency: 'KWD',
    badge: 'كفالة خطية 6 شهور',
    popular: false,
    order: 2,
    status: 'active',
    warrantyMonths: 6,
    features: [
      'معاينة الحالة وتحديد المعالجة المناسبة',
      'معالجة حرارية بحسب الحالة',
      'متابعة مجانية بعد المعالجة',
      'كفالة خطية 6 شهور',
    ],
    updatedAt: '2026-10-16',
  },
  {
    id: 'pkg-rodents',
    slug: 'rodents',
    title: 'مكافحة القوارض والبيرعصي',
    subtitle: 'محطات طعوم مغلقة وسد المنافذ عند الحاجة',
    price: '25',
    unit: 'دينار كويتي (يبدأ من)',
    currency: 'KWD',
    badge: 'محطات طعوم مغلقة',
    popular: false,
    order: 3,
    status: 'active',
    warrantyMonths: 6,
    features: [
      'معاينة الحالة وتحديد المعالجة المناسبة',
      'محطات طعوم مغلقة',
      'مكافحة البيرعصي (الوزغ) والعقارب والعناكب',
      'سد المنافذ والفتحات عند الحاجة',
      'كفالة خطية 6 شهور',
    ],
    updatedAt: '2026-10-16',
  },
  {
    id: 'pkg-termites',
    slug: 'termites',
    title: 'مكافحة النمل الأبيض (الأرضة)',
    subtitle: 'معاينة وتحديد المعالجة المناسبة',
    price: '50',
    unit: 'دينار كويتي (يبدأ من)',
    currency: 'KWD',
    badge: 'كفالة خطية 6 شهور',
    popular: false,
    order: 4,
    status: 'active',
    warrantyMonths: 6,
    features: [
      'معاينة الحالة وتحديد المعالجة المناسبة',
      'خدمة للمنازل القائمة والمباني قيد الإنشاء',
      'كفالة خطية 6 شهور',
    ],
    updatedAt: '2026-10-16',
  },
];

export function getLoadedPrices(includeHidden = false): PricePackageItem[] {
  try {
    const cands = [
      path.join(process.cwd(), 'data', 'prices.json'),
      path.join(process.cwd(), 'artifacts', 'demo-clean', 'data', 'prices.json'),
    ];
    for (const filePath of cands) {
      if (typeof window === 'undefined' && fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf-8');
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const sorted = [...parsed].sort((a, b) => (a.order || 0) - (b.order || 0));
          return includeHidden ? sorted : sorted.filter((p) => p.status !== 'hidden');
        }
      }
    }
  } catch {
    // Ignore and fallback
  }

  const sortedDefault = [...defaultPricePackages].sort((a, b) => (a.order || 0) - (b.order || 0));
  return includeHidden ? sortedDefault : sortedDefault.filter((p) => p.status !== 'hidden');
}
