export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  keywords: string[,

  {
    slug: "verify-file-integrity-sha-md5-hashes-guide",
    title: "SHA ve MD5 Karmaları ile Dosya Bütünlüğü Nasıl Doğrulanır — Kapsamlı Rehber",
    excerpt:
      "Windows, macOS ve Linux'ta SHA-256, SHA-512 ve MD5 karmalarını kullanarak dosya bütünlüğünü nasıl doğrulayacağınızı öğrenin. Karma fonksiyonları, kriptografik güvenlik, sağlama toplamları, çakışmalar, tuzlama ve HMAC'i kapsayan adım adım rehber — ayrıca dosyalarınızı yüklemeden çalışan ücretsiz bir tarayıcı tabanlı karma oluşturucu.",
    date: "2026-07-12",
    category: "Güvenlik ve Gizlilik",
    readTime: "8 dakika okuma",
    keywords: [
      "dosya bütünlüğü nasıl doğrulanır",
      "sha-256 md5 karma doğrulama rehberi",
      "dosya sağlama toplamı kontrolü windows mac linux",
      "karma fonksiyonu nedir kriptografi",
      "md5 sha-1 sha-256 sha-512 farkı",
      "indirilen dosya karması nasıl kontrol edilir",
      "sağlama toplamı doğrulama eğitimi 2026",
      "ücretsiz karma oluşturucu çevrimiçi tarayıcı aracı",
      "certutil hashfile windows komutu",
      "hmac karma mesaj kimlik doğrulama kodu",
      "karma geri döndürülebilir mi açıklaması",
      "parola tuzlama karma güvenliği nedir"
    ],
    content: `<h2>Hash Fonksiyonu Nedir?</h2>
      <p>Bir hash fonksiyonu, herhangi bir boyuttaki girdiyi (bir dosya, bir metin, bir parola) alır ve hash, özet veya sağlama toplamı adı verilen sabit uzunlukta bir karakter dizisi üretir. Aynı girdi her zaman aynı çıktıyı üretir, ancak girdideki tek bir bitlik değişiklik bile tamamen farklı bir hash oluşturur. Bu, hash'leri bir dosyanın tam olarak yayıncının amaçladığı gibi olduğunu (ne eksik ne fazla) doğrulamak için ideal kılar.</p>
      <p>Hash alma tek yönlü bir işlemdir: hash'inden orijinal dosyayı yeniden oluşturamazsınız, bu da onu hem bütünlük kontrolleri hem de güvenli parola saklama için kullanışlı kılar (ancak aşağıda belirtildiği gibi, parolalar için yalnızca ham hash almak yeterli değildir).</p>

      <h2>Neden Bir Hash ile Dosya Bütünlüğü Doğrulanır?</h2>
      <p>Özellikle yansılardan, torrentlerden veya üçüncü taraf sitelerden yazılım indirdiğinizde, dosya iki şekilde değiştirilebilir:</p>
      <ul>
        <li><strong>Kazara bozulma</strong> — kesintiye uğramış bir indirme, kötü bir ağ bağlantısı veya hatalı bir depolama ortamı baytları sessizce bozabilir.</li>
        <li><strong>Kötü niyetli müdahale</strong> — bir saldırgan indirmeyi ele geçirir ve dosyayı kötü amaçlı yazılım içeren değiştirilmiş bir sürümle değiştirir.</li>
      </ul>
      <p>Ciddi yazılımların yayıncıları (Linux dağıtımları, güvenlik araçları, açık kaynak projeleri), indirme bağlantısının yanında her sürüm dosyasının resmi hash'ini yayınlar. Yerel olarak hesapladığınız hash, yayınlananla eşleşirse, dosyanın sağlam ve değiştirilmemiş olarak geldiğinden emin olabilirsiniz.</p>

      <h2>MD5 vs SHA-1 vs SHA-256 vs SHA-512 — Fark Nedir?</h2>
      <p>Tüm hash algoritmaları eşit değildir ve doğru olanı seçmek önemlidir:</p>
      <table>
        <thead><tr><th>Algoritma</th><th>Çıktı Uzunluğu</th><th>Durum</th></tr></thead>
        <tbody>
          <tr><td>MD5</td><td>32 hex karakter (128 bit)</td><td>Kriptografik olarak kırılmış — güvenlik için kaçının</td></tr>
          <tr><td>SHA-1</td><td>40 hex karakter (160 bit)</td><td>Ayrıca kırılmış — güvenlik kullanımı için kullanımdan kaldırılmış</td></tr>
          <tr><td>SHA-256</td><td>64 hex karakter (256 bit)</td><td>Mevcut endüstri standardı</td></tr>
          <tr><td>SHA-512</td><td>128 hex karakter (512 bit)</td><td>Daha güçlü, biraz daha yavaş, ekstra güvenlik payı istenen yerlerde kullanılır</td></tr>
        </tbody>
      </table>
      <p>MD5 ve SHA-1, çakışmaların kasıtlı ve sofistike bir çaba gerektirmesi nedeniyle basit dosya bütünlük kontrolleri (kazara bozulmayı yakalama) için hala yaygın olarak kullanılmaktadır — ancak kötü niyetli bir aktöre karşı güvenliğin önemli olduğu durumlarda hiçbirine güvenilmemelidir. Güvenlik bilincine sahip bir kaynak tarafından yayınlanan bir sağlama toplamına karşı bir dosyayı doğruluyorsanız, sunulduğunda SHA-256'yı tercih edin.</p>

      <h2>Dosya Doğrulaması için Hash Nasıl Oluşturulur</h2>
      <p>Komut satırına dokunmadan bir hash'i kontrol etmenin en kolay yolu, ilgili metni (veya dosyanın beklenen sağlama toplamını) tarayıcı tabanlı bir araca yapıştırmaktır. <a href="/tr/tools/hash-generator">Hash Generator</a>, MD5, SHA-1, SHA-256, SHA-384 ve SHA-512 hash'lerini anında, tamamen tarayıcınızın içinde hesaplar — hiçbir şey sunucuya yüklenmez; bu, hash'lediğiniz içerik hassassa önemlidir.</p>
      <p>Metin yerine gerçek dosya içeriğini hash'lemeniz gerekiyorsa, hash'i oluşturmak için işletim sisteminizin yerleşik aracını (aşağıda) kullanın, ardından elde edilen hash dizesini <a href="/tr/tools/hash-generator">Hash Generator</a>'a veya bir metin karşılaştırma aracına yapıştırarak dosyanın kaynağı tarafından yayınlananla karşılaştırın.</p>

      <h2>Windows'ta Bir Dosyanın Hash'i Nasıl Kontrol Edilir</h2>
      <p>Windows, ekstra bir şey yüklemeden hash hesaplayabilen <code>certutil</code> adlı yerleşik bir yardımcı program içerir:</p>
      <pre><code>certutil -hashfile "C:\\\\path\\\\to\\\\file.exe" SHA256</code></pre>
      <p>Yayıncının sağladığı algoritmaya bağlı olarak <code>SHA256</code> yerine <code>MD5</code>, <code>SHA1</code> veya <code>SHA512</code> yazın. Komut, hash'i doğrudan terminalde döndürür — resmi değerle karakter karakter karşılaştırın.</p>

      <h2>macOS ve Linux'ta Bir Dosyanın Hash'i Nasıl Kontrol Edilir</h2>
      <p>macOS ve Linux, özel hash komutlarıyla birlikte gelir:</p>
      <pre><code>shasum -a 256 /path/to/file
md5 /path/to/file          # macOS
md5sum /path/to/file       # Linux</code></pre>
      <p><code>-a 256</code> bayrağı, <code>shasum</code>'a SHA-256 kullanmasını söyler; diğer algoritmalar için <code>1</code>, <code>384</code> veya <code>512</code> koyabilirsiniz. Linux'ta <code>sha256sum</code>, <code>sha1sum</code> ve <code>sha512sum</code> bağımsız komutlar olarak da mevcuttur.</p>

      <h2>Adım Adım: İndirilen Bir Dosyayı Doğrulama</h2>
      <ol>
        <li>Dosyanın kaynağı tarafından yayınlanan resmi sağlama toplamını bulun — genellikle indirme sayfasında veya ayrı bir <code>.sha256</code> / <code>checksums.txt</code> dosyasında.</li>
        <li>İndirilen dosya üzerinde işletim sisteminiz için eşleşen hash komutunu çalıştırın (yukarıya bakın).</li>
        <li>Elde edilen hash'i yayınlananla karakter karakter karşılaştırın. Tek bir farklı karakter bile dosyanın eşleşmediği anlamına gelir.</li>
        <li>Hash'ler eşleşirse, dosya sağlamdır ve yayıncının yayınladığıyla aynıdır. Eşleşmezlerse, dosyayı silin ve güvenilir bir kaynaktan yeniden indirin — çalıştırmayın.</li>
      </ol>

      <h2>Sağlama Toplamı Nedir?</h2>
      <p>Sağlama toplamı, verinin değişmediğini doğrulamak için özel olarak kullanılan bir hash değeridir — terimler dosya indirmeleri bağlamında sıklıkla birbirinin yerine kullanılır. Yazılım dağıtıcıları, kullanıcıların yukarıdaki doğrulama adımlarını, işletim sistemlerinde zaten yerleşik olan veya tarayıcı tabanlı bir <a href="/tr/tools/hash-generator">hash generator</a> dışında özel bir araca ihtiyaç duymadan gerçekleştirebilmeleri için tam olarak sağlama toplamları (bugün genellikle SHA-256) yayınlar.</p>

      <h2>Hash Alma Tersine Çevrilebilir mi?</h2>
      <p>Hayır. Düzgün tasarlanmış bir kriptografik hash fonksiyonu tek yönlü bir işlemdir — yalnızca hash'inden orijinal girdiyi geri kazanmanın matematiksel bir yolu yoktur. Bu kasıtlıdır ve hash'leri hem bütünlük doğrulaması hem de güvenli kimlik bilgisi saklama için kullanışlı kılan tam da budur.</p>

      <h2>Hash Çakışması Nedir?</h2>
      <p>İki farklı girdi aynı hash çıktısını ürettiğinde bir çakışma meydana gelir. Her hash fonksiyonu teknik olarak çakışmaların matematiksel olarak var olmasına izin verir (çünkü girdiler sonsuzdur ve çıktılar sabit uzunluktadır), ancak güvenli bir algoritma bir tane bulmayı hesaplama açısından olanaksız kılar. MD5 ve SHA-1 için pratik çakışma saldırıları gösterilmiştir, bu nedenle güvenlik uzmanları artık onları kazara bozulmaya karşı basit bütünlük kontrollerinin ötesinde hiçbir şey için güvenli kabul etmemektedir.</p>

      <h2>Parolalar için Hash Kullanabilir miyim?</h2>
      <p>Ham SHA-256 veya SHA-512, parolaları doğrudan saklamak için asla kullanılmamalıdır, çünkü bu algoritmalar hızlı olacak şekilde tasarlanmıştır — bu da saldırganların modern donanım kullanarak büyük ölçekte kaba kuvvet saldırısı yapmasını kolaylaştırır. Parolalar için, gökkuşağı tablosu saldırılarına karşı koruma sağlamak üzere kasıtlı olarak yavaş olan ve yerleşik tuzlama içeren <strong>bcrypt</strong>, <strong>argon2</strong> veya <strong>PBKDF2</strong> gibi özel amaçlı bir algoritma kullanın.</p>

      <h2>Tuzlama Nedir?</h2>
      <p>Tuzlama, hash'lemeden önce her girdiye benzersiz rastgele bir değer eklemek anlamına gelir; böylece aynı girdiler (aynı parolaya sahip iki kullanıcı gibi) bile farklı hash'ler üretir. Bu, önceden hesaplanmış gökkuşağı tablosu saldırılarını boşa çıkarır, çünkü bir saldırganın tek bir evrensel tablo yerine her olası tuz değeri için ayrı bir tabloya ihtiyacı olacaktır.</p>

      <h2>HMAC Nedir?</h2>
      <p>HMAC (Hash Tabanlı Mesaj Kimlik Doğrulama Kodu), bir mesajın hem bütünlüğünü hem de doğruluğunu doğrulamak için bir hash fonksiyonunu gizli bir anahtarla birleştirir — yalnızca verinin değiştirilmediğini değil, aynı zamanda gizli anahtarı elinde bulunduran birinden geldiğini de teyit eder. Bir sunucunun, bir isteğin meşru bir istemciden geldiğini ve iletim sırasında değiştirilmediğini doğrulaması gereken API kimlik doğrulamasında yaygın olarak kullanılır.</p>

      <h2>Hızlı Başvuru: Hangi Hash'i Kullanmalısınız?</h2>
      <ul>
        <li><strong>İndirilen bir dosyayı yayıncının sağlama toplamıyla doğrulama</strong> → yayıncı ne sağlıyorsa onu kullanın; birden fazla seçenek listelenmişse SHA-256'yı tercih edin.</li>
        <li><strong>Yinelenen dosyaları veya içeriği tespit etme</strong> → MD5 veya SHA-256 ikisi de iyi çalışır, çünkü burada güvenlik endişe konusu değildir.</li>
        <li><strong>Parolaları saklama</strong> → asla ham SHA/MD5 kullanmayın; bcrypt, argon2 veya PBKDF2 kullanın.</li>
        <li><strong>API isteğinin doğruluğunu doğrulama</strong> → SHA-256 ile HMAC.</li>
      </ul>

      <h2>Sonuç</h2>
      <p>Hash doğrulaması saniyeler sürer ve sizi bozuk veya kötü amaçlı yazılım çalıştırmaktan kurtarabilir. İster işletim sisteminizin yerleşik komut satırı araçlarını kullanın, ister hızlı bir tarayıcı tabanlı seçenek, işlem aynıdır: hash'i oluşturun, resmi olanla karşılaştırın ve yalnızca tam olarak eşleşirlerse devam edin. MD5, SHA-1, SHA-256, SHA-384 ve SHA-512 hash'lerini anında hesaplamak için ücretsiz <a href="/tr/tools/hash-generator">Hash Generator</a>'ı deneyin — her şey tarayıcınızda yerel olarak çalışır, böylece hash'lediğiniz hiçbir şey cihazınızdan asla ayrılmaz.</p>`,
  }
];
