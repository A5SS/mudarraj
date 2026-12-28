export type Party = 'student' | 'host' | 'supervisor';

export type Notices = Readonly<Record<Party, string>>;

export interface PlacementStep {
  readonly name: string;
  readonly actor: Party;
  readonly action: string;
  readonly notices: Notices;
}

export const PLACEMENT_STEPS: readonly PlacementStep[] = [
  {
    name: 'التقديم',
    actor: 'student',
    action: 'قدّم الطلب',
    notices: {
      student: 'اخترت الفرصة، وبقي أن ترسل طلبك إلى الجهة.',
      host: 'لا توجد طلبات جديدة على هذه الفرصة.',
      supervisor: 'لم يقدّم الطالب على أي فرصة بعد.',
    },
  },
  {
    name: 'القبول',
    actor: 'host',
    action: 'اقبل المتدرب',
    notices: {
      student: 'طلبك قيد المراجعة لدى الجهة.',
      host: 'وصلك طلب جديد، ومعه السجل الأكاديمي وخطاب الجامعة.',
      supervisor: 'قدّم الطالب طلبه، وهو بانتظار قبول الجهة.',
    },
  },
  {
    name: 'المباشرة',
    actor: 'student',
    action: 'أكّد المباشرة',
    notices: {
      student: 'قُبل طلبك. أكّد مباشرتك في أول يوم تدريب.',
      host: 'قبلت المتدرب، وسيؤكد مباشرته في يومه الأول.',
      supervisor: 'قُبل الطالب، ولم يباشر بعد.',
    },
  },
  {
    name: 'التقارير',
    actor: 'supervisor',
    action: 'اعتمد التقرير',
    notices: {
      student: 'أرسلت تقريرك إلى المشرف، وساعاتك مسجلة في ملفك.',
      host: 'وقّعت على ساعات المتدرب لهذا الأسبوع.',
      supervisor: 'وصلك تقرير الطالب مع ساعاته الموقّعة من الجهة.',
    },
  },
  {
    name: 'التقييم',
    actor: 'host',
    action: 'أرسل التقييم',
    notices: {
      student: 'اعتمد المشرف تقريرك، وبقي تقييم الجهة.',
      host: 'انتهت مدة التدريب. قيّم المتدرب ليُغلق ملفه.',
      supervisor: 'التقارير مكتملة، والملف بانتظار تقييم الجهة.',
    },
  },
];

export const COMPLETION_NOTICES: Notices = {
  student: 'اكتمل تدريبك، والتقييم محفوظ في ملفك.',
  host: 'أُغلق ملف المتدرب، والمقعد متاح من جديد.',
  supervisor: 'وصلك التقييم النهائي، والملف جاهز للرصد.',
};
