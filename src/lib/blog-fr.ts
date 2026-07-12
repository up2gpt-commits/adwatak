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
    title: "Comment Vérifier l'Intégrité des Fichiers avec les Empreintes SHA et MD5 — Guide Complet",
    excerpt:
      "Apprenez à vérifier l'intégrité des fichiers avec les empreintes SHA-256, SHA-512 et MD5 sur Windows, macOS et Linux. Guide étape par étape couvrant les fonctions de hachage, la sécurité cryptographique, les sommes de contrôle, les collisions, le salage et HMAC — plus un générateur d'empreinte gratuit basé navigateur qui fonctionne sans téléverser vos fichiers.",
    date: "2026-07-12",
    category: "Sécurité et Confidentialité",
    readTime: "8 min de lecture",
    keywords: [
      "comment vérifier intégrité fichier",
      "guide vérification empreinte sha-256 vs md5",
      "vérifier somme de contrôle fichier windows mac linux",
      "qu'est-ce qu'une fonction de hachage cryptographie",
      "différence md5 sha-1 sha-256 sha-512",
      "comment vérifier empreinte fichier téléchargé",
      "tutoriel vérification somme de contrôle 2026",
      "générateur empreinte gratuit outil navigateur",
      "commande certutil hashfile windows",
      "hmac code authentification message haché",
      "le hachage est-il réversible explication",
      "qu'est-ce que le salage mot de passe sécurité hachage"
    ],
    content: `<h2>Qu'est-ce qu'une fonction de hachage ?</h2>
      <p>Une fonction de hachage prend une entrée de n'importe quelle taille — un fichier, une chaîne, un mot de passe — et produit une chaîne de caractères de longueur fixe appelée hachage, condensat ou somme de contrôle. La même entrée produit toujours la même sortie, mais un changement d'un seul bit dans l'entrée produit un hachage complètement différent. Cela rend les hachages idéaux pour vérifier qu'un fichier est exactement ce que l'éditeur a prévu — ni plus, ni moins.</p>
      <p>Le hachage est un processus à sens unique : vous ne pouvez pas reconstituer le fichier d'origine à partir de son hachage, ce qui le rend utile à la fois pour les vérifications d'intégrité et le stockage sécurisé des mots de passe (bien que, comme expliqué ci-dessous, le hachage brut seul ne suffise pas pour les mots de passe).</p>

      <h2>Pourquoi vérifier l'intégrité d'un fichier avec un hachage ?</h2>
      <p>Lorsque vous téléchargez un logiciel, en particulier depuis des miroirs, des torrents ou des sites tiers, le fichier peut être altéré de deux manières :</p>
      <ul>
        <li><strong>Corruption accidentelle</strong> — un téléchargement interrompu, une mauvaise connexion réseau ou un support de stockage défectueux peuvent corrompre silencieusement des octets.</li>
        <li><strong>Altération malveillante</strong> — un attaquant intercepte le téléchargement et remplace le fichier par une version modifiée contenant un logiciel malveillant.</li>
      </ul>
      <p>Les éditeurs de logiciels sérieux (distributions Linux, outils de sécurité, projets open source) publient le hachage officiel de chaque fichier de version à côté du lien de téléchargement. Si le hachage que vous calculez localement correspond à celui publié, vous pouvez être sûr que le fichier est arrivé intact et non modifié.</p>

      <h2>MD5 vs SHA-1 vs SHA-256 vs SHA-512 — Quelle est la différence ?</h2>
      <p>Tous les algorithmes de hachage ne se valent pas, et choisir le bon est important :</p>
      <table>
        <thead><tr><th>Algorithme</th><th>Longueur de sortie</th><th>Statut</th></tr></thead>
        <tbody>
          <tr><td>MD5</td><td>32 caractères hexadécimaux (128 bits)</td><td>Cassé cryptographiquement — à éviter pour la sécurité</td></tr>
          <tr><td>SHA-1</td><td>40 caractères hexadécimaux (160 bits)</td><td>Également cassé — déprécié pour un usage de sécurité</td></tr>
          <tr><td>SHA-256</td><td>64 caractères hexadécimaux (256 bits)</td><td>Norme industrielle actuelle</td></tr>
          <tr><td>SHA-512</td><td>128 caractères hexadécimaux (512 bits)</td><td>Plus fort, légèrement plus lent, utilisé lorsqu'une marge supplémentaire est souhaitée</td></tr>
        </tbody>
      </table>
      <p>MD5 et SHA-1 sont encore largement utilisés pour de simples vérifications d'intégrité de fichiers (détection de corruption accidentelle) car les collisions nécessitent un effort délibéré et sophistiqué pour être créées — mais aucun des deux ne doit être utilisé lorsque la sécurité contre un acteur malveillant est importante. Si vous vérifiez un fichier par rapport à une somme de contrôle publiée par une source soucieuse de la sécurité, préférez SHA-256 chaque fois qu'il est proposé.</p>

      <h2>Comment générer un hachage pour la vérification de fichier</h2>
      <p>Le moyen le plus simple de vérifier un hachage sans utiliser la ligne de commande est de coller le texte concerné (ou la somme de contrôle attendue du fichier) dans un outil basé sur navigateur. Le <a href="/fr/tools/hash-generator">Générateur de hachage</a> calcule instantanément les hachages MD5, SHA-1, SHA-256, SHA-384 et SHA-512, entièrement dans votre navigateur — rien n'est téléchargé sur un serveur, ce qui est important si le contenu que vous hachez est sensible.</p>
      <p>Si vous devez hacher le contenu réel du fichier plutôt que du texte, utilisez l'outil intégré de votre système d'exploitation (ci-dessous) pour générer le hachage, puis collez la chaîne de hachage résultante dans le <a href="/fr/tools/hash-generator">Générateur de hachage</a> ou un outil de comparaison de texte pour la vérifier par rapport à celle publiée par la source du fichier.</p>

      <h2>Comment vérifier le hachage d'un fichier sous Windows</h2>
      <p>Windows inclut un utilitaire intégré appelé <code>certutil</code> qui peut calculer des hachages sans rien installer de plus :</p>
      <pre><code>certutil -hashfile "C:\\\\path\\\\to\\\\file.exe" SHA256</code></pre>
      <p>Remplacez <code>SHA256</code> par <code>MD5</code>, <code>SHA1</code> ou <code>SHA512</code> selon l'algorithme fourni par l'éditeur. La commande renvoie le hachage directement dans le terminal — comparez-le caractère par caractère avec la valeur officielle.</p>

      <h2>Comment vérifier le hachage d'un fichier sous macOS et Linux</h2>
      <p>macOS et Linux sont tous deux livrés avec des commandes de hachage dédiées :</p>
      <pre><code>shasum -a 256 /path/to/file
md5 /path/to/file          # macOS
md5sum /path/to/file       # Linux</code></pre>
      <p>L'option <code>-a 256</code> indique à <code>shasum</code> d'utiliser SHA-256 ; vous pouvez remplacer par <code>1</code>, <code>384</code> ou <code>512</code> pour d'autres algorithmes. Sous Linux, <code>sha256sum</code>, <code>sha1sum</code> et <code>sha512sum</code> sont également disponibles en tant que commandes autonomes.</p>

      <h2>Étape par étape : Vérifier un fichier téléchargé</h2>
      <ol>
        <li>Trouvez la somme de contrôle officielle publiée par la source du fichier — généralement sur la page de téléchargement ou dans un fichier séparé <code>.sha256</code> / <code>checksums.txt</code>.</li>
        <li>Exécutez la commande de hachage correspondante pour votre système d'exploitation (voir ci-dessus) sur le fichier téléchargé.</li>
        <li>Comparez le hachage obtenu à celui publié, caractère par caractère. Même un seul caractère différent signifie que le fichier ne correspond pas.</li>
        <li>Si les hachages correspondent, le fichier est intact et identique à ce que l'éditeur a publié. S'ils ne correspondent pas, supprimez le fichier et retéléchargez-le depuis une source de confiance — ne l'exécutez pas.</li>
      </ol>

      <h2>Qu'est-ce qu'une somme de contrôle ?</h2>
      <p>Une somme de contrôle est simplement une valeur de hachage utilisée spécifiquement pour confirmer que les données n'ont pas changé — les termes sont souvent utilisés de manière interchangeable dans le contexte des téléchargements de fichiers. Les distributeurs de logiciels publient des sommes de contrôle (généralement SHA-256 aujourd'hui) précisément pour que les utilisateurs puissent effectuer les étapes de vérification ci-dessus sans avoir besoin d'outils spéciaux au-delà de ce qui est déjà intégré à leur système d'exploitation ou d'un <a href="/fr/tools/hash-generator">générateur de hachage</a> basé sur navigateur.</p>

      <h2>Le hachage est-il réversible ?</h2>
      <p>Non. Une fonction de hachage cryptographique correctement conçue est une opération à sens unique — il n'y a aucun moyen mathématique de récupérer l'entrée d'origine à partir de son seul hachage. C'est intentionnel et c'est exactement ce qui rend les hachages utiles à la fois pour la vérification d'intégrité et le stockage sécurisé des informations d'identification.</p>

      <h2>Qu'est-ce qu'une collision de hachage ?</h2>
      <p>Une collision se produit lorsque deux entrées différentes produisent la même sortie de hachage. Chaque fonction de hachage permet techniquement l'existence de collisions mathématiquement (puisque les entrées sont infinies et les sorties de longueur fixe), mais un algorithme sécurisé rend la découverte d'une collision informatiquement irréalisable. MD5 et SHA-1 ont tous deux fait l'objet d'attaques de collision pratiques démontrées, c'est pourquoi les professionnels de la sécurité ne les considèrent plus comme sûrs pour autre chose que des vérifications d'intégrité occasionnelles contre la corruption accidentelle.</p>

      <h2>Puis-je utiliser le hachage pour les mots de passe ?</h2>
      <p>SHA-256 ou SHA-512 bruts ne doivent jamais être utilisés pour stocker directement des mots de passe, car ces algorithmes sont conçus pour être rapides — ce qui les rend faciles à attaquer par force brute à grande échelle avec du matériel moderne. Pour les mots de passe, utilisez un algorithme spécialement conçu comme <strong>bcrypt</strong>, <strong>argon2</strong> ou <strong>PBKDF2</strong>, qui sont délibérément lents et incluent un salage intégré pour se défendre contre les attaques par tables arc-en-ciel.</p>

      <h2>Qu'est-ce que le salage ?</h2>
      <p>Le salage consiste à ajouter une valeur aléatoire unique à chaque entrée avant de la hacher, de sorte que même des entrées identiques (comme deux utilisateurs avec le même mot de passe) produisent des hachages différents. Cela contrecarre les attaques par tables arc-en-ciel précalculées, car un attaquant aurait besoin d'une table distincte pour chaque valeur de sel possible plutôt que d'une table universelle.</p>

      <h2>Qu'est-ce que HMAC ?</h2>
      <p>HMAC (Hash-based Message Authentication Code) combine une fonction de hachage avec une clé secrète pour vérifier à la fois l'intégrité et l'authenticité d'un message — confirmant non seulement que les données n'ont pas été altérées, mais qu'elles proviennent de quelqu'un qui détient la clé secrète. Il est largement utilisé dans l'authentification des API, où un serveur doit confirmer qu'une requête provient d'un client légitime et n'a pas été falsifiée en transit.</p>

      <h2>Référence rapide : Quel hachage devriez-vous utiliser ?</h2>
      <ul>
        <li><strong>Vérifier un fichier téléchargé par rapport à la somme de contrôle d'un éditeur</strong> → utilisez ce que l'éditeur fournit ; préférez SHA-256 si plusieurs options sont proposées.</li>
        <li><strong>Détecter des fichiers ou contenus en double</strong> → MD5 ou SHA-256 fonctionnent tous les deux bien, car la sécurité n'est pas le souci ici.</li>
        <li><strong>Stocker des mots de passe</strong> → jamais de SHA/MD5 bruts ; utilisez bcrypt, argon2 ou PBKDF2.</li>
        <li><strong>Vérifier l'authenticité d'une requête API</strong> → HMAC avec SHA-256.</li>
      </ul>

      <h2>Conclusion</h2>
      <p>La vérification de hachage prend quelques secondes et peut vous éviter d'exécuter un logiciel corrompu ou malveillant. Que vous utilisiez les outils en ligne de commande intégrés de votre système d'exploitation ou une option rapide basée sur navigateur, le processus est le même : générez le hachage, comparez-le à celui officiel, et ne continuez que s'ils correspondent exactement. Essayez le <a href="/fr/tools/hash-generator">Générateur de hachage</a> gratuit pour calculer instantanément les hachages MD5, SHA-1, SHA-256, SHA-384 et SHA-512 — tout s'exécute localement dans votre navigateur, donc rien de ce que vous hachez ne quitte jamais votre appareil.</p>`,
  }
];
