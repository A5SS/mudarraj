import { Scene } from '../scenes/scenes';
import { Party } from './placement-steps';

export interface PartyProfile {
  readonly party: Party;
  readonly name: string;
  readonly portal: string;
  readonly promise: string;
  readonly screen: Scene;
}

const screenOf = (party: Party, description: string): Scene => ({
  source: `screen-${party}`,
  widths: '640w, 1440w',
  description,
});

export const PARTIES: readonly PartyProfile[] = [
  {
    party: 'student',
    name: 'الطالب',
    portal: 'بوابة الطالب',
    promise: 'يقدّم على الفرص، ويسجّل ساعاته، ويرفع تقريره الأسبوعي، ويعرف أين وصل طلبه.',
    screen: screenOf('student', 'شاشة الطالب وفيها ساعات الأسبوع ومستندات الملف'),
  },
  {
    party: 'host',
    name: 'جهة التدريب',
    portal: 'بوابة جهة التدريب',
    promise: 'تقبل المتدربين، وتوقّع ساعاتهم كل أسبوع، وترسل التقييم في نهاية المدة.',
    screen: screenOf('host', 'شاشة الجهة وفيها قائمة المتدربين وبنود التقييم'),
  },
  {
    party: 'supervisor',
    name: 'المشرف الجامعي',
    portal: 'بوابة المشرف الجامعي',
    promise: 'يتابع طلابه في قائمة واحدة، ويعتمد تقاريرهم، ويرصد النتيجة.',
    screen: screenOf('supervisor', 'شاشة المشرف وفيها قائمة الطلاب والتقرير الأسبوعي'),
  },
];
