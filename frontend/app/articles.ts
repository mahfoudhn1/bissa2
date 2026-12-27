// Articles de la page Actualités. Pour en ajouter un : copier un bloc { slug, date, cover, fr, ar } en haut de la liste.
// Photos : public/actualites (Unsplash, licence gratuite, usage commercial autorisé).
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "reason"; title: string; text: string }
  | { type: "img"; src: string; alt: string }
  | { type: "table"; rows: [string, string][] }
  | { type: "news"; title: string; text: string };

export type Version = { title: string; description: string; coverAlt: string; dateLabel: string; blocks: Block[]; note: string };
export type Article = { slug: string; date: string; cover: string; fr: Version; ar: Version };

export const articles: Article[] = [
  {
    slug: "pourquoi-autorisation-exploitation",
    date: "2026-12-27",
    cover: "/actualites/usine.jpg",
    fr: {
      title: "Sans autorisation d'exploitation, vous risquez un an de prison",
      description: "Amende, fermeture, sécurité : pourquoi l'autorisation d'exploitation est nécessaire en Algérie, qui la délivre et comment régulariser un établissement classé.",
      coverAlt: "Usine avec des cheminées rouges et blanches",
      dateLabel: "27 décembre 2026",
      blocks: [
        { type: "p", text: "Vous ouvrez un atelier, une usine ou un dépôt ? Si votre activité figure dans la liste des établissements classés, vous devez avoir une autorisation ou faire une déclaration avant de commencer." },
        { type: "h2", text: "Quatre bonnes raisons de la demander" },
        { type: "reason", title: "Pour travailler en règle", text: "Sans autorisation, l'exploitant risque un an de prison et 500 000 DA d'amende, et le tribunal peut bloquer l'installation (loi 03‑10, article 102)." },
        { type: "reason", title: "Pour éviter la fermeture", text: "Si un établissement existant ne se régularise pas à temps, le wali peut le fermer, d'abord provisoirement, puis définitivement." },
        { type: "reason", title: "Pour protéger vos travailleurs et vos voisins", text: "Les études repèrent les risques d'incendie, de pollution ou d'accident avant qu'ils n'arrivent." },
        { type: "reason", title: "Pour rassurer vos partenaires", text: "Un dossier en règle inspire confiance à vos clients, et certains peuvent vous le demander." },
        { type: "img", src: "/actualites/extincteur.jpg", alt: "Extincteur accroché à un mur" },
        { type: "h2", text: "Qui la délivre ?" },
        { type: "p", text: "Tout dépend de la catégorie de votre établissement." },
        { type: "table", rows: [["1re catégorie", "Le ministre"], ["2e catégorie", "Le wali"], ["3e catégorie", "Le président de l'APC"], ["4e catégorie", "Une déclaration, sur laquelle le président de l'APC se prononce en 60 jours au plus"]] },
        { type: "img", src: "/actualites/signature.jpg", alt: "Signature d'un document administratif" },
        { type: "h2", text: "Vous travaillez déjà sans autorisation ?" },
        { type: "p", text: "Un décret de juin 2024 a donné trois ans de plus pour se régulariser. N'attendez pas la fin du délai : les études et les visites prennent du temps." },
        { type: "news", title: "Nouveau en décembre 2026", text: "Les dossiers d'investissement déposés au guichet unique passent désormais par son pôle environnement." },
        { type: "h2", text: "Comment BissaLab vous aide" },
        { type: "p", text: "BissaLab, bureau d'études agréé en environnement, vous dit quelles études il vous faut et prépare votre dossier. L'autorisation elle-même est délivrée par l'administration." },
      ],
      note: "Article d'information, mis à jour en décembre 2026. Vérifiez votre cas auprès de la Direction de l'environnement de votre wilaya.",
    },
    ar: {
      title: "دون رخصة استغلال، أنتم معرّضون للحبس سنة كاملة",
      description: "الغرامة والغلق والسلامة: لماذا رخصة الاستغلال ضرورية في الجزائر، ومن يسلّمها، وكيف تسوّى وضعية المؤسسات المصنفة.",
      coverAlt: "مصنع بمداخن حمراء وبيضاء",
      dateLabel: "27 ديسمبر 2026",
      blocks: [
        { type: "p", text: "هل تفتحون ورشة أو مصنعا أو مستودعا؟ إذا كان نشاطكم ضمن قائمة المؤسسات المصنفة، فعليكم الحصول على رخصة أو تقديم تصريح قبل البدء." },
        { type: "h2", text: "أربعة أسباب وجيهة لطلبها" },
        { type: "reason", title: "للعمل في إطار القانون", text: "الاستغلال دون رخصة يعرّض صاحبه لعقوبة الحبس سنة واحدة وغرامة قدرها 500.000 دج، ويمكن للمحكمة منع استعمال المنشأة (القانون 03-10، المادة 102)." },
        { type: "reason", title: "لتفادي الغلق", text: "إذا لم تسوِّ المؤسسة القائمة وضعيتها في الآجال، يمكن للوالي غلقها مؤقتا ثم نهائيا." },
        { type: "reason", title: "لحماية عمالكم وجيرانكم", text: "تكشف الدراسات أخطار الحريق والتلوث والحوادث قبل وقوعها." },
        { type: "reason", title: "لكسب ثقة شركائكم", text: "الملف القانوني يطمئن زبائنكم، وقد يطلبه بعضهم منكم." },
        { type: "img", src: "/actualites/extincteur.jpg", alt: "مطفأة حريق معلقة على جدار" },
        { type: "h2", text: "من يسلّم الرخصة؟" },
        { type: "p", text: "يتوقف ذلك على صنف مؤسستكم." },
        { type: "table", rows: [["الصنف الأول", "الوزير"], ["الصنف الثاني", "الوالي"], ["الصنف الثالث", "رئيس المجلس الشعبي البلدي"], ["الصنف الرابع", "تصريح يرد عليه رئيس المجلس الشعبي البلدي في أجل أقصاه 60 يوما"]] },
        { type: "img", src: "/actualites/signature.jpg", alt: "توقيع وثيقة إدارية" },
        { type: "h2", text: "هل تعملون دون رخصة؟" },
        { type: "p", text: "منح مرسوم صدر في جوان 2024 ثلاث سنوات إضافية لتسوية الوضعية. لا تنتظروا نهاية الأجل، فالدراسات والمعاينات تتطلب وقتا." },
        { type: "news", title: "جديد ديسمبر 2026", text: "ملفات الاستثمار المودعة لدى الشباك الوحيد تمر الآن عبر قطب البيئة التابع له." },
        { type: "h2", text: "كيف يساعدكم BissaLab؟" },
        { type: "p", text: "يحدد لكم BissaLab، مكتب الدراسات المعتمد في البيئة، الدراسات المطلوبة ويعد ملفكم. أما الرخصة فتسلمها الإدارة." },
      ],
      note: "مقال إعلامي محيّن في ديسمبر 2026. تأكدوا من حالتكم لدى مديرية البيئة لولايتكم.",
    },
  },
];
