import type { ToolSeoMap } from "./types";

/**
 * Batch F — qibla-camera body content. Six ordered content sections per
 * language, focused on the camera/AR implementation, calibration, sensor
 * quality and privacy. The bearing maths and magnetic declination are owned
 * by qibla-direction and are deliberately not repeated here.
 */
export const batchF: Record<string, ToolSeoMap> = {
  "qibla-camera": {
    ar: {
      headings: [
        {
          h: "كيف يرسم الواقع المعزز السهم فوق الكاميرا؟",
          p: [
            "تعرض الأداة صورة الكاميرا الخلفية على كامل الشاشة، ثم ترسم فوقها سهماً ذهبياً وعلامة الكعبة. السهم لا يحرّك الكاميرا ولا يغيّر الصورة؛ هو طبقة رسم منفصلة (canvas) تدور حسب قراءة اتجاه الجهاز، بينما تبقى صورة الكاميرا كما هي. عندما يقترب اتجاه الهاتف من زاوية القبلة تظهر علامة الكعبة في المنتصف. الصورة تُقرأ محلياً من الكاميرا ولا تُرفع إلى خادم. تحتاج الأداة إذن الكاميرا، وعلى iPhone قد تحتاج أيضاً إذن مستشعر الحركة.",
          ],
        },
        {
          h: "معايرة بوصلة الهاتف بحركة الرقم 8",
          p: [
            "ضع الهاتف في يدك بشكل أفقي وحرّكه في الهواء على شكل رقم 8 لعدة ثوانٍ. هذه الحركة تساعد نظام الهاتف على إعادة معايرة البوصلة الداخلية والتخلص من قراءات قديمة. لا تحتاج إلى تدوير الهاتف 360 درجة؛ الحركة على شكل 8 كافية. تظهر رسالة المعايرة عندما يرصد النظام اهتزازاً حقيقياً في القراءات، وليس عند ثباتها. ابتعد عن المعادن والأجهزة الكهربائية أثناء المعايرة، وانتظر حتى تتحسن شارة الجودة قبل الاعتماد على السهم.",
          ],
        },
        {
          h: "لماذا تنحرف القراءة أو يقفز السهم؟",
          p: [
            "القفزات المفاجئة غالباً من تداخل مغناطيسي: هيكل معدني، مكيف، سماعة كبيرة، حاسوب، أو غلاف مغناطيسي. قرّب الهاتف من مصدر آخر أو ابتعد متراً عن الجسم المشتبه به. قد يكون السبب أيضاً حساساً ضعيفاً أو قراءة نسبية لا مطلقة؛ في هذه الحالة تظهر شارة «تقريبي» حتى لو كانت القراءة ثابتة. الحركة السريعة أو إمالة الهاتف تغيّر القراءة أيضاً. ثبّت الهاتف أفقياً، حرّكه ببطء، وأعد المعايرة إذا استمر الانحراف.",
          ],
        },
        {
          h: "جودة الحساس وشارة تقريبي/جيد/ممتاز",
          p: [
            "الشارة تلخص ثقة الأداة في القراءة، وليست حكماً على صحة الاتجاه. «لا يوجد مستشعر» تعني أن الهاتف لا يوفّر قراءة اتجاه. «تقريبي» تعني أن المتصفح لا يوفّر اتجاهاً مطلقاً، وقد تكون القراءة نسبية. «جودة منخفضة» تعني ثقة أقل من 0.5، و«جيد» من 0.5 إلى أقل من 0.8، و«ممتاز» 0.8 فأكثر. تُحسب الثقة من اختلاف القراءات المتتالية خلال نافذة من 30 قراءة، وتُدمج معها دقة بوصلة iOS عندما تتوفر. الشارة إرشادية: أعد التحقق في مكان آخر إن كانت منخفضة.",
          ],
        },
        {
          h: "متى تتفوق الكاميرا على الزاوية الرقمية؟",
          p: [
            "الكاميرا تفيد عندما يكون تحويل رقم إلى اتجاه صعباً: غرفة صغيرة، مكتب، أو مكان لا توجد فيه بوصلة منفصلة. ترى السهم فوق ما أمامك، فتحاذي الهاتف مع الجدار أو الباب بدلاً من تقدير زاوية. تفيد أيضاً عندما تريد أن يشاركك شخص آخر الشاشة. لكنها لا تحسّن الحساس ولا تعوّض ضعفه؛ إن كانت الشارة «تقريبي» أو «جودة منخفضة» فالأفضل الجمع بين الزاوية الرقمية وبوصلة عادية. الكاميرا تعرض الاتجاه، ولا تصنع قراءة أدق.",
          ],
        },
        {
          h: "بدون حساس اتجاه — والخصوصية",
          p: [
            "إذا لم يجد المتصفح حساس اتجاه خلال نحو 4 ثوانٍ، تظهر شارة «لا يوجد مستشعر» وتعرض الأداة الزاوية الرقمية فقط؛ استخدم بوصلة عادية لمحاذاة الاتجاه. صورة الكاميرا وحدها لا تستطيع تحديد الشمال. الخصوصية: الموقع يُحفظ في متصفحك فقط، ونسخة GPS تُقرّب إلى 0.1 درجة (نحو 11 كم)، وتُحذف بعد 30 يوماً. يمكنك إيقاف الحفظ أو مسح الموقع من داخل الأداة. لا تُرسل صورة الكاميرا أو الموقع إلى أي خادم.",
          ],
        },
      ],
      faqs: [],
    },
    en: {
      headings: [
        {
          h: "How the AR overlay draws the direction over the camera",
          p: [
            "The tool shows the rear camera feed full-screen and draws a gold arrow and a Kaaba marker on top. The arrow does not move the camera or alter the image; it is a separate canvas layer that rotates with the device heading while the camera frame stays unchanged. When the phone heading approaches the Qibla bearing, the Kaaba marker appears in the centre. The camera frame is read locally and is never uploaded. The tool needs camera permission, and on iPhone it may also need motion-sensor permission.",
          ],
        },
        {
          h: "Calibrating the phone compass with a figure-eight",
          p: [
            "Hold the phone flat and move it through a figure-eight in the air for a few seconds. That motion helps the phone's operating system recalibrate the internal compass and discard stale readings. You do not need to spin the phone through a full 360°; the figure-eight is enough. The calibration prompt appears when the system detects real jitter in the readings, not when the reading is merely stable. Stay away from metal and electrical equipment while calibrating, and wait for the quality badge to improve before relying on the arrow.",
          ],
        },
        {
          h: "Why the reading drifts or the arrow jumps",
          p: [
            "Sudden jumps usually come from magnetic interference: a metal frame, air conditioner, large speaker, laptop, or magnetic case. Move the phone away from the suspected object, or step a metre back. The cause can also be a low-quality sensor or a relative rather than absolute heading; in that case the badge shows “Approximate” even when the reading is steady. Fast movement or tilting the phone also changes the reading. Hold the phone flat, move slowly, and recalibrate if the drift continues.",
          ],
        },
        {
          h: "Sensor quality and the Approximate/Good/Excellent badge",
          p: [
            "The badge summarises the tool's confidence in the reading; it is not a verdict on whether the direction is correct. “No sensor” means the phone provides no heading at all. “Approximate” means the browser provides no absolute heading, so the reading may be relative. “Low quality” means confidence below 0.5, “Good” is 0.5 to below 0.8, and “Excellent” is 0.8 or higher. Confidence is calculated from the difference between consecutive readings over a 30-reading window, blended with iOS compass accuracy when available. Treat the badge as a guide: recheck in another spot if it is low.",
          ],
        },
        {
          h: "When camera guidance beats a numeric bearing",
          p: [
            "The camera helps when translating a number into a direction is awkward: a small room, an office, or a place where you do not have a separate compass. You see the arrow over what is in front of you and align the phone with a wall or door instead of estimating an angle. It also helps when you want another person to see the same screen. But it does not improve the sensor or compensate for a weak one; if the badge says “Approximate” or “Low quality”, combine the numeric bearing with a physical compass. The camera visualises the direction; it does not make the reading more precise.",
          ],
        },
        {
          h: "No orientation sensor — and privacy",
          p: [
            "If the browser finds no orientation sensor within about four seconds, the page shows the “No sensor” badge and falls back to the numeric bearing only; use a physical compass to align. The camera feed alone cannot establish north. Privacy: your location is stored only in your browser, a GPS copy is rounded to 0.1° (about 11 km), and it is deleted after 30 days. You can turn saving off or clear the saved location from inside the tool. The camera frame and location are not sent to any server.",
          ],
        },
      ],
      faqs: [],
    },
  },
};
