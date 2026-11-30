import type { ToolSeoCluster } from "./types";

/**
 * إضافات محتوى للأدوات الرقيقة (أقل من 500 كلمة) — تُلحق بأقسام H2 الموجودة.
 * الهدف: صفحة الأداة تشرح الاستخدام وحدوده وأخطاءه الشائعة، لا أن تكرر وصف الأداة.
 */
export const extra4: ToolSeoCluster = {
  "stopwatch": {
    ar: {
      headings: [
        {
          h: "متى تحتاج ساعة إيقاف ومتى لا تكفي",
          p: [
            "ساعة الإيقاف مناسبة عندما تريد قياس مدة حدث يبدأ وينتهي أمامك: عدّ تمارين، زمن طبخة، مدة مذاكرة، أو سرعة إنجاز مهمة متكررة. لأنها تعمل داخل المتصفح فلا تحتاج تثبيتًا، وهذا مفيد على أجهزة العمل أو المكتبات العامة.",
            "لكنها لا تكفي إذا احتجت قياسًا رسميًا في مسابقة أو تجربة علمية: مؤقت المتصفح قد يتأخر في التبويبات الخلفية، وقد يغلق النظام الصفحة لتوفير الذاكرة. للقياسات الحساسة استخدم جهاز توقيت مخصصًا.",
            "لا تعتمد عليها أيضًا في قياس مدة طويلة تمتد ساعات مع إغلاق الشاشة؛ الأفضل مؤقت يعمل في الخلفية أو تطبيق مخصص يحفظ الحالة بعد إعادة التشغيل.",
          ],
        },
        {
          h: "طريقة قراءة اللفات بشكل صحيح",
          p: [
            "كل ضغطة على «لفة» تسجّل الفرق بين الوقت الحالي ووقت آخر لفة، وليس الزمن الكلي. لهذا مجموع أزمنة اللفات يساوي الزمن الكلي تقريبًا، ولو جمعتها بنفسك يجب أن تتقارب مع العداد الكبير.",
            "في التمارين المتقطعة استخدم اللفة لتسجيل كل شوط، واكتب النتيجة على ورقة أو صورة شاشة قبل إعادة الضبط. إعادة تحميل الصفحة تمسح القائمة بالكامل، لأن الحفظ محلي في الجلسة فقط.",
          ],
        },
      ],
    },
  },
  "bio-generator": {
    ar: {
      headings: [
        {
          h: "كيف تكتب بايو يخدم حسابك",
          p: [
            "البايو الجيد يجيب على سؤالين في أقل من عشر ثوانٍ: من أنت؟ وماذا سيجد المتابع عندك؟ لذلك ضع الفائدة أولًا ثم الهوية، واذكر مجالًا محددًا بدل عبارة عامة مثل «أحب الحياة».",
            "أضف دعوة واحدة واضحة للفعل: متابعة، رابط، أو طلب خدمة. أكثر من دعوة في مساحة صغيرة يشتت القارئ ويقلل نسبة الضغط.",
            "المولّد هنا يقترح صياغات مبدئية حسب المجال والنبرة، لكن راجع النتيجة دائمًا: أي عبارة مبالغ فيها أو وعد لا تستطيع الوفاء به ستؤذيك أكثر من نص بسيط صادق.",
          ],
        },
        {
          h: "أخطاء تُضعف البايو",
          p: [
            "من الأخطاء الشائعة حشو كلمات مفتاحية غير مقروءة، أو استخدام رموز كثيرة تستهلك المساحة دون معنى، أو كتابة بريد إلكتروني طويل بدل رابط قصير.",
            "خطأ آخر هو تجاهل حدود المنصة: بعض الحسابات تسمح بعدد أحرف أقل، والفاصل بين السطور قد يقطع النص في تطبيق الجوال وإن ظهر كاملًا على المتصفح. اختبر البايو على الهاتف قبل النشر.",
          ],
        },
      ],
    },
  },
  "name-generator": {
    ar: {
      headings: [
        {
          h: "اختيار اسم مشروع أو حساب: المعايير العملية",
          p: [
            "الاسم الجيد سهل النطق، سهل الكتابة، وقابل للتذكر بعد سماعه مرة واحدة. جرّب أن تقوله في مكالمة دون تهجئة؛ إذا احتجت إلى «س» أم «ص» فكل حرف إضافي يقلل فرص تذكره.",
            "افحص توفر الاسم قبل أن تتعلق به: النطاق، اسم المستخدم في المنصات، والعلامة التجارية المسجلة في بلدك. وكيل النطاقات قد يقترح بديلًا قصيرًا مشابهًا بدل اسم طويل بشرطتين.",
            "المولّد هنا يقدّم أفكارًا للبدء فقط. النتيجة تحتاج تحققًا بشريًا: بعض المقترحات قد تشبه أسماء قائمة أو تحمل معنى غير مقصود في لهجة أخرى.",
          ],
        },
        {
          h: "أخطاء في تسمية المنتجات",
          p: [
            "الاسم الوصفي البحت مثل «أدوات تحويل الملفات السريعة» يسهل فهمه لكنه صعب التمييز والحماية. والاسم الغامض تمامًا يترك المستخدم بلا فكرة عن المجال.",
            "الحل الوسط: اسم قصير مميز + سطر توضيحي تحته. وابتعد عن الأرقام والسنوات داخل الاسم إن كنت تنوي استخدامه سنوات؛ «2026» تصبح عبئًا في 2027.",
          ],
        },
      ],
    },
  },
  "paraphrasing-tool": {
    en: {
      headings: [
        {
          h: "When paraphrasing helps and when it damages the text",
          p: [
            "Paraphrasing is useful when the meaning is right but the wording is clumsy, repeated, or too informal for the audience. It is not useful when the original is a quotation, a legal clause, or a technical definition where every word carries weight — rewriting those changes the meaning, not just the style.",
            "A reliable rule: paraphrase your own drafts, quote other people's words. If you rewrite a source and publish it as your own without attribution, that is plagiarism even when every sentence differs, because the structure and the ideas are still the source's.",
          ],
        },
        {
          h: "Reviewing the output in three passes",
          p: [
            "First pass — meaning: read the result next to the original and look for a claim that changed, a number that moved, or a qualifier that disappeared. Words like \"may\", \"only\", and \"unless\" are the first casualties of automatic rewriting and the most expensive ones to lose.",
            "Second pass — facts: check names, dates, figures, and citations character by character. A model can silently swap a year or a currency while the sentence still reads perfectly.",
            "Third pass — voice: the result should still sound like you. If every sentence has the same rhythm and the same connector, readers notice and trust the text less.",
          ],
        },
        {
          h: "What this tool does not do",
          p: [
            "It does not check facts, verify sources, or detect plagiarism. It does not guarantee that the output passes an academic integrity check — it is a writing aid, not an exemption from citation.",
            "It also does not preserve formatting: tables, footnotes, and code blocks should be handled manually. For long documents, paraphrase section by section rather than pasting everything at once, so a single error does not spread through the page.",
          ],
        },
      ],
    },
  },
  "pdf-splitter": {
    en: {
      headings: [
        {
          h: "Splitting a PDF without losing quality",
          p: [
            "Splitting copies pages out of the original file without re-compressing them. Text stays selectable, images keep their resolution, and bookmarks are preserved for the pages you extract. What you lose is anything tied to the document as a whole, such as a digital signature that covers the full file.",
            "If a contract is signed, split a copy for reference only — a valid signature covers the exact bytes that were signed, and any extracted file is a new document that no longer carries it. Keep the signed original untouched.",
          ],
        },
        {
          h: "Common uses and practical limits",
          p: [
            "Typical uses: extracting a single chapter for a colleague, separating scanned invoices, removing blank pages before printing, or sending only the pages a form asks for. All of these happen in your browser, so the file never leaves your device.",
            "The practical limit is memory. Very large files — several hundred megabytes or thousands of pages — may exhaust browser memory on a phone. In that case split on a desktop, or work on smaller ranges at a time.",
          ],
        },
      ],
    },
  },
  "encryption-tool": {
    en: {
      headings: [
        {
          h: "What this encryption does — and what it does not",
          p: [
            "The tool encrypts text with a password so that it can be stored or sent without being readable. The output is only as strong as the password: a short, common password can be guessed quickly no matter how strong the cipher is, and a password you forget means the text cannot be recovered — there is no reset.",
            "Encryption protects confidentiality, not authenticity. It does not prove who sent the message, and it does not stop someone from modifying the ciphertext in transit. If you need both secrecy and proof of origin, use a tool designed for signed messages.",
          ],
        },
        {
          h: "Handling the password safely",
          p: [
            "Share the password through a different channel than the encrypted text — a phone call or an in-person conversation, never the same email or chat. If both travel together, the encryption adds nothing.",
            "For anything long-lived, keep the plaintext in a safe place before encrypting. Losing the password, or forgetting which password was used for which message, is the most common way people lock themselves out of their own data.",
          ],
        },
      ],
    },
  },
  "encoder": {
    en: {
      headings: [
        {
          h: "Encoding versus encryption",
          p: [
            "Encoding converts data into a different representation so it can travel through a system that expects text — Base64 is the everyday example. Anyone can decode it in seconds. It hides nothing; it only makes binary data readable by text-based protocols.",
            "Encryption, by contrast, requires a key and is designed so that nobody without the key can read the content. Using encoding where encryption is needed is a common and serious mistake: it looks scrambled, so people assume it is protected.",
          ],
        },
        {
          h: "Where you will actually meet these formats",
          p: [
            "Base64 appears in email attachments, data URLs in web pages, and API tokens. URL encoding appears in every query string with spaces or Arabic characters. HTML entities appear when text must be displayed literally rather than parsed as markup.",
            "When a value looks broken — a truncated token, a link with %20 instead of a space, or a field showing &amp; instead of & — the fix is usually to check the encoding layer, not to retype the value. Decode it, read it, and only then re-encode if needed.",
          ],
        },
      ],
    },
  },
};
