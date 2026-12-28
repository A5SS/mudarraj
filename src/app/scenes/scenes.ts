export interface Scene {
  readonly source: string;
  readonly widths: string;
  readonly description: string;
}

const LANDSCAPE = '640w, 1280w';
const PORTRAIT = '480w, 960w';

export const APPLYING: Scene = {
  source: 'apply',
  widths: LANDSCAPE,
  description: 'حاسب وملف تدريب على طاولة في مكتبة الجامعة',
};

export const ACCEPTING: Scene = {
  source: 'accept',
  widths: LANDSCAPE,
  description: 'ملف متدرب مفتوح على مكتب المسؤول وبجانبه ختم وقلم',
};

export const BEGINNING: Scene = {
  source: 'begin',
  widths: PORTRAIT,
  description: 'بطاقة موظف ومفاتيح على طاولة الاستقبال في أول يوم',
};

export const REPORTING: Scene = {
  source: 'report',
  widths: PORTRAIT,
  description: 'تقارير أسبوعية مطبوعة وفوقها نظارة على مكتب المشرف',
};

export const COMPLETING: Scene = {
  source: 'complete',
  widths: LANDSCAPE,
  description: 'ملف تدريب مغلق وبطاقة المتدرب على مكتب يطل على الرياض',
};

export const TECHNOLOGY: Scene = {
  source: 'technology',
  widths: PORTRAIT,
  description: 'خزانة شبكات مفتوحة وحاسب وجهاز فحص الكابلات',
};

export const ENGINEERING: Scene = {
  source: 'engineering',
  widths: PORTRAIT,
  description: 'خوذة وسترة سلامة ومخططات أمام مبنى تحت الإنشاء',
};

export const HUMAN_RESOURCES: Scene = {
  source: 'people',
  widths: PORTRAIT,
  description: 'غرفة مقابلات فيها كرسيان متقابلان وطاولة',
};

export const ACCOUNTING: Scene = {
  source: 'accounting',
  widths: PORTRAIT,
  description: 'آلة حاسبة بشريط ورقي وفواتير وملفات',
};

export const ENTRANCE: Scene = {
  source: 'entrance',
  widths: '960w, 1536w',
  description: 'درج حجري عريض يصعد إلى مدخل مبنى جامعي بشرفات متدرجة',
};

export const DESK: Scene = {
  source: 'desk',
  widths: '1024w, 2048w',
  description: 'بوابة المشرف على حاسب محمول وبوابة الطالب على جوال فوق مكتب خشبي',
};

export const PHONE: Scene = {
  source: 'phone',
  widths: '640w, 1280w',
  description: 'جوال قائم على درجة حجرية تظهر عليه تنبيهات مدرّج',
};

export const TABLET: Scene = {
  source: 'tablet',
  widths: '640w, 1280w',
  description: 'جهاز لوحي على سطح حجري بجانب ملف وقلم وفنجان قهوة',
};

export const HISMA: Scene = {
  source: 'hisma',
  widths: '768w, 1536w',
  description: 'جبال حسمى بعد الغروب',
};
