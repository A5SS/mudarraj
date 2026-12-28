export interface Workday {
  readonly name: string;
  readonly arrival: string;
  readonly departure: string;
  readonly hours: number;
  readonly work: string;
}

export const WORKDAYS: readonly Workday[] = [
  {
    name: 'الأحد',
    arrival: '8:00',
    departure: '3:00',
    hours: 7,
    work: 'اجتماع بداية الأسبوع، واستلام صفحة طلبات الصيانة',
  },
  {
    name: 'الاثنين',
    arrival: '7:45',
    departure: '3:45',
    hours: 8,
    work: 'بناء الصفحة ونموذج الطلب',
  },
  {
    name: 'الثلاثاء',
    arrival: '8:00',
    departure: '2:00',
    hours: 6,
    work: 'ربط النموذج بقاعدة البيانات',
  },
  {
    name: 'الأربعاء',
    arrival: '8:00',
    departure: '4:00',
    hours: 8,
    work: 'ضبط صلاحيات الموظف والمدير',
  },
  {
    name: 'الخميس',
    arrival: '8:15',
    departure: '1:15',
    hours: 5,
    work: 'مراجعة الكود مع مسؤول الفريق',
  },
];

export const WEEK_HOURS = WORKDAYS.reduce((total, { hours }) => total + hours, 0);
