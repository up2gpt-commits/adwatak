export type TypingLang = "ar" | "en";

export const SAMPLE_TEXTS = [
  {
    ar: "العلم نور والجهل ظلام، والعلماء ورثة الأنبياء. يرفع الله الذين آمنوا منكم والذين أوتوا العلم درجات. والتعليم هو أقوى سلاح يمكنك استخدامه لتغيير العالم.",
    en: "Science is light and ignorance is darkness. Scholars are the heirs of prophets. God will raise those who believe among you and those who have been given knowledge. Education is the most powerful weapon to change the world.",
  },
  {
    ar: "التكنولوجيا تغير حياتنا كل يوم. الذكاء الاصطناعي والتعلم الآلي يصبحان جزءاً من روتيننا اليومي. المواقع والأدوات الذكية تساعدنا على الإنجاز بشكل أسرع وأفضل.",
    en: "Technology changes our lives every day. Artificial intelligence and machine learning are becoming part of our daily routine. Smart websites and tools help us achieve more faster and better.",
  },
  {
    ar: "في عالم التسويق الرقمي، المحتوى هو الملك. كتابة محتوى SEO متوافق مع محركات البحث يساعد في ظهور موقعك في النتائج الأولى. التركيز على جودة المحتوى يزيد الزوار والتحويلات.",
    en: "In digital marketing, content is king. Writing SEO-friendly content helps your website appear in top search results. Focusing on content quality increases visitors and conversions.",
  },
  {
    ar: "النجاح ليس محطة وصول بل رحلة مستمرة. التعلم المستمر وتطوير المهارات هما مفتاح النجاح في العصر الحديث. كل يوم جديد هو فرصة لتعلم شيء جديد وتحسين الذات.",
    en: "Success is not a destination but a continuous journey. Continuous learning and skill development are the keys to success in the modern era. Every new day is an opportunity to learn something new.",
  },
  {
    ar: "البرمجة هي لغة المستقبل. تعلم البرمجة يفتح لك أبواباً لا حصر لها في سوق العمل. من تطوير المواقع إلى الذكاء الاصطناعي، المبرمجون هم مهندسو المستقبل.",
    en: "Programming is the language of the future. Learning programming opens countless doors in the job market. From web development to AI, programmers are the engineers of the future.",
  },
];

export interface TypingResult {
  wpm: number;
  accuracy: number;
  cpm: number;
}

export function calculateTypingResult(input: string, sampleText: string): TypingResult {
  const typedChars = input.length;
  let correct = 0;
  for (let i = 0; i < Math.min(typedChars, sampleText.length); i++) {
    if (input[i] === sampleText[i]) correct++;
  }
  const cpm = typedChars;
  const wpm = Math.round(cpm / 5);
  const accuracy = typedChars > 0 ? Math.round((correct / cpm) * 100) : 0;
  return { wpm, accuracy, cpm };
}
