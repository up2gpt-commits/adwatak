import type { ToolSeoMap } from "./types";

/**
 * محتوى SEO عميق إضافي — دفعة توسيع الصفحات الرقيقة (أقسام H2 أصلية لكل أداة/لغة).
 * يُدمج في السجل الرئيسي بعد `extra` (index.ts).
 */
export const extra2: Record<string, ToolSeoMap> = {
  "ai-essay-writer": {
    ar: { headings: [
      {
        h: "كيف تعمل أداة كتابة المقالات بالذكاء الاصطناعي",
        p: [
          "تعتمد الأداة على نموذج لغوي كبير يحلّل الموضوع الذي تكتبه، ثم يبني هيكلاً منطقياً يضم مقدمة وعرضاً وخاتمة قبل أن يصوغ الفقرات. تكتب عنواناً واضحاً والأسئلة التي تريد الإجابة عنها، وتختار اللغة والنبرة المناسبة، فتحصل على مسودة متكاملة قابلة للتحرير. تعامل مع المخرجات كنقطة انطلاق لا كنص نهائي، لأن جودة المقال تتحسن كثيراً عندما تضيف أمثلة وأرقاماً من مصادرك الخاصة. ويمكنك تحديد طول تقريبي بالكلمات، فتتسع المسودة لثلاث نقاط أو خمس بحسب طلبك.",
          "الواجهة بسيطة: خانة للموضوع أو السؤال، وخيار للغة عربية أو إنجليزية، وتحديد لطول المقال ومستوى الرسمية. بعد الضغط على زر التوليد يظهر النص في لوحة يمكن نسخها بسهولة. اقرأ المخطط العام أولاً وتأكد من أن كل فقرة تخدم الفكرة الرئيسية، ثم راجع الأسماء والأرقام، فالأداة لا تسحب مصادر حقيقية وتحتاج كل حقيقة إلى تحقق مستقل قبل التسليم. واحتفظ بنسخة من الطلب نفسه إن أردت إعادة التوليد بنبرة أو طول مختلف للمقارنة.",
        ],
      },
      {
        h: "تدقيق المسودة وإضافة المصادر والاستشهادات",
        p: [
          "لتجعل الناتج أقوى اكتب جملة الأطروحة بنفسك وضعها في الطلب، وحدد ثلاث نقاط رئيسية، واطلب مقدمة تشد القارئ وخاتمة تلخّص دون تكرار. بعد التوليد أعد صياغة الجمل الطويلة وكسّرها، وأضف روابط الانتقال بين الفقرات، وراجع القواعد والإملاء والتناسق الزمني لأن النموذج قد يخلط بين صيغ الفعل. اقرأ النص بصوت مرتفع لترصد التكرار، ثم احذف العبارات الحشوية واستبدل الكلمات العامة بأمثلة محددة من مجالك. وحاذر من الجمل التي تبدو بليغة لكنها لا تحمل معنى واضحاً، فهي أول ما يجب حذفه.",
          "الاستشهادات هي موطن الضعف الأكبر: فقد يصوغ النموذج جملاً تبدو كأنها نقل عن مصدر معروف دون وجود مصدر فعلي، لذلك لا تعتمد على مرجع لم تفتحه وتقرأه، وأضف المراجع بنفسك من مكتبة أو قاعدة بيانات موثوقة. استخدم الأداة لتوليد الأفكار وبناء الهيكل وصياغة مسودة أولى، وإن احتجت بحثاً موثقاً أو تدقيقاً لغوياً فاجمع بينها وبين مصادرك وأداتك المتخصصة. وثّق كل مصدر برابط أو رقم صفحة، ولا تنسَ توثيق الأفكار التي أعدت صياغتها بلفظك.",
        ],
      },
    ] },
    fr: { headings: [
      {
        h: "Comment l'IA construit un plan de dissertation",
        p: [
          "Lorsque vous saisissez un sujet et choisissez un type comme argumentatif, descriptif ou persuasif, l'outil commence par dégager une thèse puis répartit les idées en une introduction, deux ou trois parties de développement et une conclusion. La structure suit donc les attentes scolaires classiques, avec annonce du plan en fin d'introduction et reprise de l'argument principal dans la conclusion, ce qui vous évite de repartir d'une page blanche.",
          "Le résultat dépend fortement de la précision de votre consigne. Un sujet vague produit un texte générique, tandis qu'une demande qui précise le nombre de parties, le public visé, le ton et les sources attendues oriente nettement mieux la rédaction. Ajoutez donc vos propres éléments de contexte, quelques exemples concrets et une question directrice : l'outil s'en sert comme points d'appui pour enchaîner les paragraphes de manière cohérente.",
        ],
      },
      {
        h: "Limites du texte généré et relecture obligatoire",
        p: [
          "Un texte produit par une IA reste une aide à la rédaction et non une source vérifiée. Il peut citer une loi, une date ou un auteur qui n'existent pas, attribuer une idée au mauvais penseur ou généraliser à l'excès. Vous devez donc confronter chaque affirmation à vos cours, à vos manuels ou à des sources fiables avant de rendre le travail, et reformuler les passages qui sonnent creux pour y mettre votre propre analyse.",
          "Servez-vous de l'outil pour franchir le blocage de la première page, produire un brouillon rapide ou tester plusieurs angles sur un même sujet. Pour un devoir noté, un mémoire ou un article publié, faites ensuite relire votre version par une personne de confiance et vérifiez le respect du règlement de votre établissement. Si votre besoin est plutôt de corriger la grammaire, de reformuler une phrase ou de résumer un texte existant, un correcteur ou un résumeur sera plus adapté qu'un générateur complet.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Cara kerja penulis esai AI dan strukturnya",
        p: [
          "Penulis esai ini menyusun draf terstruktur berdasarkan topik dan jenis esai yang kamu pilih. Setiap jenis punya pola berbeda: argumentatif menonjolkan tesis dan bantahan, ekspositori menjelaskan tanpa berpihak, naratif menyusun rangkaian peristiwa, deskriptif melukiskan objek, sedangkan persuasif mengajak pembaca. Masukkan topik yang cukup spesifik agar arah tulisan tidak melebar, lalu pilih jenis yang paling sesuai dengan tujuanmu. Semakin rinci topik yang kamu berikan, semakin terarah pula isi yang dihasilkan.",
          "Hasilnya berupa pendahuluan dengan latar dan tesis, beberapa paragraf isi dengan pokok bahasan dan penjelas, lalu kesimpulan yang menegaskan kembali gagasan utama. Susunan ini mencerminkan kerangka esai standar yang diajarkan di sekolah dan kampus, sehingga bisa dipakai sebagai titik awal sebelum kamu menambahkan contoh, data, atau argumen sendiri yang lebih khas. Karena itu, selalu baca ulang seluruh draf untuk memastikan alurnya tetap logis dan tidak mengulang gagasan yang sama dari awal hingga akhir.",
        ],
      },
      {
        h: "Tips memakai hasil esai dengan bijak",
        p: [
          "Anggap keluaran ini sebagai draf, bukan tulisan akhir. Periksa apakah setiap paragraf benar-benar mendukung tesis, ganti klaim umum dengan bukti yang bisa kamu verifikasi, dan sesuaikan gaya bahasa dengan pembaca, entah guru, dosen, atau pembaca blog. Menambahkan pengalaman serta contoh pribadi membuat esai terasa orisinal dan lebih meyakinkan daripada teks seragam buatan mesin. Sebutkan sumber atau laman rujukan bila pembaca mungkin ingin memeriksa sendiri klaim yang kamu tulis.",
          "Perhatikan juga aturan integritas akademik di tempatmu. Banyak institusi mengizinkan bantuan AI untuk mengeksplorasi ide tetapi mewajibkan penulisan akhir dikerjakan sendiri, jadi cek kebijakannya sebelum menyerahkan tugas. Jika kamu hanya butuh bantuan pada bagian tertentu, seperti menyusun kerangka, memperbaiki tata bahasa, atau mempersingkat kalimat, alat khusus itu lebih tepat daripada menghasilkan esai penuh. Akhiri dengan menyunting sendiri setiap kalimat agar suaranya tetap terasa sebagai tulisanmu, bukan keluaran mesin yang seragam.",
        ],
      },
    ] },
  },
  "bio-generator": {
    en: { headings: [
      {
        h: "How a professional bio is structured for social profiles",
        p: [
          "A strong bio answers three questions fast: who you are, what you do, and why someone should follow or hire you. The best ones open with a role or a concrete promise, not a job title alone. A credibility line follows, naming a skill, a niche, or a result you are known for. The closing line gives a reason to act, such as an invitation to connect or a link. Readers skim profiles in seconds, so short sentences and a clear structure beat long paragraphs every time.",
          "Every platform trims text differently. A LinkedIn headline allows 220 characters, an X bio 160, and an Instagram bio 150, so the same words may not fit everywhere. Paste your generated bio into the counter or the platform itself and cut the weakest phrase rather than the most specific one. Keep the role and the differentiator, drop the adjectives. If you write for several networks, keep a long master version and shorten it per site.",
        ],
      },
      {
        h: "Choosing the right bio style and editing the result",
        p: [
          "The generator offers four tones. Professional suits recruiters and business contacts, simple fits personal projects and students, creative leans into voice for designers and writers, and funny works best when your audience already expects humor. Match the tone to who reads the profile, not to your mood that day. You can generate one of each and compare them, since the output appears instantly and costs nothing to discard if it does not land.",
          "To use it, enter your name, profession, and a few skills or interests, then pick a style and copy the result. Treat the text as a first draft: replace vague words like passionate or hardworking with something verifiable, and add a real number only when it is true. This tool writes bios, not resumes; for work history, education, and machine-readable formatting, reach for a dedicated resume or CV builder instead.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Cara menyusun bio profesional yang menarik di media sosial",
        p: [
          "Bio yang baik menjawab tiga hal dengan cepat: siapa Anda, apa yang Anda kerjakan, dan mengapa orang perlu mengikuti atau menyewa Anda. Kalimat pembuka sebaiknya berisi peran atau janji yang konkret, bukan sekadar jabatan. Setelah itu tambahkan satu baris kredibilitas, misalnya bidang, keterampilan, atau hasil yang Anda kuasai. Tutup dengan alasan untuk bertindak, seperti ajakan menghubungi atau tautan. Pembaca hanya menyapu profil dalam hitungan detik, jadi kalimat pendek lebih efektif daripada paragraf panjang.",
          "Setiap platform memotong teks dengan panjang berbeda. Judul profil LinkedIn memberi ruang 220 karakter, bio X 160 karakter, dan bio Instagram 150 karakter, jadi kalimat yang sama belum tentu muat di semua tempat. Setelah menghasilkan bio, tempelkan ke penghitung karakter atau langsung ke platform, lalu potong frasa paling lemah, bukan yang paling spesifik. Pertahankan peran dan pembeda Anda, buang kata sifat berlebihan. Jika aktif di banyak jaringan, simpan satu versi induk yang panjang lalu pendekkan sesuai situs.",
        ],
      },
      {
        h: "Memilih gaya bio dan menyunting hasilnya",
        p: [
          "Pembuat bio menyediakan empat gaya. Profesional cocok untuk perekrut dan kontak bisnis, Sederhana pas untuk proyek pribadi dan pelajar, Kreatif menonjolkan gaya untuk desainer dan penulis, sedangkan Lucu paling berhasil bila audiens Anda memang mengharapkan humor. Pilih gaya berdasarkan siapa yang membaca profil, bukan suasana hati hari itu. Anda bisa membuat satu versi untuk setiap gaya lalu membandingkannya, karena hasilnya muncul seketika dan gratis untuk dibuang.",
          "Cara memakainya sederhana: masukkan nama, profesi, dan beberapa keterampilan atau minat, pilih gaya, lalu salin hasilnya. Perlakukan teks itu sebagai draf awal: ganti kata umum seperti bersemangat atau pekerja keras dengan sesuatu yang bisa dibuktikan, dan tambahkan angka hanya jika benar. Alat ini menulis bio, bukan riwayat hidup; untuk riwayat pekerjaan, pendidikan, dan format yang ramah sistem penyaring otomatis, gunakan pembuat CV khusus.",
        ],
      },
    ] },
  },
  "css-minifier": {
    en: { headings: [
      {
        h: "How CSS Minification Works Under the Hood",
        p: [
          "A CSS minifier strips everything a browser does not need: comments, extra whitespace, newlines, and the final semicolon before each closing brace. It may also shorten hexadecimal colours where the shorthand is mathematically identical, so ffffff becomes fff. It does not rename classes, reorder rules, or merge selectors, because any of those changes could alter the cascade order. Your input is ordinary stylesheet text pasted into the box, and the output is one compact line you can serve directly.",
          "Read the before-and-after byte counts as a rough guide, not a promise. The real saving depends on how comment-heavy and how neatly indented your source was; a file already written on one long line gains almost nothing. Minification never changes how the styles render, so you can compare the two panes character by character. Keep your readable original in version control and minify only the production copy, so you can always reformat later.",
        ],
      },
      {
        h: "When to Format CSS Instead of Minifying It",
        p: [
          "The format button performs the reverse transformation, inserting a newline and consistent indentation after each declaration and brace. This helps when you inherit a stylesheet whose rules all sit on one line, or when you copy CSS from a browser inspector. Formatting is purely cosmetic and safe. It cannot repair a missing brace or a typo, so if the result looks broken the source was already invalid. Review the tidy version, then minify again before deployment.",
          "Reach for the minifier when you want a smaller file for faster transfer; reach for the formatter when you need to read or edit. Neither removes unused selectors, adds vendor prefixes, or checks browser support. For those jobs use a build pipeline such as PostCSS with autoprefixer or a purging step, and run this minifier last so nothing re-expands your work. Remember that gzip and Brotli already shrink repeated text, which is why minification works best alongside server compression rather than instead of it.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Cara kerja minifikasi dan pemformatan CSS",
        p: [
          "Minifikasi membuang spasi, baris baru, komentar, dan titik koma terakhir dalam satu blok, lalu memendekkan nama warna bila memungkinkan. Proses ini tidak mengubah aturan, hanya menghilangkan karakter yang tidak dibutuhkan pengurai. Hasilnya satu baris panjang yang tetap sah dan dibaca peramban dengan cara yang sama persis seperti berkas asli sebelum diringkas. Kode yang lebih pendek berarti byte yang harus diunduh lebih sedikit, dan itu membantu setiap halaman yang memakainya.",
          "Pemformatan melakukan kebalikannya: setiap selektor ditata pada baris sendiri, deklarasi bersarang diberi indentasi, dan komentar yang masih ada dikembalikan. Ini berguna saat menyalin CSS dari beberapa sumber lalu menggabungkannya, atau ketika menelusuri aturan yang saling menimpa. Statistik ukuran sebelum dan sesudah membantu menilai berapa banyak karakter yang benar-benar dihemat tanpa menebak. Jangan mengubah urutan aturan saat merapikan, karena urutan menentukan aturan mana yang menang.",
        ],
      },
      {
        h: "Bagian CSS yang tidak boleh dipadatkan",
        p: [
          "Ada bagian yang rawan. Selektor keturunan yang bergantung pada spasi, nilai dengan satuan bertanda minus, aritmetika calc, nilai font yang terdiri dari banyak kata, dan isi yang memakai tanda kutip semuanya perlu ketelitian. Alat yang benar mempertahankan semua ini, tetapi tetaplah memeriksa hasilnya dengan cepat, terutama bila CSS berasal dari beberapa penulis berbeda atau dari kerangka kerja pihak ketiga. Bila tanda kurung atau tanda kutip tidak seimbang, halaman bisa gagal tampil sama sekali.",
          "Komentar lisensi biasanya justru dipertahankan, jadi jangan heran bila berkas tidak sependek dugaan. Kapan memakai yang mana: minifikasi sebelum dipasang di situs produksi, format saat membaca atau meninjau kode. Keduanya tidak mengubah perilaku halaman, sehingga aman dijalankan bolak-balik. Untuk pemampatan tambahan seperti gzip atau brotli, lakukan setelah minifikasi, bukan sebelumnya. Simpan berkas sumber di sistem kendali versi, lalu hasilkan versi kecil pada tahap perakitan.",
        ],
      },
    ] },
  },
  "date-duration": {
    ar: { headings: [
      {
        h: "كيف تُحسب المدة بين تاريخين بالأيام والأشهر",
        p: [
          "تحسب الأداة الفرق بين تاريخ البداية وتاريخ النهاية عبر تحويل كل تاريخ إلى عدد ثابت من الأيام ثم طرح الأول من الثاني. وتعتمد الأشهر على عدد أيامها الفعلي، فبعضها ثمانية وعشرون أو تسعة وعشرون يومًا وبعضها ثلاثون أو واحد وثلاثون، ولهذا لا تكون مدة الشهر واحدًا دائمًا. ويُراعى في الحساب السنوات الكبيسة التي يصبح فيها فبراير تسعة وعشرين يومًا كل أربع سنوات تقريبًا. وقد يختلف الناتج يومًا واحدًا حسب طريقة العدّ المعتمدة في البلد.",
          "لتقرأ النتيجة بشكل صحيح حدد أولًا هل تريد احتساب يوم البداية والنهاية أم استبعادهما، فالفارق يوم كامل قد يغيّر إجابة سؤال يتعلق بعقد أو موعد. يحوّل الخرج المدة إلى أيام وشهور وسنوات في الوقت نفسه، فمثلًا الفرق بين أول يناير وأول أبريل يظهر نحو تسعين يومًا أي قريبًا من ثلاثة أشهر. اتّفق على قاعدة العدّ قبل الاعتماد على الرقم في أي حساب رسمي.",
        ],
      },
      {
        h: "استخدامات عملية لحاسبة الفرق بين التواريخ",
        p: [
          "أبرز استخداماتها حساب العمر بالسنوات والشهور والأيام، ومتابعة المهل القانونية والمهنية مثل مدة العقد أو فترة السماح. وتفيد في التخطيط لمواعيد المشاريع وحساب الأيام المتبقية لحدث، أو معرفة عدد الأيام المنقضية منذ تاريخ معيّن. كما تنفع في حساب مدة التأمين والاشتراكات التي تُحسب من تاريخ إلى تاريخ، وفي متابعة العدّ التنازلي للمناسبات والأعياد. ويمكن استخدامها أيضًا لمعرفة مدة إقامة أو رحلة عند حساب عدد الليالي.",
          "راعِ أن هذه الحاسبة تقيس الأيام التقويمية لا أيام العمل، فإذا احتجت أيام العمل الفعلية مستبعدًا العطل ونهاية الأسبوع فاستخدم أداة حساب أيام العمل أو أداة إضافة أيام العمل إلى تاريخ. وإذا كان أحد التاريخين في منطقة زمنية مختلفة فاستعن بمحول المنطقة الزمنية أولًا. وأدخل التواريخ بالترتيب نفسه دائمًا لتجنب الخلط بين رقم الشهر ورقم اليوم، وتحقق من السنة قبل الاعتماد على الناتج.",
        ],
      },
    ] },
    tr: { headings: [
      {
        h: "İki tarih arasındaki fark nasıl hesaplanır",
        p: [
          "Araç, seçtiğiniz başlangıç ve bitiş tarihlerini gün farkına çevirirken takvimi esas alır. Önce iki tarih arasındaki gün sayısı sayılır, ardından tam aylar ve tam yıllar ayrıştırılır; artık yıllardaki 29 Şubat gibi ayrıntılar da hesaba katılır. Böylece sonuç yalnızca toplam gün olarak değil, aynı zamanda yıl, ay ve gün bileşenlerine ayrılmış biçimde de görünür. Örneğin 1 Ocak ile 1 Mart arasındaki fark, aradaki ayın uzunluğuna göre 59 ya da 60 gün çıkar.",
          "Farkın hangi günü kapsadığını başlangıç ve bitiş seçimleri belirler. Bir etkinliğin süresini ölçerken genellikle bitiş günü hariç tutulur; oysa bir sözleşmenin kaç gün yürürlükte kaldığını ararken her iki uç gün de sayılır. Bu yüzden aynı iki tarih, sorduğunuz soruya göre bir gün farklı sonuç verebilir ve resmi işlemlerde beklenen kuralı önceden netleştirmeniz gerekir. Saat dilimi yalnızca tarihle birlikte saat girdiğinizde önem kazanır; sadece gün seçtiğinizde sonuç değişmez.",
        ],
      },
      {
        h: "Gün, ay ve yıl farkını doğru yorumlamak",
        p: [
          "Sonuç ekranında gördüğünüz yıl, ay ve gün değerleri birbirinden bağımsız değildir. Örneğin 250 gün, yaklaşık sekiz ay artı birkaç gün anlamına gelir; fakat ay uzunlukları 28 ile 31 arasında değiştiği için aynı gün sayısı her zaman aynı ay bileşenini vermez. Bir teslim tarihini planlarken toplam gün değerine bakmak, ay değerine güvenmekten daha güvenlidir. Yaş hesabında ise biten her doğum günü bir tam yılı tamamlar ve kalan aylar bu yıla eklenir.",
          "Gün farkı aracı kısa vadeli hesaplar için yeterlidir; ancak iş günü saymak, resmi tatilleri çıkarmak veya saat ve dakika cinsinden süre bulmak istiyorsanız farklı bir araca ihtiyacınız olur. Tarih ekleme aracı da bir tarihin üzerine belirli gün eklemek için vardır, ki bu fark hesaplamanın tersidir. Karmaşık projelerde süreleri hafta cinsinden yazmak, yıl-ay-gün yığınını okumayı kolaylaştırır.",
        ],
      },
    ] },
  },
  "encryption-tool": {
    ar: { headings: [
      {
        h: "كيف يعمل تشفير قيصر خطوة بخطوة",
        p: [
          "تشفير قيصر أبسط طرق التبديل: تُزاح كل حروف الأبجدية بعدد ثابت من المواضع، فمثلاً مع إزاحة ثلاث يصبح الحرف A حرف D، والحرف B حرف E، وهكذا حتى يعود الحرف Z إلى C. لفك التشفير تُزاح الحروف في الاتجاه المعاكس بالعدد نفسه. الأداة تتيح اختيار مقدار الإزاحة ثم تحويل النص كاملاً، والحروف غير الأبجدية كالأرقام والمسافات تبقى كما هي دون تغيير. يمكنك أيضاً فك التشفير بمقدار الإزاحة نفسه للحصول على النص الأصلي.",
          "لنأخذ كلمة HELLO بإزاحة ثلاث: تصبح KHOOR. إذا طبّقت الإزاحة نفسها على النتيجة عادت الكلمة الأصلية، وهذا ما يجعل الطريقة قابلة للعكس. لكن قيصر ضعيف جداً لأن الأبجدية اللاتينية تحتوي ستة وعشرين حرفاً فقط، أي أن هناك ستة وعشرين احتمالاً يمكن تجربتها. لذلك لا تستخدمه لحماية كلمات المرور أو البيانات الحساسة؛ قيمته تعليمية وترفيهية أساساً. وإذا كانت الرسالة قصيرة يصعب كسرها بالتخمين وحده، لكن النصوص الطويلة تُكشف بسهولة عبر تحليل تكرار الحروف.",
        ],
      },
      {
        h: "متى تستخدم Base64 وعكس النص",
        p: [
          "Base64 ليس تشفيراً بالمعنى الأمني بل ترميز يحوّل البيانات الثنائية إلى نصوص مكوّنة من أربعة وستين رمزاً، حتى يمكن نقلها داخل البريد أو الروابط دون أن تتلف. الأداة تنفذ الترميز وفك الترميز معاً، وتضيف حشواً بالأحرف عند الحاجة ليكتمل الطول. أما قلب النص فيعكس ترتيب الحروف فقط، من دون تغيير الحروف نفسها، وهو مناسب للتعمية السريعة أو لتجربة عرض النص من الجهة الأخرى.",
          "إذا كنت تحمي بيانات فعلية فاستخدم أدوات تشفير حقيقية تعتمد معايير مثل AES مع كلمة مرور قوية، وليس هذه الطرق البسيطة. اجعل هذه الأداة للتعلّم وفهم الفرق بين الإزاحة والترميز والعكس. وتذكّر أن أي نص تمرره هنا لا يُرسل إلى خادم إذا كان الموقع يعمل داخل المتصفح، لكن الاحتياط الأفضل ألا تضع أسراراً حقيقية في أي أداة تجريبية. وعند فك تشفير نص لصديق، تأكد من اتفاقكما على مقدار الإزاحة نفسه.",
        ],
      },
    ] },
    tr: { headings: [
      {
        h: "Sezar şifrelemesinde kaydırma değeri nasıl seçilir",
        p: [
          "Sezar şifrelemesi, alfabedeki her harfi sabit bir sayı kadar ileri kaydırarak çalışır. Kaydırma üç seçildiğinde A harfi D olur, B harfi E olur ve alfabe sonunda başa döner. Aracın kaydırma alanına 1 ile 25 arasında bir değer girin; şifreyi çözerken aynı değeri bilmeniz gerekir. Küçük ve büyük harfler ayrı ayrı ele alınır, sayılar ve noktalama işaretleri ise çoğu uygulamada değişmeden kalır. Aynı anahtarı kullandığınız sürece şifreleme ve çözme simetriktir, yani bir metni iki kez işlerseniz baştaki haline dönersiniz.",
          "Sonucu okurken şifreli metnin uzunluğunun girdiyle aynı kaldığını göreceksiniz; bu yöntem yalnızca harflerin yerini değiştirir, metni kısaltmaz veya uzatmaz. Yalnızca yirmi beş olası kaydırma değeri bulunduğu için şifreyi çözmek isteyen biri tüm değerleri sırayla deneyebilir ve doğru metni kolayca bulur. Bu yüzden Sezar şifrelemesi gerçek gizlilik sağlamaz; bulmaca, ders ve eğlence amaçlı kullanım için uygundur. Öğrenme amacıyla farklı kaydırma değerlerini denemek, klasik kriptografi mantığını kavramanın en kolay yoludur.",
        ],
      },
      {
        h: "Base64 kodlama ile şifreleme arasındaki temel fark",
        p: [
          "Base64 bir şifreleme değil, kodlama yöntemidir. İkili veriyi yazıya çevirirken her üç baytlık grubu dört karaktere dönüştürür ve genelde yalnızca harf, rakam, artı ve eğik çizgi işaretlerini kullanır. Bu dönüşüm tersine çevrilebilir ve gizli anahtar gerektirmez; dolayısıyla Base64 ile gizlenen metni herkes kolayca çözebilir. Çıktı, girdiden yaklaşık üçte bir oranında daha uzun olur çünkü her üç bayt dört karaktere yayılır. Buradaki amaç verinin bozulmadan taşınmasıdır, gizlilik değildir.",
          "Aracın ters metin seçeneği ise karakterleri sondan başa doğru sıralar ve yine gizlilik sağlamaz, sadece okumayı zorlaştırır. Base64'ü genellikle e-posta ekleri, veri adresleri ve servis yanıtlarında veriyi metin biçiminde taşımak için görürsünüz; bunların hiçbiri güvenlik amacı taşımaz. Gerçekten korunması gereken parolalar, belgeler veya mesajlar için AES gibi anahtar tabanlı modern şifreleme araçlarına yönelmelisiniz. Bu üç yöntemi harf karıştırma ve biçim değiştirme alıştırmaları için kullanın; hassas verileri asla böyle saklamayın.",
        ],
      },
    ] },
  },
  "ideal-weight": {
    id: { headings: [
      {
        h: "Cara kerja formula Devine dan Hamwi",
        p: [
          "Kalkulator ini berangkat dari tinggi badan, bukan komposisi tubuh. Formula Devine, Robinson, Miller, dan Hamwi masing-masing menetapkan berat dasar pada tinggi lima kaki, lalu menambahkan sejumlah kilogram untuk setiap inci tambahan. Konstanta itulah yang membedakan keempat metode: Devine menambahkan sekitar 2,3 kg per inci untuk pria, sementara Hamwi memakai angka dasar dan tambahan yang sedikit berbeda. Karena hanya tinggi yang dihitung, hasilnya perkiraan populasi, bukan ukuran lemak atau otot Anda. Pilihan rangka kecil, sedang, dan besar membantu menjelaskan mengapa dua orang dengan tinggi sama bisa jatuh ke rentang yang berbeda.",
          "Masukkan jenis kelamin, tinggi dalam sentimeter, usia, dan pilih ukuran rangka kecil, sedang, atau besar. Kalkulator mengubah tinggi ke inci, menerapkan setiap formula, lalu menampilkan keempat angka berdampingan. Membandingkannya membantu Anda melihat sebaran wajar: jika hasilnya berdekatan, perkiraan cukup konsisten; jika menyebar jauh, rentangnya lebih lebar. Usia hanya memberi konteks tambahan, karena formula utamanya bersandar pada tinggi badan. Hasilnya satu angka per formula, bukan target mutlak yang harus dikejar.",
        ],
      },
      {
        h: "Membaca rentang berat badan dengan bijak",
        p: [
          "Misalkan pria dengan tinggi 170 cm. Tinggi lima kaki setara 152,4 cm, sehingga kelebihannya sekitar 17,6 cm atau 6,9 inci. Formula Devine memberi 50 kg ditambah 2,3 kg dikali 6,9, yaitu sekitar 65,9 kg. Formula Robinson memakai titik dasar 52 kg dan tambahan 1,9 kg per inci, sehingga angkanya sedikit berbeda. Perbedaan inilah alasan kalkulator menampilkan keempat metode sekaligus agar Anda menilai rentang, bukan satu angka. Membaca hasil dengan pembulatan sederhana biasanya lebih berguna daripada terpaku pada satu angka desimal.",
          "Rentang ini tidak memperhitungkan massa otot, persentase lemak, lingkar pinggang, atau kondisi medis. Atlet berotot sering berada di atas rentang tanpa berarti kelebihan lemak, sedangkan orang bermassa otot rendah bisa berada di dalamnya. Untuk gambaran risiko yang lebih menyeluruh, bandingkan dengan indeks massa tubuh dan lingkar perut, lalu diskusikan dengan tenaga kesehatan. Tersedia pula kalkulator kalori harian dan kebutuhan air yang melengkapi gambaran ini.",
        ],
      },
    ] },
  },
  "image-to-pdf": {
    tr: { headings: [
      {
        h: "Görüntülerden PDF oluştururken sayfa düzeni",
        p: [
          "Her görüntü tek bir PDF sayfasına yerleştirilir ve sayfa boyutu görüntünün en-boy oranına göre belirlenir. Böylece telefonla çekilmiş dikey bir fotoğraf uzun ve dar bir sayfa, tarayıcıdan çıkmış yatay bir belge ise geniş bir sayfa olur. Yükleme sırasında görüntülerin EXIF bilgisindeki döndürme değeri dikkate alınmazsa, yan çekilmiş fotoğraflar PDF içinde de yan görünebilir; bu yüzden önizlemeyi kontrol edin.",
          "Sayfaların sırası, dosyaları seçtiğiniz sıraya göre oluşur. Küçük resimlerden birini kaldırıp yeniden ekleyerek ya da adlarında 01, 02 gibi numaralar kullanarak dizilişi düzenleyebilirsiniz. Tek bir PDF içinde hem dikey hem yatay sayfalar bulunması teknik olarak sorun değildir; ancak yazdıracağınız zaman bu karışım kâğıt israfına yol açabilir, bu yüzden tutarlı oranlar tercih edilir. Ardışık taranmış sayfalarda aynı boyutu korumak, belgeyi sonradan birleştirirken hizalamayı kolaylaştırır. Belge kenar boşluklarını sonradan ayarlamak mümkün olmadığı için görüntüleri kırparken bu boşlukları önceden düşünmek yararlıdır.",
        ],
      },
      {
        h: "Sıkıştırma, kalite ve gizlilik dengesi",
        p: [
          "Dönüştürme işlemi tamamen tarayıcıda çalıştığı için görüntüler cihazınızdan dışarı çıkmaz; bu, imzalı sözleşmeler ve kimlik belgeleri için önemlidir. Oluşan PDF görüntüyü yeniden sıkıştırmadan gömer, dolayısıyla dosya boyutu genellikle girdi görüntülerin toplamı kadar olur. Boyut sorun oluyorsa önce görüntüleri ayrı bir araçla küçültmek, sonra PDF oluşturmak daha iyi sonuç verir. 20 megapikseli aşan çok büyük görüntülerde işlem belleği zorlanabileceği için bu sınırın oldukça altında kalmak daha akıllıca olur.",
          "Bu araç yalnızca görüntü sayfaları üretir; içindeki metin seçilebilir veya aranabilir olmaz. Yazının da seçilebilir olması gerekiyorsa, taranmış belge için bir OCR aracı kullanmalısınız. Tek bir görüntüyü hızlıca PDF'e çevirmek için de aynı araç yeterlidir. Belgeyi parola ile korumak veya birden fazla PDF'i birleştirmek istiyorsanız ilgili diğer araçlara yönelmeniz gerekir. Ayrıca her görüntüyü ayrı sayfa olarak değil, tek sayfada birleştirmek istiyorsanız görüntü birleştirme aracı daha uygun olur.",
        ],
      },
    ] },
  },
  "image-to-text": {
    tr: { headings: [
      {
        h: "OCR ile görüntüden metin çıkarma süreci",
        p: [
          "Bir fotoğrafı veya taranmış sayfayı yüklediğinizde görüntü önce ön işlemeden geçer; eğrilik düzeltilir, gölgeler dengelenir ve sayfa kenarları bulunur. Ardından görme yeteneği olan yapay zekâ modeli satırları, sütunları ve başlıkları tanıyarak karakterleri metne dönüştürür. Araç JPEG, PNG ve WebP biçimlerini kabul eder; Arapça ve İngilizce başta olmak üzere birkaç alfabeyi tanır ve metin yönünü sağdan sola veya soldan sağa otomatik ayarlar. Yükleme sırasında dosya boyutu sınırına dikkat edin; çok büyük görüntüleri önce küçültmek işlemi hızlandırır.",
          "Sonuç ekranda okunabilir düz metin olarak belirir ve panonuza aktarılabilir; çıktıyı satır satır görüp yalnızca ihtiyacınız olan bölümü kopyalayabilirsiniz. Bu yaklaşım, karakter şablonlarını eşleştiren klasik yöntemlere göre el yazısında ve düşük kaliteli taramalarda daha başarılıdır. Metni kopyalamadan önce gereksiz satır sonlarını temizlemek, kelime işlemciye yapıştırdığınızda daha düzgün bir akış sağlar. Tablo ve sütun yapıları düz metne indirgendiği için sayı, tarih ve özel adları mutlaka elle doğrulamanız gerekir.",
        ],
      },
      {
        h: "Taranmış belgelerde doğruluğu artırma yöntemleri",
        p: [
          "En iyi sonuç için taramayı düz bir zeminde, eşit ışıkta ve en az üç yüz nokta çözünürlükte yapın; gölge, parlama ve eğik açı tanımayı zorlaştırır. Metin ile arka plan arasındaki kontrast arttıkça hata oranı düşer. Çok sütunlu dergi sayfalarında okuma sırası karışabilir, satır sonunda tireyle bölünen kelimeler ayrı kalabilir; bu ayrıntıları düzenlemek birkaç dakika sürer ama sonuç belirgin biçimde temizlenir. Sayfayı tararken kenar boşluklarını fazla kırpmayın, aksi hâlde başlıklar kesilebilir.",
          "Sıfır ile O, bir ile küçük L harfi sıkça karıştığı için finansal tablo ve teknik çizelgeleri elle doğrulayın; yasal veya tıbbi metinlerde tek bir hatalı rakam ciddi sonuç doğurabilir. Biçimi de korumak istiyorsanız PDF'ten Word aracı, farklı dildeki metni anlamak istiyorsanız çeviri aracı daha uygundur. Çok sayfalı bir kitabı dönüştürüyorsanız sayfaları tek tek işlemek yerine önce birleştirip toplu araç kullanmak daha verimlidir. Görüntüler sunucuda kalıcı olarak saklanmaz, işlem tamamlandığında silinir.",
        ],
      },
    ] },
  },
  "markdown-editor": {
    tr: { headings: [
      {
        h: "Markdown Sözdizimini Günlük Yazıda Kullanmak",
        p: [
          "Hazırlıksız yazıda en çok kullanılan işaretler birkaç tanedir. Satır başına bir diyez koymak başlık, iki yıldız arasına almak kalın, tek yıldız veya alt çizgi italik üretir. Tire ya da yıldızla başlayan satırlar madde listesi olur, numaralı liste için rakam ve nokta yeter. Bağlantıda köşeli parantez içine metin, hemen ardından normal parantez içine adres yazılır. Ters tırnak ise satır içi kod gösterir. Bu kadarı günlük yazı için fazlasıyla yeter.",
          "Canlı önizleme, yazdığınız her karakteri eşzamanlı olarak biçimlendirilmiş hâle çevirir; böylece yanlış işaret koyduğunuzda sonucu anında görürsünüz. Örneğin üç diyez ile başlayan satır üçüncü düzey başlığa dönüşür ve önizlemede büyük puntoyla görünür. Yazı bitince HTML'i kopyalayıp bloga veya içerik yönetim sistemine yapıştırabilirsiniz. Markdown'ın HTML'e dönüşmesi belirlenmiş kurallara göre olduğundan, aynı girdi her zaman aynı çıktıyı verir. Önizleme bölmesi kaydırılabilir olduğundan uzun metinlerde değişikliği rahatça izlersiniz.",
        ],
      },
      {
        h: "Nerede Kullanılır ve Sınırları Nelerdir",
        p: [
          "Markdown'ı GitHub README dosyalarında, forum iletilerinde, not uygulamalarında ve dokümantasyon sitelerinde görürsünüz. Aynı metni farklı platformlara taşıyabilmeniz en büyük avantajıdır, çünkü düz metin olduğu için her yerde okunur. Ancak her uygulama kendi ek uzantılarını ekler; tablolar, dipnotlar veya görev listeleri standart dışıdır ve bir platformda çalışan işaret başka yerde görünmeyebilir. Bu yüzden ortak sözdiziminde kalmak taşınabilirliği artırır. Taşınabilirlik isteyen yazarlar için sade sözdizimi en iyi seçimdir.",
          "Bu düzenleyici biçimlendirmeyi sizin için çevirir ama yazım denetimi yapmaz, görsel eklemez veya dosya yüklemez. Resim göstermek için yalnızca adres yazarsınız; dosya barındırma başka bir aracın işidir. Uzun belgelerde başlık düzeylerini atlamamaya dikkat edin, çünkü içindekiler tabloları başlık yapısına göre kurulur. Son olarak, kopyaladığınız HTML'i yapıştırdıktan sonra hedef editörün kod görünümünde değil normal görünümünde olduğundan emin olun, yoksa etiketler düz metin gibi görünür. Ayrıca çok uzun belgelerde başlıkları numaralandırmak için elle rakam eklemek gerekir, çünkü araç otomatik numara üretmez.",
        ],
      },
    ] },
  },
  "pdf-compressor": {
    fr: { headings: [
      {
        h: "Pourquoi la taille d'un PDF varie",
        p: [
          "Un PDF est d'abord un conteneur : il renferme du texte, des polices et surtout des images, et sa taille dépend presque uniquement de ces dernières. Un document scanné à trois cents points par pouce pèse souvent plusieurs mégaoctets, tandis qu'un rapport composé uniquement de texte tient en quelques dizaines de kilo-octets. Comprimer revient donc principalement à alléger les images intégrées, non à réduire la quantité de texte.",
          "L'outil applique à chaque niveau un ensemble de réglages : sous-échantillonnage des images, réencodage en JPEG à un facteur de qualité plus ou moins élevé, suppression des objets inutilisés et des métadonnées. La compression sans perte, plus modeste, se contente de réorganiser la structure interne du fichier. La compression avec perte obtient des gains bien plus importants, au prix d'un léger flou visible à l'agrandissement sur les photos et les pages scannées.",
        ],
      },
      {
        h: "Choisir le bon niveau d'optimisation",
        p: [
          "Un contrat, un mémoire ou un jugement ne contient que du texte et des traits : le niveau léger suffit et préserve une netteté parfaite. Une présentation riche en images supporte sans dommage un niveau moyen. Un scan de factures destinées à l'archivage accepte un niveau élevé. Évitez en revanche le niveau maximal pour tout document qui devra être relu ou imprimé, car les caractères des pages scannées deviennent alors difficiles à reconnaître pour un logiciel de reconnaissance optique.",
          "Deux limites méritent d'être connues. Un PDF déjà optimisé, par exemple produit par un scanner qui compresse automatiquement, ne diminuera presque plus. Un fichier protégé par mot de passe ou assorti de restrictions ne peut pas être modifié tant qu'il n'est pas déverrouillé. Si votre objectif est plutôt de retirer des pages, de fusionner deux documents ou de convertir le fichier en image, un autre outil conviendra mieux.",
        ],
      },
    ] },
  },
  "pdf-merger": {
    en: { headings: [
      {
        h: "Getting the file order right before you merge",
        p: [
          "The tool assembles pages in the exact order the files appear in the list, so the first file becomes the opening pages of the result and the last file becomes the closing pages. After selecting your PDFs, use the up and down arrows next to each file until the sequence matches the document you want to produce. Read each filename before clicking Merge, because renaming files on your computer first often makes the correct order easier to see at a glance.",
          "When the merge finishes, the output holds every original page at full quality, and text, images and fonts are carried over unchanged. copyPages does not carry bookmarks or internal link annotations, so treat the result as a flat combined document. Open the merged file and scroll through once to confirm the join points landed where you expected before you share or archive it.",
        ],
      },
      {
        h: "When merging PDFs in your browser is the right choice",
        p: [
          "Because every file is processed locally with browser technology, nothing is uploaded to a server, which makes this a good option for invoices, contracts and personal records you would rather not send over the internet. It also keeps working after the page has loaded even without a connection. The trade-off is scope: this tool joins up to ten files and does not split, compress or unlock documents, so it stays a single-purpose utility.",
          "Reach for a different tool when your task goes beyond joining pages. Use a PDF splitter to remove or extract pages, a compressor to shrink a large file before emailing it, or an unlock tool when a document refuses to be edited. For scanned paperwork, a dedicated text-recognition tool is better because merging alone will not make an image searchable. Keep each batch under the file limit and merge in smaller groups if needed.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Cara kerja penggabungan halaman PDF di peramban",
        p: [
          "Saat Anda memilih berkas, alat ini membacanya langsung di dalam peramban memakai JavaScript tanpa mengirim data ke server mana pun. Setiap dokumen tetap mempertahankan ukuran halaman aslinya, jadi halaman A4 dari satu berkas dan Letter dari berkas lain bisa berdampingan dalam satu hasil. Halaman yang sebelumnya diputar juga tetap tampil pada orientasi yang sudah Anda atur, sehingga Anda tidak perlu repot mengubahnya lagi setelah penggabungan selesai dikerjakan.",
          "Urutan halaman ditentukan sepenuhnya oleh urutan berkas yang Anda masukkan, bukan oleh nama atau waktu unggah, karena tidak ada proses unggah sama sekali. Bila salah satu berkas dilindungi kata sandi, hasil gabungan akan menolak atau melewatkannya, jadi buka dulu proteksinya. Berkas yang rusak juga bisa menggagalkan seluruh proses, sehingga sebaiknya uji setiap PDF terlebih dahulu sebelum menggabungkannya dalam jumlah besar.",
        ],
      },
      {
        h: "Menyesuaikan hasil dan batasan penggabungan",
        p: [
          "Judul, penulis, dan informasi metadata lain pada dokumen hasil biasanya diambil dari berkas pertama, sedangkan penanda buku atau daftar isi internal pada umumnya tidak ikut terbawa dengan rapi. Ukuran hasil kira-kira sama dengan jumlah ukuran semua berkas masukan, karena penggabungan tidak mengompres ulang gambar di dalam halaman. Bila hasilnya terlalu besar untuk dikirim lewat surel, kompres PDF setelah digabung, bukan sebelum, agar Anda tetap bisa melihat mana halaman yang berat. Mengecilkan gambar sebelum menggabung juga membuat berkas akhir jauh lebih ringan tanpa mengubah urutan halaman.",
          "Alat ini paling pas untuk menyatukan faktur bulanan, berkas pindaian, atau lampiran kontrak yang sudah final. Jika Anda justru perlu memecah satu dokumen besar, mengambil beberapa halaman tertentu, memutar halaman yang salah orientasi, atau mengecilkan ukuran berkas, gunakan alat pemisah, pemutar, atau pengompres PDF secara terpisah. Beri nama berkas dengan awalan angka seperti 01, 02, dan seterusnya supaya urutan halaman mudah Anda periksa sebelum menekan tombol gabung di antarmuka.",
        ],
      },
    ] },
  },
  "pdf-splitter": {
    fr: { headings: [
      {
        h: "Extraire des pages sans réencoder le document",
        p: [
          "Le découpage ne redessine pas les pages : il reconstruit un nouveau fichier en copiant tels quels les objets demandés, pages, polices et images comprises. La qualité graphique reste donc strictement identique à l'original et le texte demeure sélectionnable. Seule la table des références internes est réécrite pour pointer vers les bonnes pages. Le fichier obtenu ne contient que les pages choisies, ce qui réduit son poids à peu près proportionnellement à leur nombre.",
          "La numérotation affichée par votre lecteur peut différer de celle imprimée sur la page. Une couverture non numérotée, une page de garde ou des mentions légales en chiffres romains décalent tout ce qui suit. Repérez toujours le numéro indiqué par le lecteur, en bas de sa fenêtre, et non celui figurant au pied de la page. Un document de cent vingt pages peut ainsi présenter un écart de deux ou trois unités entre les deux.",
        ],
      },
      {
        h: "Définir une plage et un ordre de pages",
        p: [
          "Vous pouvez saisir une plage continue, comme trois à sept, une liste de pages séparées par des virgules, ou un mélange des deux. L'ordre demandé est respecté : saisir les pages neuf, une et cinq produit un fichier dont la première page est l'ancienne neuvième. Les bornes d'une plage sont inclusives, donc trois à sept retient bien les pages trois, quatre, cinq, six et sept. Une page dont le numéro dépasse la fin du document est simplement ignorée.",
          "Pour séparer chaque page dans un fichier distinct, répétez l'extraction page par page, ou préférez la fonction de division d'un lecteur de bureau. Pour supprimer des pages plutôt que les garder, raisonnez à l'envers et demandez tout le document sauf celles à retirer. Si vous devez aussi fusionner, réorganiser ou faire pivoter des pages, un outil d'édition complet sera nettement plus efficace que ce simple découpeur.",
        ],
      },
    ] },
  },
  "pdf-to-word": {
    en: { headings: [
      {
        h: "What the extractor pulls from a PDF",
        p: [
          "A PDF does not store sentences; it stores glyphs placed at coordinates. The extractor walks each page content stream, decodes the text-showing operators, and then guesses reading order from the positions of those glyphs. That guess works well for single-column documents exported from a word processor or a typesetting system, but it can merge two columns or split table rows. Password-protected files and pages that are only images carry no text layer at all and yield nothing.",
          "The clearest signal you have is the source file. If you can select and highlight text in your PDF viewer, the document is born-digital and extraction will be close to perfect. If clicking a word selects the whole page, it is a scan: it holds pixels, not characters, so run it through optical character recognition instead. Documents that mix the two, such as a scanned signature page slipped into a digital contract, return text only for the typed parts.",
        ],
      },
      {
        h: "Turning raw text into a usable draft",
        p: [
          "The output arrives as unformatted plain text. Paste it using the paste-as-plain-text shortcut so that you do not drag across broken fonts and stray line fragments. Expect soft hyphens at the ends of lines and hard breaks in the middle of paragraphs; find-and-replace for a hyphen followed by a line break repairs most of the first, and collapsing double breaks into single ones repairs the second. Non-Latin scripts such as Arabic or Chinese usually survive intact.",
          "Headings, bold, italics, bullet lists, footnotes and images are discarded, because those live in layout rather than in the character stream. Tables come out as ragged columns of numbers that you must realign by hand. If exact fidelity matters more than a fast draft, use a converter that rebuilds structure or open the PDF in a word processor that can import it. For translation, quoting, or keyword analysis, plain text is faster and lighter than any full conversion.",
        ],
      },
    ] },
    fr: { headings: [
      {
        h: "PDF numérique ou PDF scanné : la différence",
        p: [
          "Un PDF peut contenir du texte de deux façons. S'il a été généré par un logiciel de traitement de texte, il renferme une couche de texte réelle : chaque lettre possède une position et une police que l'outil lit directement. S'il provient d'un scanner ou d'une photo, il ne contient qu'une image et aucune information textuelle. Dans ce second cas, la conversion échoue sans reconnaissance optique de caractères. Savoir de quel type de PDF il s'agit vous évite bien des déceptions.",
          "L'outil accepte les fichiers PDF classiques que vous déposez depuis votre appareil. Le traitement s'exécute entièrement dans votre navigateur, donc le document n'est pas envoyé à un serveur, ce qui convient aux pièces confidentielles. Une fois l'analyse terminée, le texte apparaît dans une zone que vous pouvez copier, généralement dans l'ordre de lecture de haut en bas. Collez ensuite le résultat dans Word, Google Docs ou un éditeur de code.",
        ],
      },
      {
        h: "Obtenir un texte propre après l'extraction",
        p: [
          "Vérifiez d'abord que le PDF contient bien du texte en essayant de le sélectionner dans un lecteur : si la sélection est impossible, c'est une image et il faudra une reconnaissance de caractères. Les documents à deux colonnes sont souvent fusionnés ligne par ligne, et les notes de bas de page peuvent apparaître au milieu du corps du texte. Collez d'abord dans un éditeur simple pour voir les vrais sauts de ligne, puis corrigez les espaces et les césures.",
          "La conversion perd toute mise en forme : titres, gras, listes et tableaux deviennent du texte brut que vous devrez restructurer. Les caractères issus de polices exotiques peuvent être remplacés, et les ligatures se séparent parfois mal. Pour préserver la mise en page, ouvrez le PDF dans un outil qui reconstruit les styles ; pour un document numérisé en image, utilisez plutôt un convertisseur doté de la reconnaissance optique de caractères.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Cara mengekstrak teks dari berkas PDF",
        p: [
          "Alat ini membaca berkas PDF di dalam peramban lalu menarik lapisan teks yang tersimpan di dalamnya. Kamu cukup mengunggah dokumen, dan hasilnya muncul sebagai teks yang bisa langsung disalin. Semua proses berjalan lokal, jadi berkas tidak dikirim ke server mana pun dan tetap pribadi. Cocok untuk pelajar, peneliti, atau pekerja yang perlu mengutip isi PDF tanpa mengetik ulang seluruhnya. Karena berjalan di sisi klien, tidak ada batas jumlah unggahan dan prosesnya tetap cepat meski berkasnya besar.",
          "Kunci keberhasilannya ada pada jenis PDF. Berkas hasil pemindaian hanya berisi gambar halaman, bukan teks, sehingga tidak ada yang bisa diekstrak dan hasilnya bisa kosong. Jika hasilnya kosong, dokumen itu kemungkinan hasil scan dan perlu dijalankan lewat pengenal karakter optik terlebih dahulu. Untuk PDF digital biasa, urutan baris dan paragraf umumnya ikut terjaga dengan baik. Kualitas hasil pengenalan gambar sendiri sangat bergantung pada ketajaman pindaian serta kerapian tata letak halaman.",
        ],
      },
      {
        h: "Menyalin ke Word dan mengatasi kendala umum",
        p: [
          "Setelah teks tersalin, tempelkan ke Word, Google Docs, atau editor lain untuk dirapikan. Perhatikan pemenggalan kolom, sebab PDF dengan tata letak dua kolom kadang terbaca berurutan ke bawah sehingga kamu perlu menata ulang. Perbaiki juga tanda hubung di ujung baris dan spasi ganda yang sering muncul. Simpan dokumen asli sebagai cadangan sebelum mulai mengedit isinya. Untuk dokumen panjang, kerjakan per bab agar penataan ulang terasa lebih ringan, lalu sisipkan kembali judul dan subjudulnya secara manual.",
          "Gunakan alat lain bila kebutuhanmu berbeda. Untuk mengubah PDF menjadi gambar, memisahkan atau menggabungkan halaman, atau mengompres ukurannya, carilah alat PDF khusus tersebut. Bila hanya perlu sebagian halaman, ekstraklah seluruh teks lalu pangkas. Perlu diingat, pemformatan tabel dan rumus kompleks sering tidak sempurna setelah ditempel, jadi periksa bagian angka penting secara manual. Untuk keperluan tanda tangan digital atau pengisian formulir, carilah alat yang memang dirancang untuk itu.",
        ],
      },
    ] },
  },
  "percentage-calculator": {
    tr: { headings: [
      {
        h: "Yüzde formülleri ve günlük hesaplama örnekleri",
        p: [
          "Araç üç temel soruyu yanıtlar. Bir sayının yüzdesini bulmak için sayıyı yüzdeyle çarpıp yüze bölersiniz: 250'nin yüzde 20'si (250 × 20) ÷ 100 = 50 olur. Bir sayının diğerinin yüzde kaçı olduğunu bulmak için parçayı bütüne bölüp yüzle çarparsınız. Değişimi ölçmek içinse farkı ilk değere bölüp yüzle çarparsınız; sonuç pozitifse artış, negatifse azalıştır. Üç mod da aynı ekranda, değerleri sırayla girip okuyabileceğiniz biçimde çalışır.",
          "Günlük bir örnek: 250 liralık bir ürüne yüzde 20 KDV eklenirse 250 × 1,20 = 300 lira ödersiniz, vergi payı 50 lira olur. Tersine 400 liralık üründe yüzde 25 indirim varsa 400 × 0,75 = 300 lira kalır. Aynı araçla kâr marjını da kontrol edebilirsiniz: maliyeti 80 lira olan ürünü 100 liraya satarsanız fark 20 lira, satış fiyatına göre marj yüzde 20 olur. Değerleri yerine koymadan önce hangi tutarın baz alındığını netleştirmek en sık yapılan hatayı önler. İndirimli fiyattan eski fiyata dönmek isterseniz tutarı aynı orana bölmeniz gerekir, çünkü ekleme ile çıkarma aynı bazı paylaşmaz.",
        ],
      },
      {
        h: "Artış, azalış ve karışık yüzdelerde dikkat edilecekler",
        p: [
          "Yüzde artış ve azalış simetrik değildir. 100 lira yüzde 20 artarsa 120 lira olur; ardından yüzde 20 azalırsa 96 liraya iner, çünkü ikinci işlem daha büyük baz üzerinden yapılır. Benzer şekilde üst üste gelen indirimler toplanmaz: yüzde 20 ve yüzde 10 indirim, yüzde 30 değil yüzde 28 eder. Bu yüzden zincirleme değişimlerde her adımı tek tek hesaplamak ya da çarpanları birbiriyle çarpmak gerekir.",
          "Araç basit ve tek adımlı yüzdeler içindir. Bileşik faiz, taksitli ödeme planı veya yıllara yayılan büyüme gibi üstel hesaplar ayrı bir finans aracı gerektirir. Kâr hesabında marjın maliyet üzerinden mi yoksa satış fiyatı üzerinden mi istendiğini baştan belirlemek sonucu tamamen değiştirir. Yüzdeleri kesir ve ondalıkla karşılaştırmak isterseniz, dönüştürme yapan diğer hesaplayıcılara bakabilirsiniz. Sonucu yuvarlarken kaç basamak istediğinizi baştan seçin, çünkü ardışık işlemlerde yuvarlama hatası birikir.",
        ],
      },
    ] },
  },
  "pixel-converter": {
    id: { headings: [
      {
        h: "Rumus konversi piksel ke satuan fisik",
        p: [
          "Dasarnya sederhana: satu inci sama dengan 2,54 sentimeter, dan jumlah piksel dalam satu inci ditentukan oleh DPI. Untuk mengubah piksel ke inci, bagi nilai piksel dengan DPI. Contoh, 900 piksel pada 300 DPI menghasilkan 3 inci, sedangkan pada 72 DPI nilai yang sama menjadi 12,5 inci. Sentimeter diperoleh dengan mengalikan hasil inci dengan 2,54. Perhitungan ini berlaku dua arah: panjang fisik yang diketahui juga bisa dikembalikan menjadi piksel dengan mengalikannya dengan DPI.",
          "Satu inci terbagi menjadi 72 point dan 6 pica, sehingga konversi ke point mengalikan inci dengan 72. Milimeter berasal dari sentimeter dikali 10. Karena semua satuan ini terhubung lewat inci, satu masukan piksel dan satu nilai DPI sudah cukup untuk menampilkan seluruh kolom sekaligus, tanpa menghitung ulang tiap satuan secara terpisah. Point dan pica lebih sering dipakai di percetakan, sedangkan perancang web lebih banyak bekerja dengan piksel.",
        ],
      },
      {
        h: "Memilih DPI dan membaca hasil cetak",
        p: [
          "DPI adalah kepadatan cetak, bukan ukuran berkas. Standar layar umumnya 72 atau 96 DPI, sedangkan cetak berkualitas memakai 300 DPI. Menaikkan DPI memperkecil dimensi fisik dari jumlah piksel yang sama; menurunkannya memperbesar. Karena itu gambar 1200 piksel cukup untuk cetak 4 inci pada 300 DPI, tetapi akan tampak kurang tajam bila dipaksa menjadi 10 inci. Ingat bahwa nilai DPI pada berkas gambar sering hanya keterangan dan tidak menambah jumlah piksel yang tersimpan.",
          "Pilih DPI sesuai tujuan. Untuk rancangan web, tata letak, dan kueri media, gunakan DPI layar. Untuk spanduk, kartu nama, dan brosur, gunakan DPI cetak agar ukuran fisik tepat. Bila yang perlu diubah justru jumlah piksel, bukan panjang fisik, pakai alat pengubah ukuran gambar yang terpisah. Alat ini murni memetakan panjang, bukan menambah ketajaman. Periksa satuan yang diminta percetakan, sebab sebagian meminta piksel per inci dan sebagian lagi sentimeter.",
        ],
      },
    ] },
  },
  "prayer-times": {
    en: { headings: [
      {
        h: "How prayer time calculation really works",
        p: [
          "Prayer times are not fixed clock values; they derive from the sun's position relative to your latitude and longitude on a given date. The tool computes solar declination and the equation of time from standard astronomical formulas, then solves for the moments when the sun reaches specific angles below the horizon. Fajr and Isha depend on twilight depression angles such as 18 degrees for the Muslim World League or 17.5 for ISNA, which is why two cities at similar latitude can still show different times.",
          "The choice of method changes only those twilight angles and a few minute offsets. Umm al-Qura uses 18.5 degrees but fixes Isha at 90 minutes after Maghrib, unlike Egyptian or Karachi conventions that rely on a 17.5 or 18 degree angle. Asr matters too: most methods use the Shafi standard shadow ratio of one, while Hanafi uses a ratio of two, pushing Asr notably later and shifting the countdown you see.",
        ],
      },
      {
        h: "Choosing a method and reading your results",
        p: [
          "To use it, allow GPS, pick a city, or type latitude and longitude manually when travelling or testing. You then read six times, with the next prayer highlighted and a live countdown that ticks down to the second. The Hijri date is shown alongside the Gregorian one for reference. Check that the displayed timezone matches your device, because a mismatch in the offset is the most common reason times look wrong.",
          "Remember that calculated times approximate observation and local sighting practice; high latitudes where the sun barely sets need a fallback rule, and small differences with your mosque timetable are expected. If you need Qibla direction, a Hijri converter, or a full monthly calendar, reach for those dedicated tools instead, and prefer the timetable from your local authority when it is available.",
        ],
      },
    ] },
    fr: { headings: [
      {
        h: "Comment sont calculées les heures de prière",
        p: [
          "Le calcul des heures de prière repose sur la position du soleil, non sur une observation directe. L'outil détermine d'abord la déclinaison solaire et l'équation du temps pour la date choisie, puis convertit l'heure solaire vraie en heure locale à l'aide de la longitude et du fuseau horaire. Les angles de crépuscule retenus par chaque convention fixent Fajr et Isha : 18 degrés pour la Ligue Islamique Mondiale contre 15 degrés pour l'ISNA, un écart qui décale sensiblement l'aube en été.",
          "Une fois la date et le lieu saisis, l'algorithme produit cinq instants successifs. Dhuhr correspond au passage du soleil au méridien, corrigé de quelques minutes après midi. Asr dépend d'un rapport d'ombre lié à la longueur de l'ombre d'un objet : l'école majoritaire retient un rapport de un, l'école hanafite de deux, ce qui retarde nettement l'appel. Maghrib coïncide presque toujours avec le coucher réel du soleil et Isha suit le crépuscule du soir.",
        ],
      },
      {
        h: "Choisir la méthode adaptée à votre région",
        p: [
          "Les huit méthodes disponibles reflètent des traditions régionales et donnent des résultats légèrement différents. Umm al-Qura, adoptée en Arabie saoudite, fixe Isha à quatre-vingt-dix minutes après Maghrib lorsque l'angle n'est pas atteint. La méthode égyptienne utilise 19,5 degrés pour Fajr et 17,5 pour Isha. Karachi convient au sous-continent indien, Singapour aux latitudes équatoriales. Près des cercles polaires, aucune ne garantit un crépuscule observable : mieux vaut alors suivre la mosquée la plus proche.",
          "Pour renseigner votre position, la détection GPS est la plus rapide mais elle échoue en intérieur ; la recherche par ville couvre plus de soixante agglomérations et les coordonnées manuelles restent la solution de secours. Le compte à rebours affiché se recalcule chaque seconde en fonction de l'horloge de votre appareil : vérifiez qu'elle est bien synchronisée, sinon les horaires sembleront décalés. Pour un calendrier annuel à imprimer ou une alarme automatique, une application dédiée sera plus pratique que cet outil ponctuel.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Bagaimana waktu sholat sebenarnya dihitung",
        p: [
          "Waktu sholat bukan angka tetap, melainkan hasil perhitungan posisi matahari terhadap lintang dan bujur lokasimu pada tanggal tertentu. Alat ini menghitung deklinasi matahari dan persamaan waktu memakai rumus astronomi standar, lalu mencari saat matahari mencapai sudut tertentu di bawah ufuk. Subuh dan Isya bergantung pada sudut senja, misalnya 18 derajat untuk Muslim World League atau 17,5 derajat untuk ISNA. Sudut ini ditetapkan oleh lembaga fatwa dan berbeda di tiap kawasan, jadi pilih yang paling dekat dengan praktik di sekitarmu.",
          "Perbedaan antar metode terutama terletak pada sudut senja dan sedikit penyesuaian menit. Umm al-Qura memakai 18,5 derajat tetapi menetapkan Isya 90 menit setelah Maghrib, berbeda dari kaidah Mesir atau Karachi yang bersandar pada sudut 17,5 atau 18 derajat. Asar juga penting: kebanyakan metode memakai rasio bayangan satu sebagai standar Syafi'i, sedangkan Hanafi memakai rasio dua sehingga Asar jauh lebih sore. Selisih beberapa menit ini penting saat berpuasa, karena Subuh menandai awal dan Maghrib menandai akhir.",
        ],
      },
      {
        h: "Memilih metode dan membaca hasilnya",
        p: [
          "Untuk menggunakannya, izinkan akses GPS, pilih kota, atau ketik lintang dan bujur secara manual saat bepergian. Kamu lalu membaca enam waktu, dengan sholat berikutnya disorot dan hitung mundur yang berjalan tiap detik. Tanggal Hijriah ditampilkan berdampingan dengan Masehi. Pastikan zona waktu yang tampil sesuai perangkatmu, sebab selisih offset adalah penyebab tersering waktu terlihat keliru. Jika ragu, bandingkan hasilnya dengan jadwal masjid setempat selama beberapa hari.",
          "Ingatlah bahwa waktu hasil hitungan hanya mendekati pengamatan dan praktik rukyat setempat; di lintang tinggi tempat matahari hampir tak terbenam perlu kaidah cadangan, dan selisih kecil dengan jadwal masjid adalah hal biasa. Bila kamu perlu arah kiblat, konverter Hijriah, atau kalender bulanan lengkap, gunakan alat khusus itu, dan utamakan jadwal dari otoritas setempat bila tersedia. Semua angka hanyalah perkiraan matematis, bukan pengganti azan resmi di wilayahmu.",
        ],
      },
    ] },
  },
  "qibla-direction": {
    id: { headings: [
      {
        h: "Cara arah kiblat dihitung dari koordinat",
        p: [
          "Arah kiblat ditentukan lewat rumus bearing lingkaran besar dari posisi Anda ke Ka'bah. Koordinat Ka'bah yang dipakai adalah 21,4225 derajat lintang utara dan 39,8262 derajat bujur timur. Rumus ini menghitung selisih bujur kedua titik, lalu memperhitungkan lintang masing-masing untuk menghasilkan sudut awal terhadap utara sejati. Jarak ke Ka'bah juga dihitung dengan rumus yang sama, sehingga Anda bisa memperkirakan panjang lintasan sekaligus. Karena bentuk bumi bulat, hasilnya berupa satu angka derajat yang berbeda di setiap kota.",
          "Bearing diukur searah jarum jam mulai dari utara sejati, sehingga 45 derajat berarti timur laut dan 270 derajat berarti barat. Dari Jakarta arahnya kurang lebih 295 derajat dari utara sejati. Angka ini adalah sudut awal, yaitu arah yang harus dituju saat berangkat dari titik Anda, bukan arah akhir di sepanjang perjalanan. Semakin dekat posisi Anda ke Mekkah, semakin sensitif angkanya terhadap pergeseran kecil, sehingga koordinat perlu dimasukkan dengan teliti sampai beberapa angka desimal.",
        ],
      },
      {
        h: "Kompas, deklinasi, dan verifikasi arah",
        p: [
          "Kompas ponsel menunjuk utara magnetik, bukan utara sejati. Selisih keduanya disebut deklinasi magnetik dan nilainya berbeda di tiap wilayah. Alat ini menghitung terhadap utara sejati, jadi untuk akurasi tinggi Anda perlu menambahkan koreksi deklinasi atau memakai patokan matahari. Jauhkan ponsel dari logam, magnet, dan pengeras suara, karena medan magnet lokal dapat menyimpangkan jarum elektronik. Menggerakkan ponsel membentuk angka delapan biasanya memulihkan kalibrasinya.",
          "Untuk memverifikasi, periksa bayangan pada saat matahari berada tepat di atas kepala, atau bandingkan dengan arah masjid terdekat yang sudah dibakukan. Ingat bahwa kiblat diukur terhadap utara sejati, sehingga panah pada peta menunjukkan arah dalam bidang datar, bukan kemiringan terhadap permukaan bumi yang melengkung. Selisih satu atau dua derajat biasanya masih dapat diterima untuk salat, tetapi untuk pembangunan masjid sebaiknya gunakan pengukuran lapangan. Bila Anda perlu menghitung banyak titik sekaligus atau mencetak daftar arah, alat pemetaan khusus akan lebih cocok.",
        ],
      },
    ] },
    tr: { headings: [
      {
        h: "Kıble açısı nasıl hesaplanır ve doğru okunur",
        p: [
          "Kıble yönü, bulunduğunuz nokta ile Kâbe arasındaki büyük daire başlangıç kerterizidir. Araç, enlem ve boylam değerlerinizi alıp iki nokta arasındaki yön açısını trigonometriyle hesaplar; bu, düz haritadaki cetvel çizgisi değil, dünya yüzeyini izleyen en kısa yoldur. Örneğin İstanbul için sonuç yaklaşık 151 derece, yani güneydoğu yönüdür. New York gibi daha batıdaki şehirlerde açı kuzeydoğuya kayar, çünkü kıbleye giden en kısa yol kutuplara yakın geçer.",
          "Araç dereceyi tam kuzeyden saat yönünde ölçer: 0 kuzey, 90 doğu, 180 güney, 270 batıdır. Ekranda 151 derece görüyorsanız telefonunuzu kuzeye doğrultup saat yönünde 151 derece dönmeniz gerekir. Kırmızı ok bu açıyı doğrudan gösterir; oku cihazın üst kenarıyla hizaladığınızda yön doğru olur. Açı bir kerterizdir, mesafe bilgisi içermez; namaz için size gereken yalnızca bu yöndür. Sonucu başka bir pusula uygulamasıyla karşılaştırırken aynı kuzey tanımını kullandıklarını kontrol edin, çünkü bazı uygulamalar manyetik kuzeyi gösterir.",
        ],
      },
      {
        h: "Pusulayı kalibre etme ve manyetik sapma",
        p: [
          "Telefonun pusulası manyetik kuzeyi ölçerken haritalar gerçek kuzeyi kullanır. Bu ikisi arasındaki farka manyetik sapma denir ve bölgeye göre değişir. Araç, koordinatlarınızı kullanarak kerterizi gerçek kuzeye göre verir, bu yüzden sonucu doğrudan kullanabilirsiniz. Yine de pusula sensörünü havada sekiz çizerek kalibre etmeniz, telefonu yatay tutmanız ve mıknatıs, hoparlör veya araç göğsü gibi manyetik alanlardan uzak durmanız doğruluğu belirgin biçimde artırır.",
          "Kapalı mekânlarda veya betonarme yapılarda konum sinyali zayıflar; bu durumda listeden şehir seçmek ya da koordinatları elle girmek daha güvenilir olur. Sonuç genel yön için yeterlidir, birkaç derecelik sapma namazda sorun oluşturmaz. Yüksek hassasiyet gerekiyorsa binanın birkaç metre dışında ölçün. Namaz vakti, kıbleye hizalı cami bulma veya harita üzerinde kerteriz çizme ihtiyacınız varsa ilgili diğer araçlara bakmanız daha uygun olur. Kâbe ile aranızdaki mesafeyi merak ediyorsanız onu ayrı bir mesafe hesaplayıcısı verir.",
        ],
      },
    ] },
  },
  "signature-maker": {
    fr: { headings: [
      {
        h: "Choisir entre signature dessinée et signature tapée",
        p: [
          "Le mode dessin reproduit un tracé manuscrit naturel : vous déplacez la souris ou le doigt sur la zone, et l'outil enregistre le mouvement pour le transformer en courbe lisse. Six couleurs et trois épaisseurs de stylo permettent d'adapter le rendu à un stylo fin, à un feutre ou à une signature plus grasse. Dessinez lentement pour un trait régulier, plus vite pour un geste nerveux, puis recommencez autant de fois que nécessaire avant de valider votre essai.",
          "Le mode texte part de votre nom saisi au clavier et le convertit en une écriture manuscrite stylisée, sans que vous ayez à dessiner quoi que ce soit. Il convient lorsque vous voulez une signature rapide, lisible et constante, par exemple pour des documents répétitifs. Choisissez le mode dessin si votre signature doit rester personnelle et unique, et le mode texte si la régularité et la vitesse comptent davantage que l'empreinte manuscrite.",
        ],
      },
      {
        h: "Préparer une signature nette pour un PNG transparent",
        p: [
          "Le format PNG conserve la transparence : le fond blanc de votre espace de travail disparaît et seule la trace de la signature subsiste. Vérifiez le tracé avant le téléchargement, car un PNG transparent se superpose proprement à un contrat, à une facture ou à une image. Le format JPG convient plutôt lorsque vous avez besoin d'un fichier plus léger sur fond uni. Dessinez avec un trait suffisamment épais pour rester lisible une fois réduit.",
          "Pour un rendu professionnel, signez dans une zone assez large afin d'éviter les contours en escalier, puis réutilisez le même fichier pour garder une signature cohérente. Tout le traitement se fait dans votre navigateur, donc rien n'est envoyé à un serveur. Cette signature reste une image ; pour un document à valeur juridique, adressez-vous à un service de signature électronique certifié plutôt qu'à ce créateur d'image.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Cara membuat tanda tangan digital yang rapi",
        p: [
          "Pembuat tanda tangan ini bekerja langsung di peramban tanpa mengunggah berkasmu ke server mana pun, sehingga nama dan tanda tangan tetap pribadi. Ada dua alur utama: menggambar bebas dengan mouse, trackpad, atau jari, atau mengetikkan nama lalu peranti mengubahnya menjadi gaya tulisan tangan. Pilih dulu lebar kanvas dan warna tinta agar hasilnya sesuai dokumen, lalu mulai menggambar atau mengetik di area yang tersedia. Karena tidak ada unggahan, kamu bisa membuat berkas berkali-kali tanpa khawatir data tertinggal di layanan pihak ketiga.",
          "Saat menggambar, usahakan gerakan panjang dalam satu tarikan daripada menyambung banyak coretan pendek, sebab garis yang bertumpuk membuat tepi huruf tampak bergerigi ketika diperbesar. Tiga ukuran pena membantu mengatur ketebalan untuk nama panjang atau tanda tangan berhias. Jika tangan kurang stabil, mode ketik lebih konsisten dan menghasilkan bentuk yang sama setiap kali tanpa perlu menggambar berulang. Uji beberapa coretan sebelum menyimpan agar kamu menemukan bentuk yang paling mantap dan mudah dikenali.",
        ],
      },
      {
        h: "Tips memilih mode dan mengunduh hasilnya",
        p: [
          "Hasilnya dapat diunduh sebagai PNG transparan untuk ditempel di atas dokumen, atau JPG berlatar bila kamu ingin langsung memakainya di berkas biasa. Latar transparan penting ketika tanda tangan dipasang di surat resmi atau kontrak agar kotak putih tidak menutupi teks. Periksa ukuran berkas, karena PNG tanpa latar cenderung lebih besar, sehingga memangkas ruang kosong di sekeliling tanda tangan sering membantu. Beri sedikit ruang kosong agar tanda tangan tidak menempel ke tepi gambar.",
          "Untuk kebutuhan yang lebih khusus, pembuat tanda tangan ini tidak menandatangani PDF secara langsung. Bila kamu perlu membubuhkan tanda tangan pada berkas PDF, gunakan alat penyunting PDF terpisah lalu tempel gambar PNG sebagai lapisan. Untuk tanda tangan email atau tanda air, sesuaikan ukuran sebelum mengunduh. Simpan versi terbaikmu agar tanda tangan tetap konsisten di semua dokumen yang kamu kirim, serta simpan salinan PNG cadangan bila suatu saat perlu menyesuaikan ukurannya kembali.",
        ],
      },
    ] },
  },
  "social-character-counter": {
    en: { headings: [
      {
        h: "How Unicode and emoji affect character counts",
        p: [
          "Character limits are rarely as simple as they look. Twitter/X counts most letters as one character, but emoji, flags and some accented letters can consume two units because they are built from several Unicode code points. Instagram and Threads behave differently, and a line break typically counts as a character too. The counter follows each network's own counting rules so the number on screen matches the one the platform will actually enforce when you publish.",
          "To use it, choose your target platform from the selector, then type or paste your text into the box. The counter updates live and shows the total characters along with how many remain. Green means you are comfortably inside the limit, yellow warns that you are approaching it, and red flags that you have gone over. The figure shown is your current count, so subtract it from the platform's ceiling to judge your margin.",
        ],
      },
      {
        h: "Reading the counter and keeping a safety margin",
        p: [
          "Suppose you are drafting a post for X, where the published limit is 280 characters. Your draft measures 260 characters, leaving a buffer of 20. Add a single emoji that occupies two units and the total rises to 262, leaving 18. If a colleague adds three flag emoji, each counting several units, your safe margin can shrink quickly. Keeping a buffer of ten to twenty characters protects you from a surprise overflow.",
          "These figures are the platforms' published maximums and they change over time, especially for verified accounts or long-form formats. The counter does not judge tone, thread structure or link previews, and it cannot tell whether an image caption is truncated in the feed. If you are writing a full article, a dedicated word-count tool is more useful. For scheduling and analytics, pair it with the platform's own composer.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Cara menghitung karakter, emoji, dan spasi dengan tepat",
        p: [
          "Penghitung karakter menghitung setiap huruf, angka, tanda baca, spasi, dan baris baru sebagai satu karakter. Perlu diingat bahwa emoji sering tidak dihitung satu: beberapa platform menghitungnya sebagai dua karakter atau lebih karena disimpan sebagai pasangan kode. Di Instagram, baris baru juga terhitung dan akan memotong keterangan setelah beberapa baris. Karena itu, tempelkan teks apa adanya, termasuk spasi di akhir, agar angka yang muncul sama dengan yang akan dilihat platform.",
          "X (Twitter) memakai perhitungan berbobot. Sebagian besar karakter Latin dihitung satu, tetapi huruf Mandarin, Jepang, dan Korea dihitung dua, sehingga teks berbahasa Asia cepat menghabiskan kuota 280. Tautan selalu dihitung 23 karakter berapa pun panjang aslinya, jadi alamat tautan yang sangat panjang tidak mengurangi jatah sebanyak perkiraan. Tagar dan sebutan akun ikut terhitung penuh, jadi keduanya perlu diperhitungkan saat menyusun teks agar tidak melewati batas.",
        ],
      },
      {
        h: "Tips menulis dalam batas dan kapan pindah alat",
        p: [
          "Saat indikator berubah kuning, Anda masih di zona aman tetapi mendekati batas; merah berarti teks akan dipotong. Cara paling cepat adalah memangkas kata sambung, mengganti frasa panjang dengan istilah tunggal, dan memindahkan tagar ke komentar atau pos berikutnya. Untuk utas, potong teks menjadi beberapa bagian utuh alih-alih memotong di tengah kalimat. Menyisakan sedikit ruang di bawah batas memberi keleluasaan bila platform menambahkan pratinjau tautan secara otomatis.",
          "Alat ini menghitung panjang teks, bukan mutu atau jangkauannya; angka hijau tidak menjamin interaksi. Untuk artikel atau esai panjang, penghitung kata lebih relevan daripada batas karakter media sosial. Ingat pula bahwa batas dapat berubah dari waktu ke waktu, jadi anggap angka bawaan sebagai panduan dan verifikasi di aplikasi resmi bila sangat penting. Untuk menyesuaikan gambar unggahan, gunakan alat pengubah ukuran gambar yang terpisah.",
        ],
      },
    ] },
  },
  "temperature-converter": {
    ar: { headings: [
      {
        h: "معادلات التحويل بين المئوية والفهرنهايتية والكلفن",
        p: [
          "للتحويل من الدرجة المئوية إلى الفهرنهايتية اضرب القيمة في تسعة ثم اقسم على خمسة وأضف اثنين وثلاثين. وللتحويل العكسي اطرح اثنين وثلاثين من قيمة الفهرنهايت ثم اضرب في خمسة واقسم على تسعة. أما الكلفن فيُحسب بإضافة مئتين وثلاثة وسبعين فاصلة خمسة عشر إلى الدرجة المئوية. فمثلًا خمس وعشرون درجة مئوية تساوي سبعًا وسبعين فهرنهايتية وتساوي مئتين وثمانية وتسعين فاصلة خمسة عشر كلفن. ويمكنك التحويل بين أي وحدتين بتحويل القيمة أولًا إلى المئوية ثم إلى الوحدة المطلوبة.",
          "عند قراءة النتيجة انتبه إلى الإشارة السالبة، فدرجات التجمد وما دونها تظهر بقيم سالبة في المقياسين المئوي والفهرنهايتي، بينما يبدأ الكلفن من الصفر المطلق فقط ولا يظهر بقيم سالبة على الإطلاق. والصفر المطلق يساوي سالب مئتين وثلاثة وسبعين فاصلة خمسة عشر مئوية، ولا توجد حرارة أقل منه في الكون. تحقق دائمًا من وحدة الإدخال بسبب اختلاف المقاييس، فلا تدخل قيمة فهرنهايتية في خانة المئوية والعكس.",
        ],
      },
      {
        h: "متى تختار كل وحدة لقياس درجة الحرارة",
        p: [
          "الدرجة المئوية هي الوحدة الشائعة في معظم دول العالم وفي الحياة اليومية والطقس والطبخ والعلوم المدرسية. أما الدرجة الفهرنهايتية فتُستخدم أساسًا في الولايات المتحدة لوصف الطقس وحرارة الجسم والطبخ. ويُستخدم الكلفن في الفيزياء والكيمياء والهندسة لأنه يبدأ من الصفر المطلق، ما يجعله مناسبًا للحسابات العلمية التي تعتمد النسب لا الأرقام الاعتيادية. ولهذا يظهر الكلفن في قوانين الغازات والديناميكا الحرارية أكثر من المقياسين الآخرين.",
          "للاختيار بسرعة تذكّر أن جسم الإنسان يقارب سبعًا وثلاثين درجة مئوية، وأن الماء يتجمد عند صفر مئوية واثنين وثلاثين فهرنهايتية ويغلي عند مئة مئوية ومئتين واثنتي عشرة فهرنهايتية عند الضغط الجوي العادي. قرّب النتيجة حسب حاجتك، فالسفر والطقس يكفيهما رقم صحيح دون كسور. وإذا أردت قياسًا عمليًا مباشرًا فاستخدم مقياس حرارة ماديًا وليس الآلة الحاسبة، واحتفظ بالآلة للتحويل بين الوحدات فقط.",
        ],
      },
    ] },
  },
  "video-silence-remover": {
    tr: { headings: [
      {
        h: "Sessizlik eşiğini ve süre sınırını ayarlamak",
        p: [
          "Aracın çalışma mantığı ses akışını küçük karelere bölmek, her karenin genliğini ölçmek ve eşiğin altındaki kareleri sessiz saymaktır. Eşik desibel cinsinden verilir; sıfıra yakın değerler, örneğin eksi 50 desibel, yalnızca neredeyse tam sessizliği yakalar, eksi 30 desibel civarı ise oda uğultusunu ve nefes seslerini de keser. Konuşma normalde eksi 20 ile eksi 6 desibel arasında gezinir, bu yüzden eşiği bu bandın altına koymak gerekir. Eşik çok yüksek seçilirse kelime başlarındaki yumuşak heceler de budanır ve cümleler kesik duyulur.",
          "Minimum sessizlik süresi kısa duraklamaların silinmesini engeller. Eşiği eksi 35 desibel, minimum süreyi 0,6 saniye seçerseniz cümle arasındaki yarım saniyelik duraklar korunur, yalnızca daha uzun boşluklar hedeflenir. Pay ayarı ise kesimin konuşmanın üstüne binmesini önler; 0,15 saniyelik pay nefesin doğal kalmasını sağlar. Bu iki ayar birlikte çalışır ve sonucu eşikten daha çok belirler. Kısa bir deneme klibiyle oynamak, tam kaydı işlemekten her zaman daha hızlıdır.",
        ],
      },
      {
        h: "Uzun sessizlikleri kısaltma ve önizlemeyi okumak",
        p: [
          "Araç iki mod sunar. Tam kaldırma sessiz bölümü bütünüyle atar, kısaltma modu ise uzun boşluğu belirlediğiniz uzunluğa indirir. Ders kaydında düşünme aralarını tamamen silmek anlatımı sıkıştırır; kısaltma modu konuşmanın ritmini korur. Önizlemedeki dalga biçimi silinecek aralıkları işaretler; dışa aktarmadan önce ayarları değiştirip işaretlerin yerini denetleyebilirsiniz. Böylece aynı kayıt iki farklı yoğunlukta elde edilir ve hangisinin izleyiciye uyduğuna siz karar verirsiniz.",
          "Sınırlara dikkat edin. Arka planda müzik ya da sürekli bir uğultu varsa eşik yanlış çalışır ve konuşmanın bir kısmını da kesebilir. Böyle içerikte önce müziği ayrı bir kanala alın, sonra bu aracı kullanın. Yalnızca biçim değiştirmek ya da kesmek istiyorsanız başka bir düzenleyici daha uygundur; bu araç yalnızca sessizliği hedefler. İşlem tarayıcıda kaldığı için dosya sunucuya gönderilmez. Sürekli alçak frekanslı gürültüyü önce temizlemek, eşiğin daha güvenilir çalışmasını sağlar.",
        ],
      },
    ] },
  },
  "youtube-thumbnail-downloader": {
    en: { headings: [
      {
        h: "Choosing the Right Thumbnail Resolution",
        p: [
          "YouTube exposes several pre-rendered thumbnail sizes for every upload, and they share a predictable naming scheme built around the video's unique identifier. The extractor pulls that identifier from whatever link format you paste, whether it is a watch page, a shortened share link, or a mobile address, then rebuilds each size. Four are normally offered: MaxRes, HQ, MQ, and SD. Because these are public images already shown beside the video, nothing about your account is involved and no video stream is downloaded.",
          "Pick the largest version your layout can use. MaxRes gives the crispest detail and suits article headers, slide covers, and video previews on high-density screens. Not every clip has one: older or low-resolution uploads may return a blank placeholder, so step down to HQ. MQ and SD are lighter and fine for thumbnails inside lists, sidebars, or email digests. Glance at the preview before saving, since a legible small image often beats a large one that was never generated.",
        ],
      },
      {
        h: "Copyright, Limits, and Better Alternatives",
        p: [
          "A thumbnail is creative work owned by the person who uploaded the video, even though it downloads freely. Keeping one for personal reference or study is usually fine, but reusing it as your own cover art can infringe that copyright. For commercial use, seek permission or commission a fresh design. Save a local copy now, because a thumbnail disappears if the video is deleted, made private, or removed, and the link that worked today will then return nothing.",
          "This tool returns still images only. It does not fetch video, audio, captions, or playlists; for those you need a dedicated downloader that respects the platform's terms. Nor does it generate artwork. If you want a custom cover, design it in an image editor at the recommended aspect ratio and upload it through the studio, and note that changing a thumbnail later does not change the video itself. Finally, check the saved file at the size you intend to display before publishing.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Cara Kerja Ekstraksi Thumbnail YouTube",
        p: [
          "Setiap video YouTube menyediakan beberapa versi gambar pratinjau di server mereka, masing-masing dengan ukuran berbeda. Nama berkasnya mengikuti ID video yang unik, sehingga alat ini cukup mengekstrak ID tersebut dari tautan apa pun yang Anda tempel, lalu menyusun ulang alamat setiap resolusi. Karena hanya membaca gambar publik yang sudah tayang berdampingan dengan video, tidak ada data akun yang diminta. Prosesnya berjalan cepat dan keempat gambar langsung ditampilkan untuk dipratinjau.",
          "Ada empat tingkat kualitas yang biasanya bisa diunduh: MaxRes sebagai yang paling tajam, lalu HQ, MQ, dan SD yang paling kecil. Tidak semua video menyediakan MaxRes; pada video lama atau unggahan beresolusi rendah, gambar itu kadang kosong dan hanya menyisakan versi yang lebih kecil. Karena itu, periksa pratinjau sebelum menyimpan: pilih MaxRes bila tampil normal, dan turun ke HQ bila gambar MaxRes terlihat kosong atau berwarna seragam. Untuk kebutuhan ringan seperti daftar putar, MQ sering sudah cukup.",
        ],
      },
      {
        h: "Tips Memilih Resolusi dan Hak Pakai",
        p: [
          "Thumbnail adalah karya yang dilindungi hak cipta milik pemilik video, meskipun bisa diunduh dengan bebas. Mengambilnya untuk keperluan pribadi, arsip, atau referensi desain umumnya aman, tetapi memakainya ulang sebagai sampul milik Anda tanpa izin bisa bermasalah. Untuk keperluan komersial, mintalah izin atau buat gambar sendiri. Selain itu, simpan salinan di komputer Anda agar tidak perlu mengunduh ulang ketika tautan video berubah atau video dihapus.",
          "Alat ini hanya mengambil gambar statis, bukan video, audio, atau subtitle. Jika yang Anda butuhkan adalah berkas video, gunakan pengunduh video khusus. Jika ingin membuat thumbnail sendiri, gunakan editor gambar, lalu unggah melalui Studio YouTube. Perlu diingat pula bahwa ukuran berkas thumbnail kecil, jadi menyimpannya banyak sekaligus tidak akan menghabiskan ruang. Sebagai langkah akhir, pastikan gambar hasil unduhan tetap tajam pada ukuran tampil yang Anda rencanakan sebelum dipasang.",
        ],
      },
    ] },
    tr: { headings: [
      {
        h: "Küçük resim çözünürlükleri ve seçim rehberi",
        p: [
          "YouTube her video için birden fazla boyutta küçük resim saklar ve bunlar genelde 120×90 ile 1920×1080 arasında değişir. MaxRes olarak bilinen en büyük sürüm 1920×1080 pikseldir ve her videoda mevcut olmayabilir, çünkü bazı yüklemelerde yalnızca daha küçük kopyalar üretilir. Aradığınız boyut gelmezse bir alt basamağa, yani HQ sürümüne geçmek doğru yaklaşımdır. Masaüstünde kullanacaksanız genişlik yeterliyse SD veya MQ boyutları da rahatlıkla işinizi görür.",
          "Çözünürlük seçimi resmi paylaştığınız yere göre değişir. Blog başlığı, sunum kapağı veya yüksek çözünürlüklü ekran için MaxRes ya da HQ tercih edilir; küçük bir önizleme veya sohbet mesajı için daha düşük boyutlar yeterlidir. Küçük resim genellikle JPEG biçiminde iner; bazı sürümler ise WebP olarak sunulur, bu yüzden indirdikten sonra açamazsanız dosya biçimini mutlaka kontrol edin. Yazdırma için kullanacaksanız 1280×720 pikselin altına düşmemek görüntü netliğini korur.",
        ],
      },
      {
        h: "Video kimliği ayıklama ve kullanım hakları",
        p: [
          "Araç, yapıştırdığınız bağlantıdan videonun kimliğini kendiliğinden ayıklar; bu kimlik, watch, youtu.be, embed veya shorts gibi farklı bağlantı biçimlerinde de bulunur. Kimlik çıkarıldıktan sonra sabit adresler üzerinden küçük resim çağrılır, böylece tam bağlantıyı elle kırpmanıza gerek kalmaz. Özel veya kısıtlı bir videoda bu adresler erişilemez olabilir ve indirme başarısız olur. Canlı yayın kayıtlarında küçük resmin görünmesi bir süre sonra yerleşebilir. Kanal avatarları ve kapak resimleri bu adreslerden gelmez, çünkü onlar videoya değil doğrudan kanala bağlıdır.",
          "Küçük resimlerin telif hakkı büyük ölçüde videoyu yükleyene aittir. Kendi videonuz dışındaki bir görseli yeniden yayımlarken izin almak ya da yalnızca tanıtım ve alıntı amacıyla sınırlı kullanmak gerekir. Haber, inceleme veya video hakkında yazı yazarken görseli kaynak belirterek kullanmakla birlikte, ticari bir üründe kullanmadan önce hak sahibinden açıkça izin istemek en güvenli yoldur. Video dosyasının kendisini indirmek istiyorsanız bu araç işe yaramaz; video indirme aracına yönelmelisiniz.",
        ],
      },
    ] },
  },
};
