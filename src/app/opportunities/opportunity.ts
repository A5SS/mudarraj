import { REGIONS } from './regions';
import { TRAINING_FIELDS } from './training-fields';

export interface Opportunity {
  readonly id: number;
  readonly title: string;
  readonly host: string;
  readonly field: string;
  readonly city: string;
  readonly weeks: number;
  readonly seats: number;
}

const FEATURED: readonly Opportunity[] = [
  {
    id: 1,
    title: 'تطوير واجهات المواقع',
    host: 'إدارة تقنية معلومات',
    field: 'تقنية المعلومات',
    city: 'تبوك',
    weeks: 24,
    seats: 3,
  },
  {
    id: 2,
    title: 'الدعم الفني والشبكات',
    host: 'مستشفى عام',
    field: 'تقنية المعلومات',
    city: 'حقل',
    weeks: 16,
    seats: 2,
  },
  {
    id: 3,
    title: 'الإشراف على المشاريع الإنشائية',
    host: 'أمانة منطقة',
    field: 'الهندسة',
    city: 'تبوك',
    weeks: 24,
    seats: 4,
  },
  {
    id: 4,
    title: 'شؤون الموظفين',
    host: 'شركة تشغيل وصيانة',
    field: 'الموارد البشرية',
    city: 'الرياض',
    weeks: 16,
    seats: 2,
  },
  {
    id: 5,
    title: 'المراجعة المالية',
    host: 'مكتب محاسبة',
    field: 'المحاسبة',
    city: 'جدة',
    weeks: 12,
    seats: 5,
  },
  {
    id: 6,
    title: 'تحليل البيانات',
    host: 'مركز أبحاث',
    field: 'البيانات والذكاء الاصطناعي',
    city: 'الرياض',
    weeks: 24,
    seats: 1,
  },
  {
    id: 7,
    title: 'صيانة محطات التحلية',
    host: 'محطة تحلية',
    field: 'الهندسة',
    city: 'حقل',
    weeks: 24,
    seats: 3,
  },
  {
    id: 8,
    title: 'استقطاب الكفاءات',
    host: 'مجموعة تجارية',
    field: 'الموارد البشرية',
    city: 'جدة',
    weeks: 12,
    seats: 2,
  },
];

const DURATIONS = [12, 16, 24];
const MOST_SEATS = 5;

const isFeatured = (field: string, city: string) =>
  FEATURED.some((opportunity) => opportunity.field === field && opportunity.city === city);

const ACROSS_THE_KINGDOM = REGIONS.flatMap(({ cities }) => cities).flatMap((city, cityIndex) =>
  TRAINING_FIELDS.filter(({ name }) => !isFeatured(name, city)).map(({ name, roles }, index) => ({
    ...roles[cityIndex % roles.length],
    field: name,
    city,
    weeks: DURATIONS[(cityIndex + index) % DURATIONS.length],
    seats: ((cityIndex + index) % MOST_SEATS) + 1,
  })),
);

export const OPPORTUNITIES: readonly Opportunity[] = [
  ...FEATURED,
  ...ACROSS_THE_KINGDOM.map((opportunity, index) => ({
    ...opportunity,
    id: FEATURED.length + index + 1,
  })),
];
