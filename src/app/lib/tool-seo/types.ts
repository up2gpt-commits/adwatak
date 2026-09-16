/**
 * أنواع بيانات محتوى SEO العميق لكل أداة.
 *
 * كل أداة تقدر تعرّف (لكل لغة) لقبًا بكلمة مفتاحية، وصفًا للميتا،
 * أقسام H2 بمحتوى حقيقي، وأسئلة شائعة بصيغة البحث الفعلية.
 *
 * المصدر الوحيد: src/app/lib/tool-seo/*.ts
 */

export type SeoLang = "ar" | "en" | "tr" | "id" | "fr";

/** قسم H2 واحد: عنوان + فقرات */
export interface SeoHeading {
  /** عنوان H2 — مكتوب بصيغة بحث طبيعية (بدون حشو) */
  h: string;
  /** فقرات المحتوى (كل فقرة 40–140 كلمة) */
  p: string[];
}

/** سؤال شائع بصيغة الاستعلام الحقيقي */
export interface SeoFaq {
  question: string;
  answer: string;
}

export interface ToolSeoEntry {
  /** لقب SEO بدون اسم الموقع (قالب اللغة يضيف «— أدواتك» تلقائيًا). ≤ 50 حرفًا */
  title?: string;
  /** ميتا وصف 120–158 حرفًا */
  description?: string;
  /** أقسام H2 بكلمات مفتاحية — تُرسم داخل صفحة الأداة */
  headings?: SeoHeading[];
  /** أسئلة شائعة إضافية بصيغة البحث — تُدمج مع أسئلة الأداة */
  faqs?: SeoFaq[];
}

/** خريطة لغة → محتوى */
export type ToolSeoMap = Partial<Record<SeoLang, ToolSeoEntry>>;

/** عنقود محتوى: slug الأداة → خريطة اللغات */
export type ToolSeoCluster = Record<string, ToolSeoMap>;
