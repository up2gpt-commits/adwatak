import type { ToolSeoMap } from "./types";

/**
 * Batch G — qibla-direction parity. Six English H2s mirror the six Arabic
 * body H2s in order. This page owns the bearing maths, magnetic vs true north
 * and city angles; the camera page deliberately does not repeat this material.
 */
export const batchG: Record<string, ToolSeoMap> = {
  "qibla-direction": {
    ar: {
      headings: [
        {
          h: "اتجاه القبلة من مدينتك بالدرجات",
          p: [
            "يُحسب اتجاه القبلة من الفرق الزاوي بين موقعك وبين إحداثيات الكعبة (خط طول 39.8262 شرقًا وخط عرض 21.4225 شمالًا)، والنتيجة زاوية تُقاس من الشمال الحقيقي باتجاه عقارب الساعة: القاهرة نحو 136 درجة (جنوب شرق)، الرياض نحو 245 (جنوب غرب قليلًا)، الدار البيضاء نحو 92 (شرق)، إستانبول ودول الشمال زوايا أكثر انحرافًا نحو الجنوب الشرقي.",
            "الفروق بين المدن كبيرة، فمن يعتمد زاوية مدينة أخرى يصلي في اتجاه آخر فعليًا. مع الزوايا الصغيرة تنشأ أخطاء أكبر: في السعودية القبلة قريبة من الجنوب الغربي فتظهر الأخطاء واضحة، وفي الخليج تحتاج دقة درجة واحدة تقريبًا لتبقى في نطاق اتجاه الكعبة.",
          ],
        },
        {
          h: "طريقة تحديد القبلة بدون إنترنت",
          p: [
            "أسهل طريقة من دون أدوات: انظر بوصلة الهاتف أو بوصلة عادية وحدد الشمال الحقيقي، ثم أدر الجهاز بمقدار الزاوية التي أعطتها الحاسبة. مهم جدًا أن تفرّق بين الشمال المغناطيسي والشمال الحقيقي، فالفرق بينهما يصل في مصر إلى نحو 4 درجات وفي أوروبا إلى أكثر من 8، وهذه الدرجات تنقل الاتجاه إلى مسار بعيد.",
            "البديل العملي: ظهرًا الشمس قريبة من الجنوب في أغلب أوقات السنة في المنطقة العربية، فالوجه المقابل للشمس ظهرًا هو الشمال تقريبًا؛ تصلح هذه الطريقة للاستدلال لا لضبط دقيق. وللضبط الدقيق استخدم تطبيقًا حسّاسًا يُظهر انحراف الجهاز، واحتفظ بالتطبيق مفتوحًا في يد واحدة دون حركة وضعه على سطح مستو.",
          ],
        },
        {
          h: "الدقة المطلوبة والمسافة إلى الكعبة",
          p: [
            "عند الصلاة كفاك أن تكون في نطاق اتجاه الكعبة ولو بدرجات قليلة، لأن الكعبة بعيدة جدًا عنك: المسافة من القاهرة نحو 1300 كم، ومن الدار البيضاء نحو 5800 كم، ومن إستانبول نحو 2400 كم. عند هذه المسافات يكون الخطأ التشغيلي بالدرجات ضئيلاً مقارنة بعدم التحقق من الاتجاه أصلًا.",
            "لكن الاستقامة نحو القبلة تعتمد على الدقة العملية: في المسجد يعتمد على محراب الجامع. في الفندق أو المكتب اسأل موظفي الاستقبال أو ابحث عن سهم القبلة في الغرفة. في السيارة أو الطريق يمكنك الاستدلال بالاتجاه العام ثم ضبط الوضع عند الصلاة.",
            "من الخطأ الشائع الاعتماد على بوصلة الجهاز بعد استعماله قرب المعادن أو المغناطيس أو الجهاز على سطح مائل، فقراءتها تنحرف. قِف في مكان مفتوح بعيدًا عن السيارات وحديد المباني أو احمل جهازًا آخر للتأكد.",
          ],
        },
        {
          h: "اتجاه القبلة بالبوصلة — هاتفك وحساساته",
          p: [
            "اتجاه القبلة بالبوصلة يعتمد على معطيات مختلفة عن الحساب الفلكي: القبلة تُحدَّد حسابيًا بالدائرة القوسية العظمى بين موقعك وموقع الكعبة، أي دائرة تبين أقصر مسار على سطح الكرة الأرضية، لا بالخط المستقيم على الخريطة. القيمة الناتجة تختلف باختلاف موقعك بينما الكعبة ثابتة عند 21.4225 شمالًا و39.8262 شرقًا.",
            "أما اتجاه القبلة بالبوصلة الهاتف فيضيف خطأ إضافيًا محتملًا: حساس المغناطيسية يقرأ شمالًا مغناطيسيًا لا شمالًا جغرافيًا، والفرق بينهما هو الانحراف المغناطيسي الذي يختلف باختلاف المنطقة والزمان. تطبيق جيد يعدل هذا الفرق تلقائيًا، وتطبيق رديء يعرض زاوية خاطئة بفارق درجات قد تصل لأكثر من خمس درجات في مناطق محددة.",
            "للتثبيت: لا تقف قرب معدن أو ماكينة أو هيكل حديدي عند الاستعمال، ولا تضع الجوال على سطح معدني، وقارن أولًا مع محراب مسجد أو اتجاه معروف لديك. بعد هذه الخطوات يكون الفارق في حدود المقبول عمليًا.",
          ],
        },
        {
          h: "بيجوجل من الموقع: اتجاه القبلة جوجل واتجاه القبلة لكل مدينة",
          p: [
            "بحث اتجاه القبلة جوجل واسع لأن الناس تريد مصدرًا لا تشك فيه، ولذلك الطريقة الأسهل: خذ إحداثيات موقعك من خرائط جوجل، ثم استخدم حاسبة تحوّل الإحداثيات إلى زاوية. هذه الطريقة مستقلة عن أي حساس أو تطبيق، فتعطيك الدرجة الصحيحة التي لا تتغير، وتضع الهاتف في أي وضع ولا يتأثر.",
            "للمدن الكبرى يوجد نمط ثابت: الاتجاه القاهرة مثلًا في حدود 136 درجة من الشمال باتجاه عقارب الساعة، وهي زاوية الجنوب الشرقي. وفي مدن الغرب العربي: الجنوب الشرقي أيضًا لكن بزوايا مختلفة. الأفضل هو استخدام الأداة بموقعك الحالي بدل حفظ رقم لمدينة قد تسافر منها.",
            "أما اتجاه القبلة للصلاة فيحتاج خطوتين لا خطوة: تحديد الزاوية أولًا، ثم التأكد من الجسم الذي تتحرك فيه. المصلى في فندق أو في بيت غير مصلَّى قد لا يوافق الزاوية، فاستخدم الأداة لتحديد الاتجاه ثم اجتهد، فالكعبة عظيمة ويصعب الخطأ فيها إلّا بفارق كبير.",
          ],
        },
        {
          h: "اتجاه القبلة القاهرة والمدن الكبرى — كم درجة من الشمال؟",
          p: [
            "تختلف زاوية القبلة من مدينة لأخرى لأنها زاوية الدائرة العظمى نحو الكعبة لا زاوية ثابتة: اتجاه القبلة القاهرة يقارب 136 درجة من الشمال، واتجاه القبلة من الرياض نحو 245 درجة، ومن جاكرتا نحو 295 درجة.",
            "ولهذا لا يصح نسخ رقم زاوية مدينة إلى مدينة أخرى، ولو كانت المسافة بينهما مئة كيلومتر فقط.",
          ],
        },
      ],
      faqs: [],
    },
    en: {
      headings: [
        {
          h: "Qibla direction from your city in degrees",
          p: [
            "The Qibla direction is calculated from the angular difference between your location and the Kaaba coordinates (longitude 39.8262°E, latitude 21.4225°N). The result is an angle measured clockwise from true north: Cairo about 136° (southeast), Riyadh about 245° (slightly southwest), Casablanca about 92° (east), and Istanbul and northern countries at angles further toward the southeast.",
            "The differences between cities are large, so using another city's angle puts you in a different direction. Small angles produce larger errors: in Saudi Arabia the Qibla is close to southwest, so errors are visible, and in the Gulf you need about one degree of accuracy to stay within the Kaaba's direction.",
          ],
        },
        {
          h: "Finding the Qibla without internet",
          p: [
            "The easiest method without tools: look at the phone compass or a regular compass and identify true north, then rotate the device by the angle the calculator gives. It is very important to distinguish magnetic north from true north; the difference reaches about 4° in Egypt and more than 8° in Europe, and those degrees move the direction far.",
            "A practical alternative: at noon the sun is close to the south in most of the year in the Arab region, so the direction opposite the sun at noon is roughly north. This is for indication, not precise setting. For precise setting, use a sensitive app that shows device deviation, and keep the app open in one hand without moving, placed on a flat surface.",
          ],
        },
        {
          h: "Required accuracy and the distance to the Kaaba",
          p: [
            "When praying, it is enough to be within the Kaaba's direction even by a few degrees, because the Kaaba is very far from you: about 1,300 km from Cairo, about 5,800 km from Casablanca, and about 2,400 km from Istanbul. At these distances, the operational error in degrees is small compared with not checking the direction at all.",
            "But alignment toward the Qibla depends on practical accuracy: in the mosque, follow the mihrab line. In a hotel or office, ask reception or look for the Qibla arrow in the room. In a car or on the road, use the general direction and then adjust when you pray.",
            "A common mistake is relying on the phone compass after using it near metal, magnets, or on a sloped surface; its reading deviates. Stand in an open place away from cars and building steel, or use another device to confirm.",
          ],
        },
        {
          h: "Qibla by compass — your phone and its sensors",
          p: [
            "Qibla by compass depends on different inputs from the astronomical calculation: the Qibla is determined mathematically by the great-circle arc between your location and the Kaaba, the shortest path on the Earth's surface, not a straight line on the map. The resulting value changes with your location while the Kaaba is fixed at 21.4225°N and 39.8262°E.",
            "The phone compass adds a possible extra error: the magnetic sensor reads magnetic north, not geographic north, and the difference is magnetic declination, which varies by region and time. A good app corrects this difference automatically; a poor app shows a wrong angle by several degrees, reaching more than five degrees in some regions.",
            "To stabilise: do not stand near metal, a machine or a steel structure while using it; do not place the phone on a metal surface; and first compare with a mosque mihrab or a known direction. After these steps the difference is within practically acceptable limits.",
          ],
        },
        {
          h: "Google Maps and Google Qibla — direction for every city",
          p: [
            "Searches for Google Qibla are widespread because people want a source they do not doubt, so the easiest method is: take your location coordinates from Google Maps, then use a calculator that converts coordinates into an angle. This method is independent of any sensor or app, so it gives the correct degree that does not change, and you can hold the phone in any position without affecting it.",
            "For major cities there is a stable pattern: Cairo's direction is about 136° from north clockwise, a southeast angle. In western Arab cities it is also southeast but with different angles. It is better to use the tool with your current location instead of memorising a number for a city you may travel from.",
            "Qibla for prayer needs two steps, not one: determine the angle first, then verify the object you are in. A prayer space in a hotel, or a house not built for prayer, may not match the angle, so use the tool to determine the direction and then do your best; the Kaaba is great and it is difficult to err in it except by a large difference.",
          ],
        },
        {
          h: "Qibla from Cairo and major cities — how many degrees from north?",
          p: [
            "The Qibla angle differs from city to city because it is the great-circle angle toward the Kaaba, not a fixed angle: Cairo is about 136° from north, Riyadh about 245°, and Jakarta about 295°.",
            "Therefore you cannot copy one city's angle to another, even if the distance between them is only one hundred kilometres.",
          ],
        },
      ],
      faqs: [],
    },
  },
};
