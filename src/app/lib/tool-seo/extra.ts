import type { ToolSeoMap } from "./types";

/**
 * محتوى SEO عميق إضافي للأدوات الرقيقة في بعض اللغات.
 * ترجمة لقسم H2 من النسخة العربية — يُدمج في السجل الرئيسي (index.ts).
 */
export const extra: Record<string, ToolSeoMap> = {
  "encryption-tool": {
    tr: { headings: [
      {
        h: "Şifreleme bir parola ile nasıl çalışır?",
        p: [
          "Paroladan ek rastgele değerle bir şifreleme anahtarı türetilir, ardından mesaj anahtarla şifrelenir; ortaya güvenle iletilen veya başkası okusa bile risk olmadan saklanan okunamaz bir metin çıkar.",
          "Parolanın kendisi ne saklanır ne iletilir; sonuç çözmede ona bağlıdır ve kaybederseniz metni geri getirmenin yolu yoktur, bu yüzden parolayı mesajın kendisinde değil bir parola yöneticisinde saklayın.",
          "Tüm şifreleme ve çözme işlemleri tarayıcıda cihazınızda gerçekleştirilir; sunucu ne metni ne de parolayı görür.",
        ],
      },
      {
        h: "Güvenli kullanım kuralları",
        p: [
          "Uzun, rastgele ve size tanıdık olmayan bir parola kullanın; metni ve parolayı iki farklı kanaldan gönderin, çünkü anahtarıyla birlikte gönderilen şifreli mesajın anlamı yoktur.",
          "Kritik kural: zayıf parola şifrelemenin gücünü boşa çıkarır; modern şifreleme güçlüdür ve en büyük hata tahmin edilebilecek bir parola seçmektir.",
          "Güvenli bir yerde şifrelenmemiş bir orijinal kopya saklayın; parolasız şifrelenmiş veriler geri getirilemez.",
          "Sunucu şifreli metni görür mü?",
          "Hayır, metin ve parola tarayıcıda kalır ve yalnızca sonuç kopyalanabilir.",
          "Parolayı unutursam ne olur?",
          "Metin hiçbir şekilde geri getirilemez; parolayı güvenilir bir yöneticide saklayın.",
          "Buradaki şifreleme hassas veriler için yeterli mi?",
          "Normal kullanım, mesajlar ve kişisel kayıtlar için yeterlidir; yüksek hassasiyetli veriler cihaz ve anahtarlar için özel şifreleme çözümleri gerektirir.",
        ],
      },
    ] },
    fr: { headings: [
      {
        h: "Comment fonctionne le chiffrement par mot de passe ?",
        p: [
          "Une clé de chiffrement est dérivée du mot de passe avec une valeur aléatoire supplémentaire, puis le message est chiffré avec la clé, produisant un texte illisible qui est transmis en toute sécurité ou stocké sans risque si quelqu'un d'autre le lit.",
          "Le mot de passe lui-même n'est ni stocké ni transmis ; le résultat en dépend pour le déchiffrement et il n'existe aucun moyen de récupérer le texte si vous le perdez, c'est pourquoi conservez-le dans un gestionnaire de mots de passe et non dans le message lui-même.",
          "Toutes les opérations de chiffrement et de déchiffrement sont effectuées dans le navigateur sur votre appareil, le serveur ne voit donc ni le texte ni le mot de passe.",
        ],
      },
      {
        h: "Règles de manipulation sécurisée",
        p: [
          "Utilisez un mot de passe long, aléatoire et inconnu de vous, et envoyez le texte et le mot de passe via deux canaux différents : un message chiffré envoyé avec sa clé n'a aucun sens.",
          "La règle décisive : la faiblesse du mot de passe annule la force du chiffrement. Le chiffrement moderne est puissant, et la plus grande erreur consiste à choisir un mot de passe devinable.",
          "Conservez une copie originale non chiffrée dans un endroit sûr, car les données chiffrées sans mot de passe sont impossibles à récupérer.",
          "Le serveur voit-il le texte chiffré ?",
          "Non, le texte et le mot de passe restent dans le navigateur et seul le résultat peut être copié.",
          "Que se passe-t-il si j'oublie le mot de passe ?",
          "Le texte ne peut être récupéré d'aucune manière, conservez donc le mot de passe dans un gestionnaire fiable.",
          "Le chiffrement ici est-il suffisant pour les données sensibles ?",
          "Il suffit pour un usage courant, les messages et les sauvegardes personnelles, tandis que les données hautement sensibles nécessitent des solutions de chiffrement spécialisées pour l'appareil et les clés.",
        ],
      },
    ] },
  },
  "date-duration": {
    tr: { headings: [
      {
        h: "İki tarih arasındaki farkı doğru hesaplama",
        p: [
          "Gün cinsinden fark, iki tarih arasındaki basit çıkarma işlemidir; kısa sürelerde (bildirim süresi veya ödeme vadesi gibi) hesaplanması en kolay ve en doğru yöntemdir.",
          "Ay ve yıl cinsinden fark ise ayların gün sayılarının farklı olması nedeniyle özel kurallar gerektirir; ay farkı, gün sayısının 30'a bölünmesine eşit değildir. Bu nedenle süre genellikle gün olarak hesaplanır, ardından takvim aylarıyla yorumlanır.",
          "İş sürelerinde ise hafta tatilleri ile cuma-cumartesi veya ülkeye göre pazar günleri hariç tutulur; bu, takvim süresi ile iş süresi arasındaki temel farktır.",
        ],
      },
      {
        h: "Pratik kullanımlar",
        p: [
          "Belirli bir süre sonraki vade tarihini hesaplama, tazminat veya ikramiye hakkı için hizmet süresini ölçme, garanti ve bakım süresi ile yenileme tarihlerini takip etme.",
          "Resmi yazışmalarda süreyi gün cinsinden hesaplayın; çünkü aylar birbirine eşit değildir ve ay sınırları üzerinden zihinsel hesaplamadan kaçının.",
          "Tatil günleri süreye dahil edilir mi?",
          "Takvim süresinde tüm günler dahil edilir; iş süresinde ise ülkeye göre haftalık tatiller ve resmi tatiller hariç tutulur.",
          "Aylar arasındaki gün sayısı neden farklıdır?",
          "Çünkü ayların gün sayısı 28 ile 31 arasında değişir ve şubat ayı artık yılda değişir.",
          "Bir süre sonraki vade tarihini nasıl hesaplarım?",
          "Başlangıç tarihini ve gün sayısını girin; sonuç, gün adıyla birlikte vade tarihi olur veya takvimsel sonuç için ay cinsinden süreyi kullanın.",
        ],
      },
    ] },
    fr: { headings: [
      {
        h: "Calcul précis de la différence entre deux dates",
        p: [
          "La différence en jours est la simple soustraction entre les deux dates ; c'est le calcul le plus facile et le plus précis pour les courtes durées comme un délai de préavis ou une échéance de paiement.",
          "Quant à la différence en mois et en années, elle nécessite des règles particulières en raison de la variation du nombre de jours des mois ; la différence en mois n'équivaut pas au nombre de jours divisé par 30, c'est pourquoi la durée est généralement calculée en jours puis interprétée en mois calendaires.",
          "Dans les durées de travail, les jours de congé, le vendredi et le samedi ou le dimanche selon le pays sont exclus, ce qui constitue une différence essentielle entre la durée calendaire et la durée de travail.",
        ],
      },
      {
        h: "Utilisations pratiques",
        p: [
          "Calculer la date d'échéance après une durée déterminée, mesurer l'ancienneté pour l'octroi d'une indemnité ou d'une prime, suivre la durée de garantie et de maintenance ainsi que les dates de renouvellement.",
          "Calculez la durée en jours dans les correspondances officielles car les mois ne sont pas équivalents entre eux, et évitez le calcul mental à travers les limites des mois.",
          "Les jours de congé sont-ils comptés dans la durée ?",
          "Dans la durée calendaire, tous les jours sont comptés ; dans la durée de travail, les congés hebdomadaires et les jours fériés officiels sont exclus selon le pays.",
          "Pourquoi le nombre de jours diffère-t-il d'un mois à l'autre ?",
          "Parce que le nombre de jours des mois varie entre 28 et 31, et le mois de février change lors d'une année bissextile.",
          "Comment calculer la date d'échéance après une durée ?",
          "Saisissez la date de début et le nombre de jours ; le résultat est la date d'échéance avec le nom du jour, ou utilisez la durée en mois pour un résultat calendaire.",
        ],
      },
    ] },
  },
  "temperature-converter": {
    tr: { headings: [
      {
        h: "Isı birimleri arasındaki dönüşüm formülleri",
        p: [
          "Santigrattan Fahrenhayt'a: 9 ile çarpın, 5'e bölün ve 32 ekleyin. Fahrenhayt'tan Santigrat'a: 32 çıkarın, 5 ile çarpın ve 9'a bölün.",
          "Santigrattan Kelvin'e: 273.15 ekleyin; tersi için 273.15 çıkarın. Kelvin, mutlak sıfırdan başlayan mutlak bir ölçek olduğu için derece Santigrat veya negatif değerlerle kullanılmaz.",
        ],
      },
      {
        h: "Dönüşümü zihinden hatırlamayı kolaylaştıran referans noktaları",
        p: [
          "Sıfır Santigrat, suyun donma noktası olan 32 Fahrenhayt'a eşittir; 100 Santigrat ise deniz seviyesi basıncında kaynama noktası olan 212 Fahrenhayt'a eşittir.",
          "37 Santigrat, normal vücut sıcaklığı olan 98.6 Fahrenhayt'a eşittir; 40 Santigrat ise çocukta veya yetişkinde tıbbi dikkat gerektiren sınır olan 104 Fahrenhayt'a eşittir.",
          "25 Santigrat'ı Fahrenhayt'a nasıl çeviririm?",
          "25 × 9 ÷ 5 = 45, ardından 45 + 32 = 77 Fahrenhayt.",
          "Normal vücut sıcaklığı Fahrenhayt cinsinden kaçtır?",
          "Yaklaşık 98.6 Fahrenhayt olup yaklaşık 37 Santigrat'a denktir.",
          "Kelvin negatif değer alır mı?",
          "Hayır, sıfır Kelvin teorik olarak mümkün olan en düşük sıcaklık olan mutlak sıfırdır ve bundan daha düşük değerler yoktur.",
        ],
      },
    ] },
    fr: { headings: [
      {
        h: "Équations de conversion entre les unités de température",
        p: [
          "De Celsius à Fahrenheit : multipliez par 9, divisez par 5, puis ajoutez 32. De Fahrenheit à Celsius : soustrayez 32, multipliez par 5, puis divisez par 9.",
          "De Celsius à Kelvin : ajoutez 273,15 ; l'inverse se fait en soustrayant 273,15. Le Kelvin ne s'utilise ni en degrés Celsius ni avec des valeurs négatives, car c'est une échelle absolue qui commence au zéro absolu.",
        ],
      },
      {
        h: "Points de référence pour mémoriser la conversion mentalement",
        p: [
          "Zéro Celsius équivaut à 32 Fahrenheit, le point de congélation de l'eau, et 100 Celsius équivaut à 212 Fahrenheit, son point d'ébullition au niveau de la mer.",
          "37 Celsius équivaut à 98,6 Fahrenheit, la température corporelle normale, et 40 Celsius équivaut à 104 Fahrenheit, un seuil qui nécessite une attention médicale chez l'enfant ou l'adulte.",
          "Comment convertir 25 Celsius en Fahrenheit ?",
          "25 × 9 ÷ 5 = 45, puis 45 + 32 = 77 Fahrenheit.",
          "Combien vaut la température corporelle normale en Fahrenheit ?",
          "Environ 98,6 Fahrenheit, ce qui équivaut approximativement à 37 Celsius.",
          "Le Kelvin peut-il avoir une valeur négative ?",
          "Non, zéro Kelvin est le zéro absolu et la température la plus basse théoriquement possible ; il n'existe aucune valeur inférieure.",
        ],
      },
    ] },
  },
  "percentage-calculator": {
    tr: { headings: [
      {
        h: "Üç Temel Yüzde Problemi Türü",
        p: [
          "Birinci tür: 200'ün %15'i kaçtır? Çözüm, yüzdeyi değerle çarpıp 100'e bölmektir; sonuç 30'dur. Bu, indirim, komisyon ve vergi hesaplamalarında en yaygın kullanılan yöntemdir.",
          "İkinci tür: 30, 200'ün yüzde kaçıdır? Çözüm, parçayı bütüne bölüp 100 ile çarpmaktır; sonuç %15'tir. Bu, başarı oranı ve hedeflenen miktara göre gerçekleşme oranı hesaplamalarında kullanılır.",
          "Üçüncü tür: Bir değer 200'den 250'ye çıktığında artış oranı nedir? Çözüm, 50'lik farkı orijinal değer olan 200'e bölüp 100 ile çarpmaktır; oran %25'tir. Unutmayın, payda her zaman yeni değer değil, orijinal değerdir.",
        ],
      },
      {
        h: "Değişim Oranlarında Yaygın Payda Hatası",
        p: [
          "En yaygın hesaplama hatası, farkı yeni değere bölmektir; bu, gerçek orandan daha düşük bir yüzde verir. 100'den 80'e düşüş %25 değil, %20'lik bir azalmadır.",
          "Ayrıca aynı oranda artış ve ardından azalışın değeri orijinal haline döndürmediğine dikkat edin: 100 %20 artarak 120 oldu, sonra %20 azalarak 100 değil 96 oldu.",
          "Yüzde indirimi nasıl hesaplarım?",
          "İndirim tutarını bulmak için orijinal fiyatı yüzdeyle çarpıp 100'e bölün, ardından fiyattan çıkarın.",
          "Artış oranı ile göreli fark arasındaki fark nedir?",
          "Artış oranı orijinal değer üzerinden ölçülür; göreli fark ise iki değer arasındaki farkı bunların ortalamasına oran olarak ölçer.",
          "Yüzdeyi kesre veya ondalık sayıya nasıl dönüştürürüm?",
          "Yüzdeyi 100'e bölün: %25, 0,25'e ve dörtte bir kesrine eşittir.",
        ],
      },
    ] },
    fr: { headings: [
      {
        h: "Les trois types de problèmes de pourcentage",
        p: [
          "Premier type : combien vaut 15 % de 200 ? La solution consiste à multiplier le pourcentage par la valeur puis à diviser par 100, ce qui donne 30. C'est l'usage le plus courant pour calculer une remise, une commission et une taxe.",
          "Deuxième type : 30 représente quel pourcentage de 200 ? La solution consiste à diviser la partie par le tout puis à multiplier par 100, ce qui donne 15 %. C'est ce qui est utilisé pour calculer un taux de réussite et un taux d'accomplissement par rapport à l'objectif.",
          "Troisième type : une valeur est passée de 200 à 250, quel est le pourcentage d'augmentation ? La solution consiste à diviser la différence 50 par la valeur initiale 200 puis à multiplier par 100, ce qui donne 25 %. Rappelez-vous que le dénominateur est toujours la valeur initiale, jamais la nouvelle.",
        ],
      },
      {
        h: "L'erreur fréquente de dénominateur dans les taux de variation",
        p: [
          "L'erreur de calcul la plus fréquente consiste à diviser la différence par la nouvelle valeur, ce qui donne un pourcentage inférieur à la réalité ; ainsi, la baisse de 100 à 80 est une diminution de 20 % et non de 25 %.",
          "Attention aussi au fait qu'une augmentation puis une diminution du même pourcentage ne ramènent pas à la valeur initiale : 100 a augmenté de 20 % pour devenir 120, puis a diminué de 20 % pour devenir 96 et non 100.",
          "Comment calculer une remise en pourcentage ?",
          "Multipliez le prix initial par le pourcentage puis divisez par 100 pour obtenir le montant de la remise, puis soustrayez-le du prix.",
          "Quelle est la différence entre le taux d'augmentation et l'écart relatif ?",
          "Le taux d'augmentation se mesure sur la valeur initiale, tandis que l'écart relatif mesure l'ampleur de la différence entre deux valeurs en pourcentage de leur moyenne.",
          "Comment convertir un pourcentage en fraction ou en décimal ?",
          "Divisez le pourcentage par 100 : ainsi, 25 % équivaut à 0,25 et à la fraction un quart.",
        ],
      },
    ] },
  },
  "name-generator": {
    tr: { headings: [
      {
        h: "Kullanıma uygun bir isim nasıl seçilir?",
        p: [
          "İyi bir isim telaffuzu kolay, yazımı net, dilde veya kültürel bağlamda birden fazla aykırı anlam taşımayan ve sıradan dilde talep ve yazım sırasında tekrarlanabilen bir isimdir.",
          "İsimleri üç adımda test edin: yüksek sesle söyleyin, açıklama yapmadan yazdıran birine yazdırın ve kesin karar vermeden önce arama motorunda ve marka arama uygulamasında arayın.",
          "Markalar için, benzersiz kılınabilen az harfli isimler tercih edilir; yasal olarak korunması zor ve ticari olarak ayırt edilemeyen çok genel kelimelerden kaçının.",
        ],
      },
      {
        h: "Stil üretimi belirler",
        p: [
          "Geleneksel Arapça isim stili köken ve anlam arar, modern isim stili telaffuz hafifliği ve akıcılık arar, şirket isim stili benzersizlik ve kısalık arar.",
          "Üretimden önce stilin netliği öneri sayısından daha önemlidir; stili, başlangıcı ve tercih edilen harfleri seçin, ardından hızlıca seçim yapmak için sınırlı sayıda isteyin.",
          "İsimlerin yasal olarak kullanılabilirliği garanti mi?",
          "Hayır, öneri seçim için bir liste üretir; resmi kullanımdan önce ticaret sicili ve marka kontrolü hâlâ bir adımdır.",
          "Arapça ve İngilizce isimler birlikte üretilebilir mi?",
          "Evet, isim birden fazla biçimde üretilebilir ve telaffuz ile yazım birlikte test edilebilir.",
          "Harf sayısı veya ilk harf belirlenebilir mi?",
          "Evet, başlangıcı, uzunluğu veya hece stilini belirlemek sonuçları daraltır ve istediğinize yaklaştırır.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Bagaimana memilih nama yang layak digunakan?",
        p: [
          "Nama yang baik mudah diucapkan, jelas saat ditulis, tidak mengandung lebih dari satu makna yang bertentangan dalam bahasa atau konteks budaya, dan memungkinkan pengulangan lidah biasa dalam permintaan dan penulisan.",
          "Uji nama dengan tiga langkah: ucapkan dengan lantang, tuliskan untuk pendengar yang menuliskannya tanpa penjelasan, dan cari di mesin pencari serta aplikasi pencarian merek dagang sebelum memutuskan.",
          "Untuk merek dagang, utamakan nama dengan sedikit huruf yang dapat dibuat unik, dan hindari kata yang terlalu umum yang sulit dilindungi secara hukum dan tidak dapat dibedakan secara komersial.",
        ],
      },
      {
        h: "Pola menentukan pembuatan",
        p: [
          "Pola nama Arab tradisional mencari asal dan makna, pola nama modern mencari ringannya pengucapan dan kelancaran, dan pola nama perusahaan mencari keunikan dan keringkasan.",
          "Kejelasan pola sebelum pembuatan lebih penting daripada jumlah saran, jadi pilih pola, awalan, dan huruf yang disukai lalu minta jumlah terbatas agar cepat memilih.",
          "Apakah nama dijamin tersedia secara hukum?",
          "Tidak, saran menghasilkan daftar untuk dipilih, dan pemeriksaan catatan perdagangan serta merek dagang tetap menjadi langkah sebelum penggunaan resmi.",
          "Apakah bisa membuat nama dalam bahasa Arab dan Inggris sekaligus?",
          "Ya, dan nama dapat dibuat dalam lebih dari satu format untuk diuji dalam pengucapan dan penulisan sekaligus.",
          "Apakah bisa menentukan jumlah huruf atau huruf pertama?",
          "Ya, menentukan awalan, panjang, atau pola suku kata mempersempit hasil dan mendekatkannya pada yang Anda inginkan.",
        ],
      },
    ] },
  },
  "bmi-calculator": {
    tr: { headings: [
      {
        h: "Vücut kitle indeksi nasıl hesaplanır ve sonucun anlamı",
        p: [
          "Vücut kitle indeksi = kilogram cinsinden ağırlık ÷ (metre cinsinden boy)². Örnek: 70 kg ağırlık ve 1,70 m boy → 70 ÷ 2,89 = 24,2. Sonuç, bir yetişkinin kilo durumunu tanımlayan tek bir sayıdır; çünkü ağırlığı boyla karşılaştırır ve farklı kişilerin tek bir ölçütle karşılaştırılmasına olanak tanır.",
          "İndeks, kilo ile ilişkili istatistiksel riski ölçer: sağlıklı aralığın üzerine çıktıkça tip 2 diyabet, yüksek tansiyon ve kalp hastalıkları olasılığı artar; aşırı düştükçe yetersiz beslenme ve osteoporoz riski artar. Ancak bu bir teşhis değildir; yağın yerini de kas oranını da ölçmez, bunu aşağıdaki paragraflar açıklar.",
        ],
      },
      {
        h: "Dünya Sağlık Örgütü'ne göre vücut kitle indeksi sınıflandırma tablosu",
        p: [
          "Kabul edilen sınıflandırma: 18,5'in altı = zayıf. 18,5 ile 24,9 arası = normal kilo. 25 ile 29,9 arası = fazla kilo. 30 ile 34,9 arası = birinci derece obezite. 35 ile 39,9 arası = ikinci derece obezite. 40 ve üzeri = üçüncü derece morbid obezite.",
          "Arap pazarı için önemli not: Dünya Sağlık Örgütü Asya kökenliler için farklı sınırlar belirler; buna göre fazla kilo 23 ile 24,9 arası, obezite ise 25 ve üzeri kabul edilir; çünkü Asya bedeni diyabet ve lipit komplikasyonlarını Avrupalıdan daha düşük bir indekste gösterir. Bu nedenle bazı Arap kaynaklarında normal indeks sınırını 23 olarak bulabilirsiniz.",
        ],
      },
      {
        h: "Sağlık Bakanlığı vücut kitle indeksi hesabı ve özel durumlar",
        p: [
          "Bölgedeki sağlık bakanlıkları platformlarında ve birinci basamak kliniklerinde aynı denklemi kullanır; çünkü bu, maliyetsiz ve ekipmansız taramada kullanılan hızlı bir tarama aracıdır. Ancak yalnızca tarama için kullanılır ve aralık dışındaki her indeks ek ölçümlerle desteklenir: bel çevresi, yağ oranı ve tetkikler (açlık kan şekeri, tam lipit profili).",
          "Denklemin olduğu gibi uygulanmadığı kişiler: sporcular ve yüksek kas kütlesine sahip olanlar (indeks yağı fazla tahmin eder çünkü kas yağdan daha ağırdır), asit veya ödem hastaları, hamile kadınlar ve çocuklar ile ergenler; onlarda denklem yerine büyüme eğrileri ve aynı cinsiyette yaş karşılaştırması kullanılır.",
        ],
      },
      {
        h: "Erkekler, kadınlar ve yaşlılar için vücut kitle indeksi hesabı",
        p: [
          "Denklem her iki cinsiyet için aynıdır, ancak yorum farklıdır: kadınlar aynı indekste erkeklerden biraz daha yüksek normal yağ oranına sahiptir; yaşlılar ise yaşla birlikte kas kütlesini kaybeder, bu da indeksin aynı sayıda artan karın yağını gizlemesine yol açar. Bu nedenle 65 yaş ve üzerinde 23–28 aralığı, bel çevresi ve fiziksel güç takibiyle birlikte tercih edilir.",
          "2 ile 19 yaş arasındaki çocuklarda yetişkin sınırları kesinlikle kullanılmaz: aynı sonuç hesaplanır ve ardından yaşa özgü yüzdeliklerle (persentil) karşılaştırılır; indeks 5. ile 85. persentil arasında normal, 85'in üzerinde fazla kilo, 95'in üzerinde obezite kabul edilir.",
        ],
      },
      {
        h: "Vücut kitle indeksinin ölçmediği şeyler",
        p: [
          "İndeks size yağın nerede olduğunu söylemez. Organların çevresindeki karın yağı (visseral yağ), indeks aynı olsa bile kalça ve uyluk yağından daha tehlikelidir; bu nedenle bel çevresi ölçümü eklenir: erkeklerde 102 cm, kadınlarda 88 cm üzeri yüksek risk; Arap toplumunda daha sıkı sınırlar kullanılır (erkeklerde 94 cm, kadınlarda 80 cm).",
          "Belin boya oranı ölçümünü de ekleyin: ideal oran 0,5'in altındadır, yani bel çevreniz boyunuzun yarısından az olmalıdır. Güvenilir bir ölçüm cihazı varsa yağ oranı ölçümünü de ekleyin. Üçü birlikte (BMI + bel çevresi + yağ oranı) doğru bir tablo verir; biri tek başına yeterli değildir.",
        ],
      },
      {
        h: "Vücut kitle indeksi hesaplama programı — ve sayının size söylemediği şeyler",
        p: [
          "Vücut kitle indeksi hesaplama programı hızlı tek bir sonuç verir, ancak anlamı sınırlıdır: denklem yalnızca ağırlığı boyun karesine böler; yağ oranı, dağılımı veya kas kütlesi hakkında hiçbir şey bilmez. Bu nedenle bir vücut geliştirici en iyi sağlık durumundayken fazla kilolu olarak sınıflandırılabilir; ince yapılı bir kişi ise yüksek visseral yağa sahip olabilir.",
          "Sayı tek başına yeterli olmadığı için ona basit bir ölçüm ekleyin: bel çevresi. Riski gerçekten artıran sayı erkeklerde 94 santimetre, kadınlarda 80 santimetre ve üzeridir; çünkü bu, vücut şeklinde belirgin olmayan deri altı yağından daha tehlikeli olan organlar çevresindeki iç yağa işaret eder.",
          "Programı bir çocuk veya ergen takibi için kullanırsanız referans değerler tamamen farklıdır: 18 yaş altında sonuç, yetişkinlere özel sınıflandırmalara göre değil yaş ve cinsiyete göre büyüme eğrileri (persentiller) üzerinden okunur. 10 yaşındaki bir çocuk için 22 sayısı, 40 yaşındaki bir erkek için aynı anlama gelmez.",
        ],
      },
      {
        h: "Erkekler için vücut kitle indeksi — neden kadınlardan farklıdır",
        p: [
          "Erkekler için vücut kitle indeksi hesabı, aynı yağ oranında kadınlardan daha yüksek bir sayı verir; çünkü vücut kompozisyonu farklıdır: erkek genellikle daha fazla kas kütlesine ve daha yoğun kemiklere sahiptir; kadın ise hormonal yapı ve üreme işlevleri gereği daha yüksek temel yağa sahiptir. Bu nedenle erkek için beklenen sağlıklı referans, normal aralığın ortasına yakın biraz daha yüksektir.",
          "Bu nedenle sayınızı hayat arkadaşınızın veya arkadaşınızın sayısıyla değil, aralıkla soyut sayısal olarak karşılaştırın: 18,5'in altı zayıf, 18,5 ile 24,9 arası normal kilo, 25 ile 29,9 arası fazla kilo, 30 ve üzeri seviyeleriyle obezite. Bu sınırlar her iki cinsiyet için aynıdır, ancak ideal sağlıklı sınırlar aralarında biraz farklıdır.",
          "Antrenman yapan erkeklerin bilmesi önemlidir: vücut kitle indeksi yağdan daha yavaş hareket eder; saf kas artışı sayıyı yükseltebilir ve ilerleme gerileme gibi görünebilir; yağ kaybı ise kası yağdan daha fazla azaltabilir. Bel çevresini ve üst vücut ölçümlerini birlikte izleyin; bunlar tek bir sayıdan daha doğrudur.",
          "Vücut kitle indeksimi denklemle kendim nasıl hesaplarım?",
          "Kilogram cinsinden ağırlığınızı metre cinsinden boyunuzun karesine bölün. Örnek: 80 kg ÷ (1,75 × 1,75 = 3,06) = 26,1 yani fazla kilo. Boy santimetre cinsindense önce 100'e bölerek metreye çevirin veya sonuç ve sınıflandırma için doğrudan yukarıdaki vücut kitle indeksi hesaplayıcısını kullanın.",
          "Vücut kitle indeksi sporcular ve kaslı kişiler için doğru mu?",
          "Hayır, indeks büyük kas kütlesine sahip kişilerde yağı fazla tahmin eder; çünkü kas aynı hacimde yağdan daha ağırdır. İndeksi 28 olan bir vücut geliştiricinin yağ oranı yalnızca %10 olabilir. Bu durumda yalnızca indekse güvenmek yerine yağ oranı ölçümünü ve bel çevresini kullanın.",
          "Kadınlar için normal vücut kitle indeksi nedir?",
          "Erkekler için kabul edilen aralığın aynısı, yani 18,5 ile 24,9 arası; çünkü denklem cinsiyetler arasında ayrım yapmaz; ancak kadınlarda normal yağ oranının biraz daha yüksek olduğunu unutmayın. 25 ile 29,9 arası fazla kilo, 30 ve üzeri obezitedir. Hamilelerde indeks kullanılmaz; izin verilen kilo artışını belirlemek için hamilelik öncesi vücut kitle indeksi kullanılır.",
          "Sağlık Bakanlığı vücut kitle indeksi hesabı aynı tabloyu mu kullanıyor?",
          "Evet, Arap sağlık bakanlıkları aynı küresel denklemi ve aynı tarama sınırlarını kullanır; birinci basamak kliniklerinde hızlı tarama aracı olarak kullanır ve normal aralığın dışına çıkıldığında tetkiklere ve tamamlayıcı ölçümlere yönlendirir.",
          "Çocuklar için normal vücut kitle indeksi kaçtır?",
          "2 ile 19 yaş arasındaki çocuklarda yetişkin sayıları kullanılmaz: indeks aynı denklemle hesaplanır ve ardından yaş ve cinsiyete göre büyüme eğrileriyle karşılaştırılır; 5. ile 85. persentil arası normal, 85 ile 95 arası fazla kilo, 95'in üzeri obezitedir. Aralık dışındaki her okuma için çocuk doktoruna başvurun.",
          "Hesaplayıcı ücretsiz mi ve kitlemi hesaplamak için neye ihtiyacım var?",
          "Hesaplayıcı tamamen ücretsizdir ve kayıt gerektirmez; yalnızca kilogram cinsinden ağırlığınıza ve santimetre cinsinden boyunuza ihtiyacınız vardır. Sonuç, boyunuza karşılık gelen sağlıklı kilo ve sınıflandırmayla birlikte hemen görünür; verileriniz herhangi bir sunucuya gönderilmez çünkü hesaplama tarayıcınızda gerçekleşir.",
          "Vücut kitle indeksi hesaplama programı sağlığım hakkında karar vermek için yeterli mi?",
          "Hayır, sayı bir ön tarama göstergesidir, teşhis değildir. Ona bel çevresini, aile geçmişini ve düzenli tetkikleri (açlık kan şekeri, trigliserit, tansiyon) ekleyin. Sayı normalse ve bel çevresi yüksekse, rahatlama değil dikkat gerektiren bir durumdasınız.",
          "Erkekler için vücut kitle indeksi hesabı denklemde kadın hesaplayıcısından farklı mı?",
          "Denklem her iki cinsiyet için aynıdır (ağırlığın boyun karesine bölünmesi); fark hesaplamada değil yorumda ve sağlıklı aralık sınırlarındadır. Hesaplayıcıya cinsiyeti girin çünkü bazı araçlar her cinsiyete özel referans aralıkları gösterir.",
          "Vücut kitle indeksinin yetersizliğini telafi eden en iyi ölçüm nedir?",
          "Belin boya oranı: bel çevrenizi boyunuza bölün, sonuç 0,5'in altında olmalıdır. Mezura ile yapılan tek bir ölçüm, vücut kitle indeksini on kez yeniden hesaplamaktan daha fazla değerlendirmenizi iyileştirir.",
        ],
      },
    ] },
  },
  "pdf-compressor": {
    tr: { headings: [
      {
        h: "Ücretsiz PDF sıkıştırma — Fazla boyut nereden geliyor?",
        p: [
          "Sıkıştırmadan önce boyutun nerede olduğunu bilin: Gömülü görseller, görsel içeren herhangi bir PDF'nin boyutunun genellikle %70–90'ını alır, ardından gömülü yazı tipleri ve belgenin önceki kopyalarından kalan artıklar gelir. Bu nedenle ücretsiz PDF sıkıştırma, taranmış ve görselli dosyalarda çok etkilidir, saf metin dosyalarında ise etkisi zayıftır çünkü metnin kendisi zaten temel bir boyut oluşturmaz.",
          "Dijital dosya okuyucu tek başına sorunun nerede olduğunu belirlemek için yeterli değildir: 50 sayfalık 300 nokta/inç taranmış bir belge yüzlerce megabayt tutar, aynı belge 150 nokta/inç ile ekranda iyi okunur kalır ve yirmi megabaytı geçmez. Bu yüzden en akıllı sıkıştırma sıkıştırma algoritmasından değil tarama çözünürlüğünden başlar.",
          "Yazı tipleri başka bir kısmı açıklar: Çok sayıda yazı tipi veya tüm ağırlıklarıyla tam Arapça yazı tipleri gömülürse her yazı tipi dosyanın içinde tamamen saklanır. İyi dışa aktarma programlarının yaptığı yazı tipi alt kümeleme (Subsetting) bunu çözer, ancak sıkıştırma anında değil dosya oluşturma anında ayar gerektirir.",
        ],
      },
      {
        h: "PDF'yi 1 MB veya 2 MB'a sıkıştırma — seviye nasıl seçilir",
        p: [
          "Belge sunulmasını isteyen sitelerin çoğu 1 MB, 2 MB veya 5 MB gibi katı bir boyut sınırı koyar. Sınır katı olduğunda PDF'yi 1 MB'a sıkıştırın, payınız olduğunda ve belgenin daha yüksek netlik gerektiren görseller içerdiğini bildiğinizde PDF'yi 2 MB'a sıkıştırın.",
          "Pratik kural: Daha küçük hedef, belge içindeki görseller için daha düşük çözünürlük demektir. 5 MB'tan 2 MB'a inmek metin belgelerinde neredeyse gözle görülmez, ancak görselli bir belgede 0.5 MB'a inmek yakınlaştırmaya çalıştığınızda harflerin çevresinde belirgin bulanıklık gösterir.",
          "Dosya aynı anda hem metin sayfaları hem de görseller içeriyorsa önce bölün: Görsel sayfaları güçlü bir seviyeyle sıkıştırın, metin sayfalarını olduğu gibi bırakın ve sonra ikisini birleştirin. Bu yöntem karma belgelerde boyut ile netlik arasında en iyi dengeyi verir.",
        ],
      },
      {
        h: "PDF'yi çevrimiçi güvenle sıkıştırma — dosyaları yüklemeden",
        p: [
          "Çevrimiçi PDF sıkıştırma hizmetlerinin çoğu dosyaları sunucularına yükler ve bir saat veya bir gün sonra siler. Bu genel bir dosyada kabul edilebilir, ancak sözleşmelerde, faturalarda, hasta kayıtlarında veya kimlik verisi içeren belgelerde kabul edilemez. Bu araçta dosya hiç yüklenmez: Sıkıştırma tarayıcınızın içinde yapılır.",
          "Kullanılan teknik, görselleri yeterli en hassas çözünürlükte JPEG formatına yeniden kodlamak, dosya yapısından gereksiz verileri çıkarmak ve orijinal metni aranabilir tutmaktır. Belge görsellere dönüştürülmez, bu nedenle kopyalama, arama veya bağlantılara tıklama yeteneğini kaybetmezsiniz.",
          "Paylaşmadan önce her zaman sonucu kontrol edin: Sıkıştırılmış dosyayı açın, tüm sayfalarda gezinin ve sayıların, imzaların ve mühürlerin net olduğundan emin olun. Bazı belgelerin boyutunun büyük kalması gerekir, kalite öncelikliyse 8 MB'lık bir dosya göndermekte sorun yoktur.",
          "Sıkıştırma metni siler mi veya dosyayı görsele mi dönüştürür?",
          "Hayır, metin aranabilir ve kopyalanabilir vektörel metin olarak kalır, sıkıştırma görseller ve dosya yapısındaki fazla veriler üzerinde gerçekleşir. Belgeyi görsele dönüştürseydik içinde arama yapamaz ve bağlantıların çalıştığını göremezdik.",
          "Ücretsiz PDF sıkıştırma sonrası dosya boyutu gerçekte ne kadar düşer?",
          "Taranmış ve görselli belgelerde düşüş genellikle %50 ile %90 arasındadır. Görselsiz saf metin belgelerinde düşüş küçüktür (%5–20) çünkü metin zaten temel bir boyut kaplamaz, bu durumda sorun aslında boyut değildir.",
          "Dosya parola ile korunuyorsa sıkıştırma işe yarar mı?",
          "Şifrelenmiş dosya parola ile açılmalı ve sıkıştırmadan önce korumasız yeni bir kopya olarak kaydedilmelidir. Sıkıştırma kilitli dosyalarda çalışmaz, korumanın amacı içeriğin otomatik işlenmesini, buna sıkıştırma da dahil, engellemektir.",
          "Çok sayıda görsel içeren bir belgenin boyutunu küçültmenin en iyi yolu nedir?",
          "Önce görsellerin kendisini sıkıştırın: Görselleri eklemeden önce çözünürlüklerini 150 nokta/inç'e düşürün veya belgeyi daha düşük çözünürlükte dışa aktarın. Görsel çözünürlüğünü düşürmek, belge oluşturulduktan sonra çalışan herhangi bir sıkıştırma algoritmasından çok daha büyük etki verir.",
        ],
      },
    ] },
    en: { headings: [
      {
        h: "Free PDF compression — where does the extra size come from?",
        p: [
          "Before you compress, know where the size lies: embedded images usually take up 70–90% of the size of any PDF that contains images, then embedded fonts, then leftover copies from previous versions of the document. That is why free PDF compression is very effective on scanned and image files, and has little effect on pure text files because the text itself does not constitute size to begin with.",
          "A digital file reader alone is not enough to determine where the problem is: a scanned document at 300 dots per inch for 50 pages reaches hundreds of megabytes, while the same document at 150 dots per inch remains perfectly readable on screen and does not exceed twenty megabytes. So the smartest compression starts from scan resolution, not from the compression algorithm.",
          "Fonts explain another part: if you embed many fonts or full Arabic fonts with all their weights, each font is stored in full inside the file. Font subsetting, which good export programs perform, solves this, but it needs to be set at file creation time, not at compression time.",
        ],
      },
      {
        h: "Compress PDF to 1 MB or 2 MB — how to choose the level",
        p: [
          "Most sites that require document submission set a strict size limit such as 1 MB, 2 MB, or 5 MB. Request compress PDF to 1 MB when the limit is strict, and compress PDF to 2 MB when you have some margin and know the document contains images that need higher clarity.",
          "The practical rule: a smaller target means lower image resolution inside the document. Going down from 5 MB to 2 MB is barely visible to the eye in text documents, while going down to 0.5 MB in an image-heavy document shows clear blurring around the letters if you try to zoom in.",
          "If the file contains both text pages and images, split it first: compress the image pages at a strong level, leave the text pages as they are, then merge the two. This method gives the best balance between size and clarity in mixed documents.",
        ],
      },
      {
        h: "Compress PDF online safely — without uploading files",
        p: [
          "Most compress PDF online services upload files to their servers and then delete them after an hour or a day. This is acceptable for a public file, but it is not acceptable for contracts, invoices, patient records, or documents containing identity data. In this tool the file is not uploaded at all: compression happens inside your browser.",
          "The technique used is re-encoding images to JPEG at the lowest sufficient resolution, dropping unnecessary data from the file structure, and keeping the original text searchable. The document is not converted to images, so you do not lose the ability to copy, search, or click links.",
          "Before sharing, always check the output: open the compressed file, go through all the pages, and make sure the numbers, signatures, and stamps are clear. Some documents need to stay large, and there is no problem sending an 8 MB file if quality is the priority.",
          "Does compression delete the text or turn the file into an image?",
          "No, the text remains vector text that can be searched and copied, and compression applies to the images and excess data in the file structure. If we converted the document to an image, you would not be able to search it and you would not find the links working.",
          "How much does the file size actually drop after free PDF compression?",
          "In scanned and image documents the reduction usually ranges between 50% and 90%. In pure text documents without images the reduction is slight (5–20%) because the text does not take up size to begin with, and in this case the problem is not size in the first place.",
          "Does compression help if the file is password-protected?",
          "An encrypted file must be opened with the password and then saved as a new copy without protection before compression. Compression does not work on locked files, and the purpose of protection is to prevent any automatic processing of the content, including compression.",
          "What is the best way to reduce the size of a document with many images?",
          "Compress the images themselves first: lower the image resolution to 150 dots per inch before inserting them, or export the document at a lower resolution. Lowering image resolution has a much greater effect than any compression algorithm applied to the document after it is built.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Kompresi PDF gratis — dari mana ukuran berlebih berasal?",
        p: [
          "Sebelum mengompresi, ketahui di mana ukuran berada: gambar yang disematkan biasanya mengambil 70–90% dari ukuran PDF apa pun yang berisi gambar, lalu font yang disematkan, lalu sisa salinan dokumen sebelumnya. Karena itu kompresi PDF gratis sangat efektif pada file hasil pemindaian dan gambar, tetapi berdampak lemah pada file teks murni karena teks itu sendiri pada dasarnya tidak membentuk ukuran.",
          "Pembaca file digital saja tidak cukup untuk menentukan di mana masalahnya: dokumen hasil pemindaian 300 titik per inci untuk 50 halaman mencapai ratusan megabita, sedangkan dokumen yang sama pada 150 titik per inci tetap terbaca baik di layar dan tidak melebihi dua puluh megabita. Jadi kompresi paling cerdas dimulai dari resolusi pemindaian, bukan dari algoritma kompresi.",
          "Font menjelaskan bagian lain: jika Anda menyematkan banyak font atau font Arab lengkap dengan semua bobotnya, setiap font disimpan sepenuhnya di dalam file. Subsetting font yang dilakukan program ekspor yang baik mengatasi ini, tetapi memerlukan pengaturan saat membuat file, bukan saat mengompresinya.",
        ],
      },
      {
        h: "Kompres PDF ke 1 MB atau 2 MB — cara memilih tingkat",
        p: [
          "Sebagian besar situs yang meminta pengiriman dokumen menetapkan batas ukuran ketat seperti 1 MB, 2 MB, atau 5 MB. Pilih kompres PDF ke 1 MB ketika batasnya ketat, dan kompres PDF ke 2 MB ketika Anda memiliki kelonggaran dan tahu dokumen berisi gambar yang membutuhkan kejelasan lebih tinggi.",
          "Aturan praktis: target lebih kecil berarti resolusi gambar di dalam dokumen lebih rendah. Turun dari 5 MB ke 2 MB hampir tidak terlihat mata pada dokumen teks, sedangkan turun ke 0,5 MB pada dokumen bergambar menunjukkan kabur yang jelas di sekitar huruf jika Anda mencoba memperbesar.",
          "Jika file berisi halaman teks dan gambar sekaligus, pisahkan dulu: kompres halaman gambar dengan tingkat kuat dan biarkan halaman teks apa adanya, lalu gabungkan keduanya. Cara ini memberikan keseimbangan terbaik antara ukuran dan ketajaman pada dokumen campuran.",
        ],
      },
      {
        h: "Kompres PDF online dengan aman — tanpa mengunggah file",
        p: [
          "Sebagian besar layanan kompres PDF online mengunggah file ke server mereka lalu menghapusnya setelah satu jam atau satu hari. Ini dapat diterima untuk file umum, tetapi tidak dapat diterima untuk kontrak, faktur, catatan pasien, atau dokumen yang berisi data identitas. Pada alat ini file tidak diunggah sama sekali: kompresi dilakukan di dalam browser Anda.",
          "Teknologi yang digunakan adalah pengodean ulang gambar ke format JPEG dengan resolusi paling tepat yang memadai, sambil membuang data yang tidak perlu dari struktur file dan mempertahankan teks asli agar dapat dicari. Dokumen tidak diubah menjadi gambar, sehingga kemampuan menyalin, mencari, atau mengklik tautan tidak hilang.",
          "Sebelum berbagi, selalu periksa hasilnya: buka file terkompresi, telusuri semua halaman, dan pastikan angka, tanda tangan, serta stempel tetap jelas. Beberapa dokumen perlu tetap berukuran besar, dan tidak masalah mengirim file 8 MB jika kualitas menjadi prioritas.",
          "Apakah kompresi menghapus teks atau menjadikan file sebagai gambar?",
          "Tidak, teks tetap berupa teks vektor yang dapat dicari dan disalin, dan kompresi berlaku pada gambar serta data berlebih dalam struktur file. Jika kami mengubah dokumen menjadi gambar, Anda tidak akan dapat mencarinya dan tautan tidak akan berfungsi.",
          "Seberapa besar ukuran file benar-benar turun setelah kompres PDF gratis?",
          "Pada dokumen hasil pemindaian dan gambar, penurunan biasanya berkisar antara 50% dan 90%. Pada dokumen teks murni tanpa gambar, penurunannya kecil (5–20%) karena teks pada dasarnya tidak memakan ukuran, dan dalam kasus ini masalahnya bukan pada ukuran.",
          "Apakah kompresi berguna jika file dilindungi kata sandi?",
          "File terenkripsi harus dibuka dengan kata sandi lalu disimpan sebagai salinan baru tanpa perlindungan sebelum dikompresi. Kompresi tidak berfungsi pada file terkunci, dan tujuan perlindungan adalah mencegah pemrosesan otomatis apa pun terhadap konten, termasuk kompresi.",
          "Apa cara terbaik mengurangi ukuran dokumen yang berisi banyak gambar?",
          "Kompres gambar itu sendiri terlebih dahulu: turunkan resolusi gambar ke 150 titik per inci sebelum menyisipkannya atau ekspor dokumen dengan resolusi lebih rendah. Menurunkan resolusi gambar memberikan dampak jauh lebih besar daripada algoritma kompresi apa pun yang bekerja pada dokumen setelah dibuat.",
        ],
      },
    ] },
  },
  "uuid-generator": {
    tr: { headings: [
      {
        h: "UUID nedir ve neden kullanırız?",
        p: [
          "UUID, harf ve rakam grupları biçiminde yazılan 128 bit uzunluğunda bir tanımlayıcıdır; birincil anahtar veya kayıt sayısını açığa çıkarmayan, tahmine izin vermeyen genel bir tanımlayıcı olarak kullanılır.",
          "Dördüncü sürüm değeri rastgele üretir; tekrar olasılığı pratikte dikkate alınmayacak kadar düşüktür ve bu, tanımlayıcının sunucuya başvurmadan istemci cihazında üretilmesine olanak tanır.",
        ],
      },
      {
        h: "UUID ile sıralı sayısal tanımlayıcı karşılaştırması",
        p: [
          "Sıralı tanımlayıcı okunması daha kolay ve veritabanında daha küçüktür, ancak sırayı ve boyutu açığa çıkarır ve başkalarının kayıtlarının tahmin edilmesini kolaylaştırır.",
          "UUID dağıtık sistemlerde, genel tanımlayıcılarda ve birden çok cihaz arasında senkronizasyonda tercih edilir; büyük sistemlerde daha iyi performans için iç depolama sırasından ayrılır.",
          "Değer tekrarlanabilir mi?",
          "Olasılık teorik olarak vardır ancak son derece küçüktür; dördüncü sürümdeki olasılık sayısı 2 üzeri 122'dir.",
          "UUID v4 ile v7 arasındaki fark nedir?",
          "Dördüncü sürüm tamamen rastgeledir; yedinci sürüm bir zaman damgasıyla başlar, böylece benzersizlik korunurken veritabanındaki sıralama daha iyi olur.",
          "Üretim güvenli mi?",
          "Normal üretim için evet; ancak hesap korumasıyla ilgili tanımlayıcılar için kendi sisteminizde kriptografik olarak güvenli bir üretici gerekir.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Apa itu UUID dan mengapa kita menggunakannya?",
        p: [
          "UUID adalah pengenal sepanjang 128 bit yang ditulis dalam bentuk kelompok huruf dan angka, dan digunakan sebagai kunci utama atau pengenal publik yang tidak mengungkap jumlah catatan dan tidak memungkinkan penebakan.",
          "Versi keempat menghasilkan nilai secara acak, sehingga kemungkinan duplikasi sangat rendah hingga secara praktis tidak diperhitungkan, dan ini memungkinkan pembuatan pengenal di perangkat klien tanpa merujuk ke server.",
        ],
      },
      {
        h: "UUID versus pengenal numerik berurutan",
        p: [
          "Pengenal berurutan lebih mudah dibaca dan berukuran lebih kecil di basis data, tetapi mengungkap urutan dan ukuran serta membuat prediksi catatan orang lain menjadi mudah.",
          "UUID lebih disukai dalam sistem terdistribusi, pengenal publik, dan sinkronisasi antar perangkat yang berbeda, dan dalam sistem besar dipisahkan dari urutan penyimpanan internal untuk performa yang lebih baik.",
          "Apakah nilai dapat terduplikasi?",
          "Secara teoretis kemungkinannya ada tetapi sangat kecil, karena jumlah kemungkinan pada versi keempat mencapai 2 pangkat 122.",
          "Apa perbedaan antara UUID v4 dan v7?",
          "Versi keempat sepenuhnya acak, sedangkan versi ketujuh dimulai dengan stempel waktu sehingga urutan di basis data menjadi lebih baik sementara keunikan tetap terjaga.",
          "Apakah pembuatannya aman untuk digunakan di produksi?",
          "Ya untuk pembuatan biasa, sedangkan pengenal yang terkait dengan perlindungan akun memerlukan pembuat yang aman secara kriptografis di sistem Anda sendiri.",
        ],
      },
    ] },
  },
  "pdf-splitter": {
    tr: { headings: [
      {
        h: "PDF'yi sayfalara bölme — aralıklar ve üç yöntem",
        p: [
          "PDF'yi sayfalara bölmek üç farklı anlama gelebilir ve yanlış yöntemi seçmek zaman kaybettirir: her sayfayı ayrı bir dosyaya çıkarmak, 5'ten 12'ye kadar olan sayfalar gibi tek bir aralığı çıkarmak veya belgeyi eşit boyutlu parçalara bölmek (her 10 sayfa bir parça). Araç üçünü de destekler, önce hedefinizi belirleyin.",
          "Aralık yöntemi pratikte en çok kullanılanıdır: örneğin 1-3,7,10-12 yazarak ilk üç sayfayı, yedinci sayfayı ve 10'dan 12'ye kadar olan sayfaları tek bir dosyada çıkarın. Bu, bir kitaptan bölüm, uzun bir belgeden form veya imzalanmak üzere bir sözleşmenin bir kısmını çıkarmak için kullanışlıdır.",
          "Sayfa numaralarını belgenin kendisinde göründüğü gibi değil, PDF okuyucuda göründüğü gibi kullanın; çünkü belgede numaralandırma kapak sayfasından başladığında bu ikisi farklıdır. Her sayfanın iki numarası vardır: fiziksel numara ve basılı numara; araç fiziksel numarayı kullanır.",
        ],
      },
      {
        h: "PDF'yi çevrimiçi orijinal kalitede bölme",
        p: [
          "PDF'yi çevrimiçi bölme belgenin kalitesini değiştirmemelidir: bölme, sayfa bölümlerini yeniden düzenleme işlemidir, yeniden çizme değil; metinler vektörel kalır, görseller orijinal çözünürlüklerini korur ve gömülü yazı tipleri olduğu gibi kalır. Belgeyi görüntü olarak işleyen, böylece kalitenin düştüğü ve boyutun arttığı araçlardan kaçının.",
          "Toplam boyut, bölme sonrasında orijinal dosya boyutuna eşit değildir; çünkü her PDF dosyası ortak yapısal veriler taşır: öğe tablosu, yer imi tablosu, yazı tipi verileri ve belge açıklaması. Bu nedenle 10 MB'lık bir dosyayı 20 dosyaya bölmek, her biri yarım MB olan 20 dosya vermez; ayrılan her dosya için boyut biraz daha büyüktür.",
          "Amaç bölme değil boyutu küçültmekse uygun araç PDF sıkıştırmadır; amaç büyük bir referanstan yalnızca bir bölümü paylaşmaksa bölme, alıcıyı uzun bir dosya içinde arama zahmetinden kurtarır.",
        ],
      },
      {
        h: "PDF'yi parçalara bölme — adlandırma ve sıralama kontrolü",
        p: [
          "PDF'yi çok sayıda parçaya bölerken dosya düzeni bir soruna dönüşür: document-1.pdf gibi adlarla onlarca dosyayı sonradan sıralamak zordur. Her parçanın içeriğini açmadan bilmek için adlandırma kalıbını açıklayıcı yapın: bolum-bir-sayfalar-1-20.pdf veya fatura-2026-09-musteri-45.pdf gibi.",
          "Arapça dosya adlarının sistemde doğru göründüğüne ancak bazı harici sistemlerin ve bazı arşiv sıkıştırma programlarının bunları sorunsuz işlemediğine dikkat edin. Parçaları eski bir sisteme gönderecekseniz sayfa numaralarıyla birlikte güvenli Latin harfli adlar kullanın.",
          "Bölme sonrasında önce ortaya çıkan dosya sayısını kontrol edin: beklenenden azsa büyük olasılıkla aralıklardan birini iç içe yazmışsınızdır; fazlaysa muhtemelen orijinal dosyada çıkarıcının dahil ettiği boş sayfalar vardır; ardından boş sayfaları sonuçtan silin.",
          "PDF'yi filigransız ücretsiz bölme — bu mümkün mü?",
          "Evet, bölme tarayıcınızda gerçekleşir; filigran, kayıt veya günlük sınır yoktur. Ortaya çıkan dosya yalnızca sayfalarınızın tam bir kopyasıdır, bizden herhangi bir ekleme yapılmaz.",
          "Büyük bir dosyadan yalnızca tek bir sayfayı nasıl çıkarırım?",
          "Aralık kalıbını kullanın ve yalnızca sayfa numarasını yazın, örneğin 7; yedinci sayfayı içeren tek bir dosya çıkar. Birden fazla ayrı sayfa istiyorsanız bunları virgülle ayırarak yazın, örneğin 2,5,9.",
          "PDF parçalara bölündükten sonra belge metin veya yazı tipi kalitesini kaybeder mi?",
          "Hayır, çünkü bölme sayfaları yeniden çizmez, yeni dosyalara yeniden dağıtır. Metin aranabilir ve kopyalanabilir kalır, yazı tipleri olduğu gibi kalır; bölme sırasında sayfaları görüntülere dönüştüren araçların aksine.",
          "Ortaya çıkan dosyaların boyutu neden orijinal dosya boyutundan daha büyük?",
          "Çünkü her PDF dosyası kendine özgü yapısal veriler taşır: öğe tablosu, yazı tipi verileri ve belge açıklaması; bu veriler her parçada yinelenir. Bu nedenle parçaların boyutlarının toplamı orijinalden biraz daha büyüktür; bu normaldir ve kötü sıkıştırma anlamına gelmez.",
        ],
      },
    ] },
    en: { headings: [
      {
        h: "Split PDF into Pages — Ranges and the Three Methods",
        p: [
          "Splitting a PDF into pages can mean three different things, and choosing the wrong method wastes time: exporting each page as a separate file, extracting a single range such as pages 5 to 12, or dividing the document into equal-sized parts (every 10 pages as one part). The tool supports all three, so define your goal first.",
          "The range method is the most commonly used in practice: for example, type 1-3,7,10-12 to output the first three pages, page seven, and pages 10 to 12 into one file. This is useful for extracting a chapter from a book, a form from a long document, or part of a contract for signing.",
          "Use page numbers as they appear in the PDF reader, not as they appear in the document itself, because they differ when the document's numbering starts from the cover page. Every page has two numbers: a physical number and a printed number, and the tool uses the physical one.",
        ],
      },
      {
        h: "Split PDF Online with Original Quality",
        p: [
          "Splitting a PDF online should not change the document's quality: splitting is a process of reorganizing page segments, not redrawing them, so text remains vector, images keep their original resolution, and embedded fonts stay as they are. Beware of tools that process the document as an image, which lowers quality and increases size.",
          "The total size does not equal the original file size after splitting, because every PDF file carries shared structural data: the object table, the bookmark table, font data, and the document description. Therefore, splitting a 10 MB file into 20 files does not produce 20 files of half a megabyte each, but rather slightly larger for each individual file.",
          "If the goal is reducing size rather than splitting, the appropriate tool is PDF compression. But if the goal is sharing only one chapter of a large reference, splitting saves the recipient the trouble of searching inside a long file.",
        ],
      },
      {
        h: "Split PDF into Parts — Control Naming and Order",
        p: [
          "When splitting a PDF into many parts, file organization becomes a problem: dozens of files named like document-1.pdf are difficult to sort later. Make the naming pattern descriptive, such as chapter-one-pages-1-20.pdf or invoice-2026-09-client-45.pdf, so you know each part's content without opening it.",
          "Be aware that Arabic file names display correctly in the system, but some external systems and some archive compression programs do not handle them smoothly. If you will send the parts to an old system, use safe Latin names with page numbers.",
          "After splitting, first check the resulting file count: if it is fewer than expected, you likely wrote one of the ranges in an overlapping way; if it is more, the original file may have contained blank pages that the extractor included; delete the blank pages from the output afterward.",
          "Split PDF for free without a watermark — is this possible?",
          "Yes, splitting runs inside your browser, so there is no watermark, no registration, and no daily limit. The resulting file is a complete copy of your pages only, with no additions from us.",
          "How do I extract just one page from a large file?",
          "Use the range pattern and write the page number alone, such as 7, and one file containing page seven will be output. If you want several separate pages, write them separated by a comma, such as 2,5,9.",
          "Does the document lose text or font quality after splitting a PDF into parts?",
          "No, because splitting does not redraw the pages but redistributes them into new files. Text remains searchable and copyable, and fonts stay as they are, unlike tools that convert pages to images during splitting.",
          "Why are the resulting file sizes larger than the original file size?",
          "Because every PDF file carries its own structural data: the object table, font data, and document description, and that data is repeated in every part. So the sum of the part sizes is slightly larger than the original, and this is normal and does not mean poor compression.",
        ],
      },
    ] },
    id: { headings: [
      {
        h: "Membagi PDF menjadi halaman — rentang dan tiga metode",
        p: [
          "Membagi PDF menjadi halaman bisa berarti tiga hal berbeda, dan memilih metode yang salah akan membuang waktu: mengeluarkan setiap halaman ke file terpisah, mengekstrak satu rentang seperti halaman 5 hingga 12, atau membagi dokumen menjadi bagian-bagian berukuran sama (setiap 10 halaman satu bagian). Alat ini mendukung ketiganya, jadi tentukan tujuan Anda terlebih dahulu.",
          "Metode rentang adalah yang paling umum digunakan secara praktis: tulis misalnya 1-3,7,10-12 untuk mengeluarkan tiga halaman pertama, halaman ketujuh, dan halaman 10 hingga 12 dalam satu file. Ini berguna untuk mengekstrak bab dari buku, formulir dari dokumen panjang, atau bagian dari kontrak untuk ditandatangani.",
          "Gunakan nomor halaman seperti yang muncul di pembaca PDF, bukan seperti yang muncul di dokumen itu sendiri, karena keduanya berbeda ketika penomoran dalam dokumen dimulai dari halaman sampul. Setiap halaman memiliki dua nomor: nomor fisik dan nomor cetak, dan alat ini menggunakan nomor fisik.",
        ],
      },
      {
        h: "Membagi PDF online dengan kualitas asli",
        p: [
          "Membagi PDF online tidak boleh mengubah kualitas dokumen: pembagian adalah proses penataan ulang segmen halaman, bukan menggambarnya ulang, sehingga teks tetap vektor, gambar mempertahankan resolusi aslinya, dan font yang disematkan tetap seperti semula. Waspadai alat yang memproses dokumen sebagai gambar sehingga kualitas menurun dan ukuran bertambah.",
          "Ukuran total tidak sama dengan ukuran file asli setelah pembagian, karena setiap file PDF membawa data struktural bersama: tabel elemen, tabel penanda, data font, dan deskripsi dokumen. Oleh karena itu, membagi file 10 MB menjadi 20 file tidak menghasilkan 20 file berukuran setengah MB masing-masing, melainkan sedikit lebih besar untuk setiap file yang dipisahkan.",
          "Jika tujuannya mengurangi ukuran, bukan membagi, alat yang tepat adalah kompresi PDF. Namun jika tujuannya hanya berbagi satu bab dari referensi besar, pembagian menghemat usaha penerima untuk mencari di dalam file panjang.",
        ],
      },
      {
        h: "Membagi PDF menjadi bagian-bagian — kendali atas penamaan dan urutan",
        p: [
          "Saat membagi PDF menjadi banyak bagian, penataan file menjadi masalah: puluhan file dengan nama seperti document-1.pdf sulit diurutkan nanti. Buat pola nama yang deskriptif seperti bab-pertama-halaman-1-20.pdf atau faktur-2026-09-pelanggan-45.pdf agar Anda mengetahui isi setiap bagian tanpa membukanya.",
          "Waspadai bahwa penamaan file Arab tampil dengan benar di sistem, tetapi beberapa sistem eksternal dan beberapa program pengarsipan tidak menanganinya dengan lancar. Jika Anda akan mengirim bagian-bagian ke sistem lama, gunakan nama Latin yang aman dengan nomor halaman.",
          "Setelah membagi, periksa dulu jumlah file yang dihasilkan: jika kurang dari yang diharapkan, kemungkinan salah satu rentang Anda tulis secara tumpang tindih; jika lebih, mungkin file asli berisi halaman kosong yang disertakan oleh hasil ekstraksi; hapus halaman kosong dari hasil setelah itu.",
          "Membagi PDF gratis tanpa tanda air — apakah mungkin?",
          "Ya, pembagian dilakukan di dalam browser Anda sehingga tidak ada tanda air, tidak ada pendaftaran, dan tidak ada batas harian. File yang dihasilkan adalah salinan lengkap halaman Anda saja, tanpa tambahan apa pun dari kami.",
          "Bagaimana cara mengekstrak satu halaman saja dari file besar?",
          "Gunakan pola rentang dan tulis nomor halaman saja seperti 7, maka akan keluar satu file yang berisi halaman ketujuh. Jika Anda ingin beberapa halaman terpisah, tulis dipisahkan koma seperti 2,5,9.",
          "Apakah dokumen kehilangan kualitas teks atau font setelah membagi PDF menjadi bagian-bagian?",
          "Tidak, karena pembagian tidak menggambar ulang halaman melainkan mendistribusikannya kembali ke file baru. Teks tetap dapat dicari dan disalin, dan font tetap seperti semula, berbeda dengan alat yang mengubah halaman menjadi gambar saat membagi.",
          "Mengapa ukuran file yang dihasilkan lebih besar dari ukuran file asli?",
          "Karena setiap file PDF membawa data strukturalnya sendiri: tabel elemen, data font, dan deskripsi dokumen, dan data tersebut diulang di setiap bagian. Jadi total ukuran bagian-bagian sedikit lebih besar dari aslinya, dan ini normal serta tidak berarti kompresi yang buruk.",
        ],
      },
    ] },
  },
  "pdf-to-word": {
    tr: { headings: [
      {
        h: "PDF'yi Word'e ücretsiz dönüştürme — neler mümkün, neler değil",
        p: [
          "PDF'yi Word'e ücretsiz dönüştürmek, PDF sayfalarındaki metni çıkarıp düzenlenebilir bir DOCX dosyasında yeniden oluşturmak anlamına gelir. Kalite tamamen kaynağa bağlıdır: Word'den veya bir metin düzenleyiciden dışa aktarılan ve gerçek bir metin katmanı içeren PDF dosyası mükemmel sonuçla dönüştürülür; taranmış bir dosyada başlangıçta metin yoktur, bu yüzden önce optik karakter tanıma (OCR) gerekir.",
          "Dönüştürme anahtarları arasındaki fark basittir: PDF okuyucuda dosyanın metnini seçip kopyalayabiliyorsanız gerçek bir metin katmanı vardır ve dönüştürme doğrudan yapılır; seçim öğelerini bir görüntü gibi sürüklüyorsanız belge görüntüdür ve OCR gerekir. Dönüştürmeden önce durumu bilmek, sonucu düzeltirken uzun zaman kazandırır.",
          "Biçimlendirme en iyi araçlarda bile asla tamamen aktarılmaz: PDF her öğenin sayfadaki kesin konumunu tanımlar, Word ise paragrafların akışını tanımlar. Bu nedenle sonuç bazen garip boşluklarla veya beklenmeyen yerlerde sayfa sonlarıyla görünür; paragrafları elle düzeltmek, orijinal görünümü harfi harfine eşleştirmeye çalışmaktan daha hızlıdır.",
        ],
      },
      {
        h: "PDF'yi Arapça Word'e dönüştürme — sağdan sola metin",
        p: [
          "PDF'yi Arapça Word'e dönüştürmede ilk sorun yön ve bağlantıdır: metin Word'de sağlam çıkabilir ama satır sırası ters olabilir, Arapça harfler birbirinden ayrılabilir veya Arapça ile Latin harflerin karıştığı satırda rakamlar ve semboller satırın yanlış tarafına geçebilir.",
          "Pratik çözüm: dönüştürmeden sonra tüm metni seçin ve paragraf yönünü sağdan sola ayarlayın, Word'ün Latin bölümleri ve rakamları otomatik olarak düzenlemesi için iki dilli yön seçeneğini etkinleştirin. Harfler ayrık görünüyorsa neden, dönüştürmenin Arapça olmayan bir yazı tipi kullanması veya karakterleri ayrı semboller olarak eklemesidir; çözüm, yazı tipini standart bir Arapça yazı tipiyle değiştirip yeniden düzenlemektir.",
          "Arapça taranmış dosyalar en zor olanlardır çünkü Arapça karakter tanıma, harekelerden, tarama kalitesinden ve kağıdın eğriliğinden etkilenir. İyi doğruluk için en az 300 nokta/inç çözünürlükte tarama, düz bir sayfa ve mürekkep ile kağıt arasında net kontrast gerekir.",
        ],
      },
      {
        h: "PDF'yi Word'e hatasız dönüştürme — dönüştürme sonrası kontrol listesi",
        p: [
          "PDF'yi Word'e hatasız dönüştürmeye ulaşmak için dönüştürmeden sonra düzenli bir inceleme gerekir: sayfa sayısının eksik değil yakın olduğundan, tüm bölüm başlıklarının mevcut olduğundan, tabloların satır ve sütunlarını koruduğundan ve rakamların, tarihlerin ve denklemlerin benzer harfler olarak yanlış okunmadığından emin olun.",
          "En sık görülen hatalar bozuk kelimeler değil, anlamı değiştiren küçük ayrıntılardır: O harfi olarak okunan sıfır, l harfi olarak okunan bir, binlere dönüşen Arapça ondalık virgülü ve satır başında kaybolan eksi işareti. Önemli rakamları elle kontrol edin ve bunları ilk hata noktası olarak kabul edin.",
          "Son olarak orijinal PDF dosyasını referans olarak saklayın: bir paragrafta herhangi bir şüphe olduğunda onu orijinalle karşılaştırın. Orijinal dosyanın üzerine kaydetmeyin ve orijinal ile dönüştürülmüş kopya arasında en az on paragrafı rastgele karşılaştırmadan sonucu resmi bir belgede kullanmayın.",
          "PDF'yi Word'e ücretsiz dönüştürme taranmış dosyalarla çalışır mı?",
          "Taranmış dosya önce optik karakter tanıma gerektirir ve bu, dönüştürmeden farklı bir adımdır. Dosya gerçek bir metin katmanı içeriyorsa dönüştürme doğrudan ve doğrudur; görüntüyse metni görüntüden çıkarıp Word'e yapıştırmak gerekir.",
          "Arapça metin neden ters sırayla veya ayrı harflerle çıkıyor?",
          "Çünkü bazı PDF dosyaları Arapça karakterleri mantıksal sıra yerine soldan görsel olarak sıralanmış veya ayrı semboller olarak saklar. Dönüştürmeden sonraki çözüm: tüm metni seçin, paragraf yönünü sağdan sola ayarlayın ve yazı tipini standart bir Arapça yazı tipiyle değiştirin.",
          "PDF'yi Word'e dönüştürürken biçimlendirme olduğu gibi aktarılır mı?",
          "Hayır, hiçbir dönüştürücü biçimlendirmeyi tamamen aktaramaz çünkü iki biçimin yapısı farklıdır: PDF sayfadaki sabit konumları tanımlar, Word ise içerik akışını tanımlar. Paragrafların, boşlukların ve sayfa başlıklarının yeniden ayarlanmasını bekleyin ve elde ettiğiniz şeyin görünüm değil içerik olduğunu kabul edin.",
          "Dönüştürme için dosyayı harici bir sunucuya yüklemem gerekir mi?",
          "Hayır ve resmi belgeler için bunu yapmamanız tercih edilir. İşlem tarayıcınızda gerçekleşir, böylece dosya cihazınızdan çıkmaz ve daha sonra silinebilecek veya unutulabilecek herhangi bir sunucuda kopya kalmaz.",
        ],
      },
    ] },
  },
  "signature-maker": {
    tr: { headings: [
      {
        h: "Nasıl net bir imza oluşturulur?",
        p: [
          "İmzayı parmağınızla veya fareyle çizim tahtasına çizin; sade, tek çizgide okunabilir bir imza en iyisidir, çünkü karmaşık imzalar belgelerde küçültüldüğünde bulanık görünür.",
          "Ardından koyu bir renk ve uygun çizgi kalınlığı seçin, çünkü imza daha sonra birçok işlemde siyah beyaz olarak basılır; ekranda iyi görünen şey ince baskıda kaybolabilir.",
        ],
      },
      {
        h: "Görüntü imzası nerede uygundur, nerede uygun değildir?",
        p: [
          "Sıradan sözleşmelerde, e-postalarda, idari dosyalarda ve dahili faturalarda uygundur; kimliği ve tarihi yetkili bir kurum aracılığıyla belgeleyen onaylı elektronik imza gerektiren işlemlerde uygun değildir.",
          "Görüntüyü şeffaf arka planla PNG formatında yükleyin, böylece yapıştırırken belgenin üzerinde beyaz bir kare görünmez.",
          "Burada oluşturulan imza yasal olarak onaylı mıdır?",
          "Bu, normal kullanım için bir imza görüntüsüdür; yasal belgeleme gerektiren belgeler için onaylı elektronik imza değildir.",
          "İmza şeffaf arka planla indirilebilir mi?",
          "Evet, şeffaf PNG formatında herhangi bir belgenin üzerine beyaz arka plan olmadan yapıştırılabilir.",
          "Çizim sunucuda mı yapılıyor?",
          "Hayır, çizim ve işleme tarayıcınızda gerçekleşir ve imza görüntünüz hiçbir yere yüklenmez.",
        ],
      },
    ] },
  },
  "prayer-times": {
    tr: { headings: [
      {
        h: "Bugün Kahire, Suudi Arabistan ve diğer şehirlerde namaz vakitleri",
        p: [
          "Günlük olarak değişen vakitler sabah, öğle, ikindi, akşam ve yatsı olup güneşin hareketine ve şehrin konumuna bağlıdır; bu nedenle aynı gün içinde Kahire, Riyad ve Kazablanka arasında yarım saat veya daha fazla fark olabilir. Sabit olan tek şey namaz sayısıdır; vakit ise enlem, boylam ve güneş yılındaki tarihe bağlıdır.",
          "Bu nedenle bir şehrin vakitleri başka bir şehir için geçerli olmadığı gibi bir günün vakitleri de diğer gün için geçerli değildir. Bugünün gerçek vaktini, imsak vakti (sahurun sonu) ve sabah vaktinin bittiği güneş doğuşu saatiyle birlikte almak için yukarıdaki hesaplayıcıdan şehrinizi seçin.",
          "Bugünün sabah vakti = gecenin sonunun başlangıcı, akşam vakti = güneş diskini batma anıdır; bu, oruçlu kişinin ezanı beklemeden hemen iftar ettiği vakittir, hoparlörler gecikse bile.",
        ],
      },
      {
        h: "Kullanılan namaz vakti hesaplama yöntemi",
        p: [
          "Vakit, güneş açılarının astronomik formüllerinden hesaplanır: öğle vakti zevalde (güneş öğlesi ortası), sabah ve yatsı güneş batış açılarında (Ümmü'l-Kura ve Mısır Kurumu yönteminde 18 derece, diğer yöntemlerde 17 veya 19), ikindi ise gölge uzunluğunun cismin gölgesine eşit veya iki katı olduğunda.",
          "Yöntem farklılıkları sabah ve yatsıyı birkaç dakika (genellikle 2–6 dakika) değiştirir ve akşamı gözle görülenden bir dakika farklı kılar çünkü hesap atmosferi ve şehrin yüksekliğini telafi etmez; bu nedenle ihtilaf durumunda şehrinizdeki caminin veya resmi kurumun vaktini esas almak daha iyidir.",
          "Ayrıca yaygın olarak farklılık gösteren: bazı fakihlere göre ikindi (Hanefi: ikinci misil yani gölgenin iki katı, çoğunluk: birinci misil); bu nedenle mescidinizin vaktinde kullanılan yöntemi bilmeye özen gösterin.",
        ],
      },
      {
        h: "Cuma ve Ramazan günlerinde namaz vakitleri",
        p: [
          "Cuma günü öğle vakti girdiğinde ezan okunur ve hutbe namazdan önce sunulur; Cuma kılan için ayrı bir öğle namazı vakti yoktur. Hutbeyi tamamen kaçırmamak için varışınızı ezandan yaklaşık 15–20 dakika önce yapın.",
          "Ramazan'da imsak vakti, yatay beyazlığın (fecr-i sâdık) belirmesiyle kısalır ve bu sabah ezanı vaktiyle aynıdır; kanallarda gösterilen birkaç dakika önceki imsak vakti sahuru tamamlamak için ihtiyattır, vaktin gerçek sonu değildir. İftar vakti güneş diskini tamamen batmasıdır ve bundan sonra sebepsiz geciktirme, meşru mazeret olmadan orucun geçerli olmadığı bir gündür.",
          "Bayram namazına gelince: güneş bir mızrak boyu yükseldikten yani güneş doğuşundan yaklaşık 15–20 dakika sonra kılınır ve zevalde sona erer; özel mescitte değil musallada kılınması müstehaptır.",
        ],
      },
      {
        h: "Hesaplama vakitleri ile yerel ezan vakti arasındaki fark",
        p: [
          "Astronomik olarak hesaplanan, ülkenin deniz seviyesinden yüksekliği, ışığın atmosferik kırılması ve büyük şehirlerde kirli ufukta görüş sınırları nedeniyle gözle gözlemden bir ila üç dakika farklı olabilir. Bu fark, taraflardan birinin hatası değil görüş ölçütü farklılığıdır.",
          "Pratikte: planlama, hatırlatma ve hazırlık için hesaplayıcı vaktini esas alın; şehrinizde resmi kabul görmüş vakit varsa namazın kendisi için caminin ezanını esas alın. Oruç için aşırıya kaçmadan ve vesveseye düşmeden daha fazla güvenlik istiyorsanız ihtiyata en yakın imsak vaktine göre hareket edin.",
          "Pratik bir şey daha: akşam vakitleri aynı gün içinde Arap şehirleri arasında büyük farklarla değişir; Kahire ile Riyad arasındaki fark yılın bir döneminde yaklaşık bir saate ulaşabilir; şehrinizin vaktine duyulan ihtiyaç ikincil bir ayrıntı değildir.",
        ],
      },
      {
        h: "Konumunuza göre namaz vakitleri — anlık olarak nasıl hesaplanır",
        p: [
          "Konumunuza göre namaz vakitleri üç veriye dayanır: güneş açılarını belirlemek için enlem ve boylam, güneş eğimini belirlemek için tarih ve ufku ayarlamak için deniz seviyesinden yükseklik. Hesabın kendisi kesin matematiksel-astronomiktir; uygulamalar arasındaki görünen fark hesaptan değil fakihlerin şafak konusundaki içtihatlarından kaynaklanır: kırmızılık için 18 derece, beyazlık için 17, Ümmü'l-Kura'da yatsı için 19,5.",
          "Bu nedenle akşam namazı üzerinde çok az kişi ittifak eder: anı güneş diskini kaybolmasına bağlıdır ve astronomik ihtilaf yoktur; sabah ve yatsı ise ilk ihtilaf konusudur çünkü şafak yavaş yavaş kaybolan ve keskin sınırı olmayan bir olgudur. Aynı konumda ezanı uygulamanızla duyduğunuzda bir veya iki dakikalık farka aldırmayın.",
          "Konumunuza göre namaz vakitlerinde en önemlisi koordinat doğruluğunu sağlamaktır: konum servisi, telefon hassas GPS olmadan size komşu şehri verebilir ve bu fark dakikalara yaklaşır. Mescidinizde ezan duyuyorsanız ne uygulamaya ne de hesaba gerek var: yerel mescit ekrandaki herhangi bir rakamdan daha doğrudur.",
        ],
      },
      {
        h: "Mısır, Tebük, Burc el-Arab ve Sül namaz vakitleri — dakikalar neden farklı",
        p: [
          "Mısır namaz vakitleri, ülkenin genişliği nedeniyle şehirleri arasında belirgin şekilde farklıdır: Kahire ve Asvan yaklaşık 12 enlem derecesiyle ayrılır; yazın akşam farkı aralarında yarım saatten fazlaya çıkar, kışın ise azalır. Bu hesap hatası değil, güneşin gökyüzündeki konum farkının doğrudan sonucudur.",
          "Suudi Arabistan'da durum daha da belirgindir: Tebük namaz vakitleri Riyad'dan farklıdır çünkü Tebük kuzeybatı ucundadır ve yakınından yazın doğuş ve batış davranışını değiştiren bir dönence geçer; sabah farkı kolayca fark edilir. Sül namaz vakitleri ve Burc el-Arab namaz vakitlerine gelince, Kızıldeniz kıyısında iki kıyı şehridir; bu astronomik olarak vakti değiştirmez ancak deniz üzerindeki ufuk eğriliği nedeniyle görünen akşam vaktini değiştirir.",
          "Pratik kural: uygulamada manuel seçim yaparken başka bir şehrin vaktini namazınız için almayın. Aynı ilinizden bir şehir veya havalimanı seçin ya da mevcut konumunuzu kullanarak uygulamanın sizin koordinatlarınızı almasını sağlayın. Bu isimlerdeki küçük bir kasabada iseniz uygulamalar onları listelemeyebilir; koordinatları manuel girmeli veya en yakın büyük şehre güvenmelisiniz.",
          "Bugünün namaz vakitlerini dakikası dakikasına nasıl bilirim?",
          "Bugünün beş vaktini dakikası dakikasına güneş doğuşu ve imsak vaktiyle birlikte göstermek için yukarıdaki hesaplayıcıdan şehrinizi seçin; vakit günlük olarak güncellenir çünkü vakitler yıl boyunca biriken dakika farklarıyla hareket eder. Listede olmayan bir şehirde iseniz aynı boylamdaki en yakın şehri seçin veya koordinatlarınızı doğrudan girin.",
          "Vakitlerin hesaplanmasında hangi yöntem kullanılıyor?",
          "Öğle güneşin zevalinde, ikindi cismin gölgesi boyuna eşit olduğunda (Hanefilerde iki katı), akşam disk battığında, sabah ve yatsı ise yaygın astronomik açılarla hesaplanır: 18 derece (Ümmü'l-Kura ve Mısır Kurumu yöntemi) veya diğer yöntemlerde 17 ya da 19 derece; aralarındaki fark birkaç dakikadır.",
          "İmsak vakti sabah ezanı vakti midir?",
          "Evet, sahurun sonu gerçek fecrin doğuşudur ve bu sabah ezanı vaktiyle aynıdır. Bazı takvimlerde gösterilen imsak vakti ihtiyaten birkaç dakika öne alınmıştır; oruç bu sırada bozulmaz; ihtiyat oruçlu için daha hafif ve daha güvenlidir.",
          "Seçtiğimden farklı bir şehir için namaz vakitlerini nasıl alırım?",
          "Vakitler şehrin enlem ve boylamına bağlıdır; bu nedenle aynı boylamdaki en yakın büyük şehri seçebilirsiniz ve yalnızca bir veya iki dakika farklı olabilir ya da en doğru vakit için şehrinizin koordinatlarını hassas girin. Kahire vakitlerini Körfez'deki bir şehir için kullanmayın çünkü fark yarım saat veya daha fazla olabilir.",
          "Hesaplayıcı internet olmadan çalışır mı ve kayıt gerektirir mi?",
          "Tablo sayfa açıldıktan sonra tarayıcınızda hesaplanır; kayıt veya e-posta istenmez ve konum verileriniz saklanmaz. Günün vakitlerini kaydedebilir veya şehir sayfasını ana ekrana ekleyerek hızlıca geri dönebilirsiniz.",
          "Koordinatlar aynı olduğu halde sabah vakti uygulamalar arasında neden farklı?",
          "Çünkü üzerinde ittifak edilen şafak açısı üzerinde ittifak yoktur: 18 derece en yaygınıdır, bazı kurumlar 17 veya 19,5 kullanır. Bu sabahı birkaç dakika kaydırır; fark dakikalar sınırında olduğunda dinen etkili değildir; önemli olan ülkenizin veya mescidinizin yöntemini takip etmektir.",
          "Yalnızca Mısır namaz vakitlerine güvenmek tüm illeri için yeterli mi?",
          "Hayır, en güney ile kuzey arasındaki fark yazın akşamda yaklaşık 30 dakikaya ulaşır. Özellikle sabah ve akşamda fark daha belirgin olduğu için ilinizi özellikle seçin veya konumunuzu kullanın.",
        ],
      },
    ] },
  },
  "word-counter": {
    tr: { headings: [
      {
        h: "Arapça ve İngilizce için kelime ve karakter sayacı",
        p: [
          "Sayaç, yazma sırasında metni doğrudan okur ve aynı anda kelime sayısını, boşluklu ve boşluksuz harf sayısını, cümle sayısını, paragraf sayısını ve tahmini okuma süresini verir. Metninizi kutuya yapıştırın veya doğrudan içine yazın; sonuçlar düğme veya bekleme olmadan güncellenir ve tüm hesaplama tarayıcınızda gerçekleşir, böylece metniniz herhangi bir sunucuya yüklenmez.",
          "Arapça kelime sayacı ile İngilizce kelime sayacı arasındaki fark yalnızca dilsel değildir: Arapça, vezinlere, kalıplara ve ek/bitişik yapılara dayanır; «فكأنها» ve «فاستغفرناه» gibi kelimeler birden fazla kelimeyi tek bir yazımda birleştirir. Bu nedenle sayaç, çevrilmiş İngilizce metne kıyasla yazarın beklediğinden daha düşük bir sayı verir; bu doğaldır ve sayaçta bir hata değildir.",
          "Harfler bazıları için önemli bir ölçü gibi görünür: birçok işe alım sınırı ve yarışma kelimeyi değil harfi ölçer, sosyal medya platformları karakterle sınırlar ve reklam metni yazarları karakter üzerinden çalışır. Bu nedenle sayaç, boşluklu ve boşluksuz harfleri aynı anda gösterir; iki sayı arasındaki fark metninizdeki boşluk sayısıdır.",
        ],
      },
      {
        h: "Arapça SEO kelime sayacı: anahtar kelime yoğunluğu",
        p: [
          "Sayaç ayrıca anahtar kelime yoğunluğunu, yani hedeflediğiniz kelimenin tekrarının toplam kelime sayısına oranını gösterir. Pratikte güvenli aralık %0,5 ile %2 arasıdır; yani üç yüz kelimelik bir makalede anahtar kelimenin iki ila altı kez tekrarlanması. %3'ün üzerinde sayfa doldurma olarak okunmaya başlar; %0,3'ün altında ise genellikle arama motoruna sayfanın konusu hakkında yeterli sinyal verilmez.",
          "Yoğunluğu tek kelime yerine kalıplar üzerinden hesaplayın: «حاسبة الزكاة», «حاسبة زكاة» ve «حساب الزكاة» ifadelerini tek bir kalıpta toplayın, sonra metni yazarken değil tamamen yazdıktan sonra okuyun. İçerik yazarlarında en yaygın hata, metin motor için üretilmiş gibi görünene kadar anahtar kelimeyi zorlama tekrar etmektir; ziyaretçinin doldurma olarak okuduğu şey, düşük tekrardan daha kötü etki bırakır.",
          "Arapça SEO bağlamında yoğunluğa alternatif: «kapsama»ya, yani insanların sorduğu eş anlamlıların ve ifadelerin varlığına bakın: «حاسبة الزكاة السعودية», «حاسبة زكاة الذهب», «نصاب الزكاة» vb. Bu kalıpların alt başlıklarda ve varsayımsal sorularda bulunması, tekrarda zarif bir artış olmadan sayfanın konu kapsamını genişletir.",
        ],
      },
      {
        h: "Platformlarda ve makalelerde olağan kelime sınırları",
        p: [
          "Referans makale çoğunlukla 1.200 ile 2.000 kelime arasındadır, haber makalesi 300 ile 700 arası, tanıtım açıklaması yaklaşık 150. Yazıyla kazanç platformlarında fiyat genellikle kelime başınadır; pazarlama makalesi için olağan aralık 1.500 ile 2.500 kelime arasıdır, karşılaştırma ve değerlendirme makaleleri ise 1.200 kelimenin altında ciddiye alınmaz.",
          "Yayın platformları karakterle sınırlar: Twitter 280 karakter, Google'da açıklama başlığı yaklaşık 60 karakter, meta açıklama 120 ile 158 karakter arası, YouTube yorumu 100 karakter, LinkedIn gönderisi 3.000 karakter, Facebook gönderisi 63.206 karaktere kadar ve etkileşim için her zaman en iyisi 80 karakter. Bu, pazarlamada ve meta üretiminde karakter sayacını kelime sayacından daha pratik kılan şeydir.",
          "Ölçüyle planlama için: tek satır aralıklı ve 12 punto A4 sayfası yaklaşık 500 kelime alır; rahat bir buçuk satır aralıklı kitap sayfası yaklaşık 250 ila 300 kelime alır. Üniversitelerde öğrenciler sayfa sayısıyla, araştırmacılar kelime sayısıyla ölçer; ikisi arasında zihinsel olarak dönüştürmek iyidir: her 300 kelime ≈ bir el yazması sayfası, her 500 kelime ≈ yoğun bir basılı sayfa.",
        ],
      },
      {
        h: "Okuma süresi, sessiz ve sesli okuma",
        p: [
          "Ortalama bir okuyucunun sessiz okuması dakikada yaklaşık 200 kelimeye ulaşır; metnin zorluğuna ve terimlerine göre 180 ile 250 kelime arasında bir aralık bekleyin; altı yüz kelimelik bir makale yaklaşık üç dakikada okunur. Tıbbi ve hukuki metinler ise %30'a varan oranda daha yavaş okunur çünkü okuyucu onları zihinsel olarak gözden geçirir, üzerinden geçip gitmez.",
          "Sesli okuma daha yavaştır: dakikada 120 ile 150 kelime. Bir ders anlatırken ve bir videoya seslendirme yaparken kullandığınız rakamlar bunlardır. Seslendirme için tek bir denklem var: senaryonun kelimelerini sayın ve 145'e bölün, videonun dakika cinsinden uzunluğunu elde edin; dört yüz kelime, iki dakika kırk saniye ile üç dakika arasında bir video verir ki bu, açıklayıcı içerik için uygun aralıktır.",
          "Okuma süresi her sonuçla birlikte sayaçta gösterilir, ancak bu bir kalite ölçüsü değildir: açık bölümlerle yapılandırılmış uzun bir metin okuyucunun önünden hızla geçer, tekrarlı kısa bir metinde ise okuyucu ilk satırında durur. Pratik kalite ölçüsü tektir: ziyaretçi son cümleye ulaştı mı?",
        ],
      },
      {
        h: "Arapça kelime sayacı — sayı neden Word'den farklı çıkar",
        p: [
          "Arapça kelime sayacı size Word'de gördüğünüzden farklı bir sayı verebilir; bunun iki nedeni vardır: kelimenin tanımındaki farklılık ve Arapça karakterlerin ele alınışındaki farklılık. Bazı araçlar aralarında boşluk bulunan her şeyi kelime sayar; noktaları, sayıları ve bitişik noktalama işaretlerini kelime olarak sayar; bazıları ise metin görsel bir biçimde depolandığında bitişik harfleri ayrı biçimlerine ayırır.",
          "Sayımdan çıkarılması gereken işaretler: virgüller, noktalar, parantezler, ünlem ve soru işaretleri ve \"sayfa 5\" gibi kelimelere bitişik sayılar. Arapça noktalama işaretleri, örneğin Arapça virgül (،) ve noktalı virgül (؛), Latin virgülünün ayrıştırma amacıyla ele alındığı gibi ele alınmalı, kelimenin parçası olarak değil.",
          "Bu neden önemli? Çünkü gönderi, yarışma, dergi ve kabul başvurusu sınırları karakter sayısına değil kelime sayısına dayanır. Ölçüt değişir: bazı kurumlar makale başlığını ve içeriğini sayar, bazıları başlığı hariç tutar, bazıları Arapça kelimeleri Latinceden farklı bir ölçütle hesaplar; önce istenen ölçütü öğrenin.",
        ],
      },
      {
        h: "İngilizce kelime sayacı ve Arapça kelime sayacı aynı sayfada",
        p: [
          "Metniniz Arapça ve Latin harflerinin bir karışımıysa her dil için sayıyı ayrı ayrı izleyin: İngilizce kelime sayacı, karışık metinde Arapça kelime sayacından ayrılır çünkü bazı yayın araçları karışık metni yanlış hesaplar ve hiçbir ölçüte uymayan sayılar üretir. Sayımı ayırın ve her bölümü kendi ölçütüyle hesaplayın.",
          "Arapça pazarlamada İngilizce pazarlamada geçerli olan aynıdır: arama sonuçlarında ilk sayfa için ilk kelimeler, açıklama sayfası için konuyu kapsamaya yeterli 250 ile 500 kelime, uzmanlaşmış uzun makale için ise tam bir araştırma niyetini kapsayan bir sayfa isteniyorsa 1500 kelime ve üzeri.",
          "Kelime sayısına ek olarak iki göstergeyi daha izleyin: benzersiz kelime sayısı (yani tekrarlar çıkarıldıktan sonraki kelime sayısı) ki bu dolguyu ortaya çıkarır, ve ortalama cümle uzunluğu. Yirmi beş kelimeden uzun Arapça bir cümle iki fikir taşıyabilir; bölünmesi hem netliği hem de okuma kalitesini iyileştirir.",
          "Mobil cihazda Arapça bir metindeki kelimeleri nasıl sayarım?",
          "Telefon tarayıcısında sayacı açın ve metni yapıştırın ya da kutuya yazın; kelime ve harf sayısı düğme olmadan doğrudan sayfanın üstünde görünür. Hesaplama tarayıcınızda yapılır, metin hiçbir sunucuya yüklenmez ve bilgisayar ile telefon tamamen aynı sonucu verir.",
          "Arapça metindeki kelime sayısı neden İngilizce çevirisinden daha az?",
          "Çünkü Arapça, ekler ve vezinler aracılığıyla tek bir yazımla birden fazla kelimeyi ifade eder; tek bir kelime İngilizcede iki ya da üç kelimenin yerini tutar. Bu nedenle Arapça bir metnin kelime sayısı ile çevirisinin kelime sayısı arasında tek bir oran yoktur; Arapçada doğru ölçü yalnızca kelimeler değil cümleler ve paragraflardır.",
          "Arapça SEO için uygun anahtar kelime yoğunluğu nedir?",
          "Toplam kelimelerin %0,5 ile %2'si arasında, üç yüz kelimelik bir makalede yaklaşık üç ile altı kez. Tekrardan daha önemlisi, insanların sorduğu ifade biçimlerinin alt başlıklarda ve sorularda yer almasıdır; bu, sayfanın konuyu kapsamasını aynı kelimeyi on kez tekrarlamaktan daha güçlü biçimde genişletir.",
          "Harfleri boşluklarla ve boşluksuz sayma arasındaki fark nedir?",
          "Boşluklarla harf sayımı her boşluğu bir harf olarak hesaba katar; boşluksuz sayım yalnızca harfleri hesaba katar ve boşluklar karşılığında sayılmaz. Google'daki açıklama ve sosyal medya platformlarındaki gönderi boşlukları sınıra dahil eder; yarışma, üniversite ve iş başvurusu sınırlarının çoğu da harfleri boşluklarla sayar.",
          "Kaç kelime bir A4 sayfasına ya da bir kitap sayfasına denk gelir?",
          "12 punto yazı boyutu ve bir buçuk satır aralığıyla bir A4 sayfası yaklaşık 500 kelime içerir; rahat aralıklı bir roman sayfası ise 250 ile 300 kelime arasındadır. Bu nedenle 5.000 kelime yaklaşık on yoğun A4 sayfasına ya da yaklaşık yirmi kitap sayfasına denk gelir.",
          "Sayaç noktalama işaretlerini ve sayıları kelime olarak sayar mı?",
          "Sayılar kelime olarak sayılır çünkü metinde bağımsız birimlerdir; noktalama işaretleri kelime olarak sayılmaz ancak harf olarak hesaba katılır. Resmi metinlerde yalnızca ana metnin sayılarına güvenin; tablo ve kaynakça sayılarını, talep eden kurumla üzerinde anlaşılan sayıya, açıkça istenmedikçe dahil etmeyin.",
          "Bir makalenin okuma süresini dakika cinsinden nasıl hesaplarım?",
          "Kelime sayısını sessiz okuma için 200'e, sesli okuma ya da seslendirme için 145'e bölün. Bin kelimelik bir makale sessizce yaklaşık beş dakikada okunur, seslendirmede yaklaşık yedi dakika sürer; metinde uzmanlık terimleri varsa sürenin onda birini ekleyin.",
          "Arapça kelime sayacında sayılar kelime olarak kabul edilir mi?",
          "En yaygın görüş, iki boşluk arasındaki sayısal bloğun, tanınmış yazı programlarının yaptığı gibi kelime sayıldığıdır. Tek bir ölçüt seçin ve tüm metinde ona bağlı kalın ki sonucunuz sizin için ölçüm yapan kurumun sonucundan farklı olmasın.",
          "Bir makalenin aramada öne çıkması için kaç kelime gerekir?",
          "Sihirli bir sayı yoktur; önemli olan konuyu ve okuyucunun niyetini kapsamaktır. Ancak pratikte: 300 kelimeden kısa bir gönderinin tam bir arama niyetini yanıtlaması zordur; 1200 ile 2000 kelimelik bir makale, yalnızca sayıyı büyütmek için dolgu ve tekrar olmamak koşuluyla konuyu kapsar.",
          "İngilizce kelime sayacı kesme işaretli kelimeleri tek kelime olarak sayar mı?",
          "Çoğunlukla evet: don't tek kelime olarak sayılır çünkü standart kelimeler noktalama işaretleriyle değil boşluklarla ayrılır. Belirli bir kurumdan farklı bir ölçütünüz varsa teslim sırasında bunu açıkça belirtin.",
        ],
      },
    ] },
  },
};
