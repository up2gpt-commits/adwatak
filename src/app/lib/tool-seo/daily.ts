import type { ToolSeoCluster } from "./types";

/**
 * عنقود الأدوات اليومية — مواعيد ونتائج لحظية.
 *
 * `today-matches` كان بلا مدخل هنا، فكان العنوان يُبنى بالحشو التلقائي من الوصف
 * وينتج تكرارًا («مباريات اليوم — مواعيد مباريات اليوم…») في AR/TR/FR.
 * اللقب هنا مكتفٍ بذاته وطوله ≤ 50 حرفًا ليقع العنوان النهائي في نافذة 30–60.
 */
export const daily: ToolSeoCluster = {
  "today-matches": {
    ar: {
      title: "مباريات اليوم — المواعيد والنتائج المباشرة",
      description:
        "مواعيد مباريات اليوم ونتائجها المباشرة بتوقيت جهازك — دوري روشن السعودي وأبطال أوروبا وأفريقيا وآسيا والدوريات الكبرى، مجانًا وبدون تحميل.",
      headings: [
        {
          h: "مباريات اليوم بتوقيت السعودية ومصر",
          p: [
            "المصدر يبثّ المواعيد بتوقيت غرينتش (UTC)، والصفحة تحوّلها إلى توقيت جهازك أنت. في السعودية (UTC+3) تُضاف ثلاث ساعات، وفي مصر (UTC+2) ساعتان، وفي الإمارات (UTC+4) أربع ساعات. لذلك مباراة تُعلن في الجداول الأجنبية عند الساعة 20:00 بتوقيت لندن تظهر عندك 23:00 في الرياض و22:00 في القاهرة، وهذا الفرق بالذات هو سبب ظهور «مواعيد مختلفة» بين المواقع.",
            "الفرق يزداد في فترة التوقيت الصيفي الأوروبي (من آخر مارس إلى آخر أكتوبر)، حيث تتقدّم أوروبا ساعة بينما يبقى توقيت الخليج ومصر ثابتًا، فيصبح الفارق ساعتين بدلًا من ثلاث مع لندن. الصفحة تحسب التحويل لحظيًا من الطابع الزمني العالمي، فلا تحتاج أن تحسبها بنفسك ولا أن تجمع الساعات أو تطرحها يدويًا.",
            "لمتابعة يوم كامل، اضغط «غدًا» لترى جدول الغد بمواعيده المحوّلة، وهو أنفع من متابعة الجدول ساعة بساعة إن أردت ترتيب يومك حول مباراة معيّنة. داخل كل بطولة تُرتَّب المباريات تصاعديًا حسب موعد الانطلاق، فتظهر الأولى أولًا.",
          ],
        },
        {
          h: "الفرق بين مباريات الدوري والبطولات القارية",
          p: [
            "قد يظهر الفريق نفسه في الجدول مرتين في الأسبوع: مرة في دوريه المحلي، ومرة في بطولة قارية مثل دوري أبطال أوروبا أو دوري أبطال أفريقيا أو دوري أبطال آسيا للنخبة. هذا ليس تكرارًا في الجدول، بل مباراتان في بطولتين مختلفتين، وكل واحدة تُحتسب منفصلة في عدد مباريات اليوم.",
            "الدوري المحلي يُلعب بنظام النقاط على مدار الموسم، أما الكؤوس والبطولات القارية فبنظام خروج المغلوب أو مرحلة مجموعات ثم أدوار إقصائية. لذلك يظهر ضغط الأندية الكبيرة في بعض الأسابيع: مباراة دوري السبت ثم مباراة قارية الثلاثاء، وهذا يفسّر أيضًا تدوير التشكيل.",
            "لتمييز المباراة بسرعة، انظر إلى اسم البطولة في عنوان القسم قبل كل مجموعة، ثم إلى شارة 🏆 التي نضعها أمام البطولات المميزة. ومباريات الأندية العربية في البطولات القارية تظهر في الجدول حتى إن لم يكن دوريهم المحلي مشمولًا في المصدر، لأن البطولة القارية نفسها مغطاة.",
          ],
        },
      ],
      faqs: [
        {
          question: "لماذا يختلف عدد المباريات عن مواقع أخرى؟",
          answer:
            "العدد يتبع عدد البطولات التي يغطيها كل مصدر. نحن نستعلم عن 122 بطولة تشمل الدوريات الأوروبية الكبرى ودوري روشن السعودي والبطولات القارية الأفريقية والآسيوية وتصفيات كأس العالم، ونذكر صراحة ما لا نغطيه مثل الدوري المصري المحلي بدلًا من إخفائه.",
        },
        {
          question: "متى تُحدَّث النتيجة بعد نهاية المباراة؟",
          answer:
            "تتحول حالة المباراة من «مباشر» إلى «انتهت» مع النتيجة النهائية، ويُحدَّث الجدول تلقائيًا كل دقيقتين بعد صافرة النهاية. إن ظهرت النتيجة متأخرة، اضغط زر «تحديث» لأخذ أحدث نسخة فورًا.",
        },
      ],
    },
    en: {
      title: "Today's Football Fixtures & Live Scores",
      description:
        "Today's football fixtures and live scores in your timezone — Saudi Pro League, Champions League, CAF and AFC competitions, World Cup qualifiers. No download.",
      headings: [
        {
          h: "Kick-off times in your own timezone",
          p: [
            "The feed publishes every kick-off in UTC, and this page converts it to your device's timezone. Riyadh (UTC+3) adds three hours, Cairo (UTC+2) two, Dubai (UTC+4) four. A match listed as 20:00 in a UK schedule therefore reads 23:00 in Riyadh and 22:00 in Cairo — that gap is exactly why the same fixture seems to carry a different time on different sites.",
            "The offset widens during European summer time (late March to late October), when Europe moves an hour forward while the Gulf and Egypt stay put, so the gap with London becomes two hours instead of three. The conversion is computed live from the universal timestamp, so you never add or subtract hours by hand.",
            "To plan a whole day, switch to the Tomorrow tab and read the converted schedule at once — far easier than watching the clock if you want to build your day around one match. Inside each competition, fixtures are sorted ascending by kick-off, so the earliest is always first.",
          ],
        },
        {
          h: "League matches versus continental competitions",
          p: [
            "The same club can appear twice in one week: once in its domestic league and once in a continental competition such as the UEFA Champions League, the CAF Champions League or the AFC Champions League Elite. That is not duplication — they are two fixtures in two different competitions, each counted separately in the day's total.",
            "Domestic leagues run on accumulated points across the season, while cups and continental tournaments use knockout rounds or a group stage followed by knockouts. That is why big clubs bunch up in some weeks — a league game on Saturday and a continental tie on Tuesday — which is also why they rotate their starting eleven.",
            "To identify a match quickly, read the competition name in the section heading above each group of fixtures, and look for the 🏆 marker we place on featured competitions. Arab clubs' continental fixtures appear here even when their own domestic league is not carried by the feed, because the continental competition itself is covered.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why does the match count differ from other sites?",
          answer:
            "The count follows how many competitions each source covers. We poll 122 competitions including the major European leagues, the Saudi Pro League, the African and Asian continental tournaments and World Cup qualifiers, and we state plainly what we do not cover — such as the domestic Egyptian Premier League — rather than hiding the gap.",
        },
        {
          question: "When does a score update after full time?",
          answer:
            "The match flips from LIVE to Full time with the final score, and the table refreshes automatically every two minutes after the final whistle. If a result looks late, press Refresh to pull the newest version immediately.",
        },
      ],
    },
    tr: {
      title: "Bugünün Maçları — Fikstür ve Canlı Skorlar",
      description:
        "Bugünün maç fikstürü ve canlı skorlar kendi saat diliminizde — Suudi Pro Ligi, Şampiyonlar Ligi, CAF ve AFC turnuvaları, dünya kupası elemeleri. İndirme yok.",
      headings: [
        {
          h: "Başlama saatleri kendi saat diliminizde",
          p: [
            "Kaynak tüm başlama saatlerini UTC olarak yayınlar, bu sayfa ise cihazınızın saat dilimine çevirir. Riyad (UTC+3) üç saat, Kahire (UTC+2) iki saat, Dubai (UTC+4) dört saat ekler. İngiltere takviminde 20:00 yazan bir maç Riyad'da 23:00, Kahire'de 22:00 olarak görünür; aynı maçın siteler arasında farklı saatte görünmesinin nedeni tam olarak bu farktır.",
            "Fark, Avrupa yaz saati uygulamasında (mart sonundan ekim sonuna kadar) daha da açılır: Avrupa bir saat ileri giderken Körfez ve Mısır sabit kalır, böylece Londra ile fark üç saat yerine iki saat olur. Çevrim doğrudan evrensel zaman damgasından hesaplanır; saatleri elle toplamanız veya çıkarmanız gerekmez.",
            "Bütün bir günü planlamak için Yarın sekmesine geçip çevrilmiş programı bir kerede okuyabilirsiniz; gününüzü tek bir maça göre kurmak istiyorsanız saati saatine beklemekten çok daha pratiktir. Her turnuvanın içinde maçlar başlama saatine göre artan sırada listelenir, yani en erken maç her zaman en üstte.",
          ],
        },
        {
          h: "Lig maçları ile kıta turnuvaları arasındaki fark",
          p: [
            "Aynı kulüp bir hafta içinde iki kez görünebilir: bir kez kendi yerel liginde, bir kez de UEFA Şampiyonlar Ligi, CAF Şampiyonlar Ligi veya AFC Şampiyonlar Ligi Elite gibi bir kıta turnuvasında. Bu bir tekrar değil, iki farklı turnuvada iki ayrı maçtır ve günün toplamında ayrı ayrı sayılır.",
            "Yerel ligler sezon boyunca puan birikimiyle oynanır; kupalar ve kıta turnuvaları ise eleme turları ya da grup aşaması ardından eleme sistemiyle oynanır. Büyük kulüplerin bazı haftalarda sıkışmasının nedeni budur — cumartesi lig maçı, salı kıta eşleşmesi — ki bu aynı zamanda kadro rotasyonunu açıklar.",
            "Bir maçı hızlıca ayırt etmek için her grubun üstündeki turnuva adını okuyun ve öne çıkan turnuvaların yanına koyduğumuz 🏆 işaretine bakın. Arap kulüplerinin kıta maçları, kendi yerel ligleri kaynakta yer almasa bile burada görünür; çünkü kıta turnuvasının kendisi kapsanıyor.",
          ],
        },
      ],
      faqs: [
        {
          question: "Maç sayısı neden diğer sitelerden farklı?",
          answer:
            "Sayı, her kaynağın kaç turnuvayı kapsadığına bağlıdır. Biz büyük Avrupa ligleri, Suudi Pro Ligi, Afrika ve Asya kıta turnuvaları ve dünya kupası elemeleri dahil 122 turnuvayı sorgularız; Mısır yerel Premier Ligi gibi kapsamadığımız alanları gizlemek yerine açıkça belirtiriz.",
        },
        {
          question: "Maç bittikten sonra skor ne zaman güncellenir?",
          answer:
            "Maçın durumu CANLI'dan Bitti olarak final skoruyla değişir ve tablo son düdükten sonra her iki dakikada bir otomatik yenilenir. Sonuç geç görünürse, en yeni sürümü hemen almak için Yenile'ye basın.",
        },
      ],
    },
    id: {
      title: "Jadwal Bola Hari Ini & Skor Langsung",
      description:
        "Jadwal pertandingan hari ini dan skor langsung sesuai zona waktu Anda — Liga Pro Saudi, Liga Champions, kompetisi CAF dan AFC, kualifikasi Piala Dunia.",
      headings: [
        {
          h: "Waktu kick-off di zona waktu Anda sendiri",
          p: [
            "Sumber menerbitkan semua waktu kick-off dalam UTC, dan halaman ini mengubahnya ke zona waktu perangkat Anda. Riyadh (UTC+3) menambah tiga jam, Kairo (UTC+2) dua jam, Dubai (UTC+4) empat jam. Pertandingan yang tertulis 20:00 di jadwal Inggris muncul sebagai 23:00 di Riyadh dan 22:00 di Kairo; selisih inilah penyebab pertandingan yang sama tampak berbeda jam di berbagai situs.",
            "Selisihnya melebar selama waktu musim panas Eropa (akhir Maret hingga akhir Oktober), ketika Eropa maju satu jam sementara Teluk dan Mesir tetap, sehingga selisih dengan London menjadi dua jam alih-alih tiga. Konversinya dihitung langsung dari stempel waktu universal, jadi Anda tidak perlu menambah atau mengurangi jam secara manual.",
            "Untuk merencanakan sepanjang hari, buka tab Besok dan baca jadwal yang sudah dikonversi sekaligus — jauh lebih mudah daripada menunggu jam demi jam bila Anda ingin menyusun hari di sekitar satu pertandingan. Di dalam setiap kompetisi, pertandingan diurutkan menaik berdasarkan waktu kick-off, jadi yang paling awal selalu di atas.",
          ],
        },
        {
          h: "Beda laga liga dan kompetisi kontinental",
          p: [
            "Klub yang sama bisa muncul dua kali dalam sepekan: sekali di liga domestiknya, sekali di kompetisi kontinental seperti Liga Champions UEFA, Liga Champions CAF, atau Liga Champions AFC Elite. Itu bukan duplikasi — keduanya laga di dua kompetisi berbeda, dan masing-masing dihitung terpisah dalam total hari itu.",
            "Liga domestik berjalan dengan akumulasi poin sepanjang musim, sedangkan piala dan turnamen kontinental memakai babak gugur atau fase grup lalu babak gugur. Karena itu klub besar menumpuk laga di pekan tertentu — liga pada Sabtu, laga kontinental pada Selasa — yang juga menjelaskan rotasi pemain.",
            "Untuk mengenali laga dengan cepat, baca nama kompetisi pada judul bagian di atas setiap kelompok, lalu cari penanda 🏆 yang kami letakkan pada kompetisi unggulan. Laga kontinental klub Arab tetap muncul di sini meski liga domestiknya tidak tersedia di sumber, karena kompetisi kontinentalnya sendiri tercakup.",
          ],
        },
      ],
      faqs: [
        {
          question: "Mengapa jumlah pertandingan berbeda dari situs lain?",
          answer:
            "Jumlahnya mengikuti berapa banyak kompetisi yang dicakup tiap sumber. Kami menanyakan 122 kompetisi termasuk liga besar Eropa, Liga Pro Saudi, turnamen kontinental Afrika dan Asia serta kualifikasi Piala Dunia, dan kami menyatakan secara terbuka apa yang tidak kami cakup — seperti Liga Premier Mesir domestik — daripada menyembunyikannya.",
        },
        {
          question: "Kapan skor diperbarui setelah pertandingan usai?",
          answer:
            "Status laga berubah dari LANGSUNG menjadi Selesai dengan skor akhir, dan tabel diperbarui otomatis setiap dua menit setelah peluit akhir. Bila hasil terlihat terlambat, tekan Perbarui untuk mengambil versi terbaru segera.",
        },
      ],
    },
    fr: {
      title: "Matchs du Jour — Programme et Scores en Direct",
      description:
        "Programme des matchs du jour et scores en direct dans votre fuseau — Saudi Pro League, Ligue des Champions, compétitions CAF et AFC, éliminatoires.",
      headings: [
        {
          h: "Les heures de coup d'envoi dans votre fuseau",
          p: [
            "La source publie chaque coup d'envoi en UTC, et cette page le convertit dans le fuseau de votre appareil. Riyad (UTC+3) ajoute trois heures, Le Caire (UTC+2) deux heures, Dubaï (UTC+4) quatre heures. Un match annoncé à 20:00 dans un programme britannique s'affiche donc à 23:00 à Riyad et à 22:00 au Caire ; c'est précisément cet écart qui fait qu'une même affiche semble changer d'horaire d'un site à l'autre.",
            "Le décalage s'élargit pendant l'heure d'été européenne (fin mars à fin octobre) : l'Europe avance d'une heure tandis que le Golfe et l'Égypte restent à l'heure standard, si bien que l'écart avec Londres passe de trois à deux heures. La conversion est calculée en direct depuis l'horodatage universel : vous n'avez jamais à additionner ni retrancher des heures à la main.",
            "Pour organiser une journée entière, ouvrez l'onglet Demain et lisez le programme déjà converti d'un coup — bien plus simple que de surveiller l'horloge si vous voulez bâtir votre journée autour d'un match. À l'intérieur de chaque compétition, les rencontres sont triées par heure de coup d'envoi croissante, la plus proche en premier.",
          ],
        },
        {
          h: "Matchs de championnat et compétitions continentales",
          p: [
            "Un même club peut apparaître deux fois dans la même semaine : une fois dans son championnat national, une fois dans une compétition continentale comme la Ligue des Champions UEFA, la Ligue des Champions CAF ou la Ligue des Champions AFC Elite. Ce n'est pas un doublon : ce sont deux rencontres dans deux compétitions distinctes, chacune comptée séparément dans le total du jour.",
            "Les championnats nationaux se jouent aux points accumulés sur la saison, tandis que les coupes et les tournois continentaux utilisent des tours à élimination directe ou une phase de groupes suivie d'éliminatoires. C'est pourquoi les grands clubs se retrouvent surchargés certaines semaines — un match de championnat le samedi, une affiche continentale le mardi — ce qui explique aussi la rotation de l'effectif.",
            "Pour identifier une rencontre rapidement, lisez le nom de la compétition dans le titre de section au-dessus de chaque groupe, puis repérez le marqueur 🏆 que nous plaçons sur les compétitions mises en avant. Les affiches continentales des clubs arabes apparaissent ici même lorsque leur championnat national n'est pas couvert, car la compétition continentale elle-même l'est.",
          ],
        },
      ],
      faqs: [
        {
          question: "Pourquoi le nombre de matchs diffère-t-il d'autres sites ?",
          answer:
            "Le nombre dépend du nombre de compétitions couvertes par chaque source. Nous interrogeons 122 compétitions, dont les grands championnats européens, la Saudi Pro League, les tournois continentaux africains et asiatiques et les éliminatoires de la Coupe du Monde, et nous indiquons clairement ce que nous ne couvrons pas — comme le championnat égyptien domestique — au lieu de le masquer.",
        },
        {
          question: "Quand le score est-il mis à jour après le temps réglementaire ?",
          answer:
            "Le match passe de EN DIRECT à Terminé avec le score final, et le tableau s'actualise automatiquement toutes les deux minutes après le coup de sifflet final. Si un résultat semble en retard, appuyez sur Actualiser pour récupérer la dernière version immédiatement.",
        },
      ],
    },
  },
};
