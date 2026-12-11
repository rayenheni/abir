import { desc, eq } from "drizzle-orm";
import { db, hasDatabase } from "@/db";
import { blogPosts, type BlogPost } from "@/db/schema";
import type { SiteLocale } from "./i18n";

export type LocalizedBlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readMinutes: number;
  published: boolean;
  image: string | null;
  content: string;
  publishedAt: Date;
  isOriginalArabicOnly?: boolean;
};

type ArticleTranslation = {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readMinutes: number;
  content: string;
};

type CuratedSeedArticle = {
  id: number;
  slug: string;
  image: string;
  publishedAt: string;
  ar: ArticleTranslation;
  fr: ArticleTranslation;
  en: ArticleTranslation;
};

const P = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200`;

export const CURATED_ARTICLES: CuratedSeedArticle[] = [
  {
    id: 1,
    slug: "corporate-bylaws-essential-clauses",
    image: P(6077447),
    publishedAt: "2026-03-15T09:00:00Z",
    ar: {
      title:
        "تحرير النظام الأساسي للشركات: البنود التأسيسية الحاسمة التي تحمي الشركاء وتمنع شلل الإدارة",
      excerpt:
        "كثير من نزاعات الشركاء لا تنشأ بسبب سوء النية، بل بسبب اعتماد نماذج جاهزة للنظام الأساسي لا تراعي طبيعة المشروع وتوزيع الصلاحيات. قراءة عملية في أهم البنود التأسيسية.",
      category: "النظام الأساسي للشركات",
      author: "الأستاذة عبير الواعر",
      readMinutes: 8,
      content: `يمثّل النظام الأساسي للشركة دستورها التعاقدي والقانوني الذي يحكم علاقة الشركاء فيما بينهم وعلاقة الشركة بالغير. غير أن الخطأ الأكثر شيوعًا عند تأسيس الشركات هو الاكتفاء بنماذج نمطية مقتضبة تترك أهم المسائل المصيرية دون تنظيم دقيق.

## أولًا: تحديد غرض الشركة ورأس المال والحصص بدقة

ينبغي تحرير موضوع الشركة بصياغة متوازنة تجمع بين الوضوح القانوني والمرونة المستقبلية لتوسّع النشاط دون الحاجة إلى تعديل متكرر للنظام الأساسي. كما يتعين تفصيل طبيعة الحصص (نقدية كانت أم عينية) وتقييمها بصورة شفافة تمنع أي منازعة لاحقة حول الملكية الفعلية أو نسب التوزيع.

- ضبط عدد الحصص أو الأسهم وقيمتها الاسمية ونسبة كل شريك بوضوح لا لبس فيه.
- تنظيم شروط الترفيع أو التخفيض في رأس المال وحق الأفضلية في الاكتتاب للشركاء القدامى.
- بيان النظام القانوني للأرباح والاحتياطيات الاختيارية والقانونية وآجال التوزيع.

## ثانيًا: صلاحيات التسيير والإدارة والرقابة

**إن أخطر ثغرة في الأنظمة الأساسية هي إطلاق يد المسير دون ضوابط أو تقييده بما يشلّ حركة الشركة اليومية.** لذلك نفصل في صياغتنا بين أعمال الإدارة العادية التي يباشرها المسير منفردًا، والتصرفات الجوهرية التي تستلزم موافقة مسبقة من الجمعية العامة أو التوقيع المشترك، مثل:

- التفويت في الأصول العقارية أو الأصل التجاري للشركة أو رهنها.
- إبرام عقود القروض البنكية الكبرى أو الكفالات والضمانات لفائدة الغير.
- الدخول في شراكات استراتيجية أو صفقات تتجاوز سقفًا ماليًا متفقًا عليه.

## ثالثًا: إحالة الحصص ودخول الشركاء الجدد أو انسحابهم

متى رغب أحد الشركاء في التفويت في حصصه، فإن غياب بند منظم لحق الشفعة أو الأولوية وآلية المصادقة قد يفرض على بقية الشركاء شريكًا غريبًا غير مرغوب فيه، أو يحبس الشريك الراغب في الخروج داخل الشركة. لذا نحرص على تحرير مسطرة دقيقة تشمل آجال الإخطار، طريقة تقييم الحصص عبر خبير مستقل عند الاختلاف، وشروط انتقال الحصص للورثة عند الوفاة.

## رابعًا: فضّ حالات الانسداد في القرار

في الشركات الثنائية المتساوية الحصص (50% لكل شريك)، قد يؤدي اختلاف الرأي حول قرار جوهري إلى شلل تام يهدد بحلّ الشركة قضائيًا. ومن هنا تبرز أهمية إدراج آليات قانونية مدروسة لكسر الجمود، كاللجوء إلى الوساطة الملزمة أو آليات العرض المتبادل لشراء الحصص قبل الوصول إلى طريق مسدود.`,
    },
    fr: {
      title:
        "Rédaction des statuts de sociétés : les clauses fondatrices qui protègent les associés et préviennent la paralysie",
      excerpt:
        "Nombre de conflits entre associés ne naissent pas de la mauvaise foi, mais de l’adoption de statuts types inadaptés à la gouvernance réelle du projet. Analyse pratique des clauses essentielles.",
      category: "Statuts de sociétés",
      author: "Maître Abir El Waer",
      readMinutes: 8,
      content: `Les statuts constituent la véritable constitution juridique et contractuelle de la société : ils régissent les rapports entre associés ainsi que les relations de l’entreprise avec les tiers. Pourtant, l’erreur la plus fréquente lors de la création consiste à se contenter de modèles standardisés laconiques qui laissent les questions décisives sans encadrement précis.

## 1. Définir avec justesse l’objet social, le capital et les apports

L’objet social doit être rédigé avec équilibre : suffisamment précis pour répondre aux exigences légales, mais assez ouvert pour accompagner la diversification future de l’activité sans nécessiter de modifications statutaires répétées. La nature des apports (en numéraire ou en nature) et leur évaluation doivent également être documentées sans ambiguïté.

- Fixer avec clarté le nombre de parts ou d’actions, leur valeur nominale et la répartition exacte entre associés.
- Encadrer les modalités d’augmentation ou de réduction de capital ainsi que le droit préférentiel de souscription.
- Préciser les règles d’affectation des résultats, des réserves légales ou facultatives et les délais de distribution.

## 2. Calibrer les pouvoirs de gérance et de contrôle

**La faille la plus risquée dans des statuts réside soit dans l’octroi de pouvoirs illimités au gérant, soit dans un contrôle excessif qui paralyse la gestion courante.** Nous distinguons clairement les actes d’administration quotidienne des décisions stratégiques soumises à l’autorisation préalable de l’assemblée générale ou à une double signature, notamment :

- La cession ou le nantissement des actifs immobiliers ou du fonds de commerce de la société.
- La souscription d’emprunts bancaires importants, de cautions ou de garanties au profit de tiers.
- La conclusion de partenariats stratégiques ou d’engagements financiers dépassant un seuil convenu.

## 3. Cession de parts, entrée et sortie des associés

En l’absence de clause d’agrément et de droit de préemption structurée, la cession de parts peut imposer aux fondateurs un tiers indésirable ou, à l’inverse, enfermer l’associé souhaitant se retirer. Nous rédigeons une procédure claire fixant les délais de notification, le mode d’évaluation par expert indépendant en cas de désaccord et les règles applicables en cas de décès.

## 4. Prévoir des mécanismes de déblocage décisionnel

Dans les sociétés détenues à parité (50 % / 50 %), une divergence sur une orientation majeure peut conduire au blocage total et menacer la société de dissolution judiciaire. D’où l’importance d’intégrer des clauses de sortie de crise telles que la médiation préalable ou les mécanismes d’offre croisée d’achat avant toute impasse irrémédiable.`,
    },
    en: {
      title:
        "Drafting company articles of association: essential clauses that protect shareholders and prevent deadlock",
      excerpt:
        "Most shareholder disputes do not stem from bad faith, but from relying on generic templates that ignore governance balance and decision powers. A practical guide to foundational clauses.",
      category: "Corporate Bylaws",
      author: "Abir El Waer",
      readMinutes: 8,
      content: `A company’s articles of association serve as its contractual and legal constitution, governing both internal shareholder relations and the company’s dealings with third parties. Yet the most common mistake at incorporation is adopting brief boilerplate templates that leave pivotal governance issues unaddressed.

## 1. Defining corporate purpose, capital and contributions accurately

The corporate purpose should strike a careful balance between legal precision and room for strategic expansion without forcing repeated statutory amendments. Contributions—whether cash or in-kind assets—must be clearly documented and valued to prevent later disputes over ownership percentages.

- Specify the exact number of shares or quotas, nominal value and each partner’s holding without ambiguity.
- Regulate capital increases or reductions and existing shareholders’ pre-emptive subscription rights.
- Set out clear rules for statutory and optional reserves, profit allocation and distribution timelines.

## 2. Calibrating management authority and oversight

**The most dangerous flaw in corporate bylaws is either granting unchecked authority to a manager or imposing restrictions so rigid they paralyse day-to-day operations.** Our drafting clearly separates ordinary management acts from major decisions requiring prior general meeting approval or joint signatures, such as:

- Selling, transferring or mortgaging company real estate or business goodwill.
- Entering into major bank loans, guarantees or third-party sureties.
- Signing strategic joint ventures or commitments exceeding an agreed financial threshold.

## 3. Share transfers, entry of new partners and exits

Without a structured pre-emption and approval clause, a partner wishing to exit may introduce an unwanted third party—or find themselves locked into the company indefinitely. We establish clear notice timelines, independent valuation mechanisms in the event of disagreement, and transmission rules upon death.

## 4. Resolving decision-making deadlocks

In 50/50 co-owned companies, a disagreement over a critical decision can cause complete paralysis and risk judicial dissolution. Including structured deadlock-breaking mechanisms—such as binding mediation or reciprocal buy-sell provisions—protects the enterprise before a dispute reaches breaking point.`,
    },
  },
  {
    id: 2,
    slug: "contract-drafting-preventive-guide",
    image: P(5668481),
    publishedAt: "2026-03-02T09:00:00Z",
    ar: {
      title:
        "تحرير العقود الاحترافي: عشرة بنود جوهرية تفصل بين عقد يحصّن حقوقك وعقد يولّد النزاع",
      excerpt:
        "العقد المتقن لا يُقاس بطول صفحاته، بل بقدرته على الصمود أمام القضاء عند أول خلاف في التنفيذ. جولة تطبيقية في قواعد الصياغة التعاقدية الوقائية.",
      category: "تحرير عقود",
      author: "الأستاذة عبير الواعر",
      readMinutes: 9,
      content: `في ممارستنا اليومية منذ عام 2010، تبيّن لنا أن الغالبية العظمى من الدعاوى التعاقدية أمام المحاكم المدنية والتجارية كان يمكن تفاديها لو أُوليَ تحرير العقد عناية قانونية متخصصة قبل التوقيع. فالكلمة الواحدة في العقد قد تنقل عبء الإثبات أو تغيّر التكييف القانوني للالتزام بأكمله.

## 1. التمهيد ومحررات التعاقد وجزئيتها

التمهيد ليس ديباجة إنشائية؛ بل هو المفتاح الذي يستعين به القاضي للكشف عن النية المشتركة للمتعاقدين عند غموض أي بند. احرص على أن يعكس التمهيد سبب التعاقد وغايته الحقيقية، مع النص صراحة على اعتباره جزءًا لا يتجزأ من العقد ومكمّلًا لبنوده.

## 2. تحديد محل الالتزام والمقابل المالي بدقة

لا مجال في التحرير القانوني الرصين لعبارات فضفاضة مثل «وفق المتعارف عليه» أو «يُسدد في أقرب أجل». يجب ضبط:

- ماهية الالتزام ومواصفاته الفنية أو العقارية أو التجارية ومعايير الاستلام والمطابقة.
- الثمن الإجمالي، جدول الدفعات، وسيلة الأداء الموثقة، وأثر التأخر في السداد.
- الطرف المتحمّل للرسوم ومعاليم التسجيل والضرائب المرتبطة بالعقد.

## 3. الشرط الفاسخ الصريح والشرط الجزائي المتوازن

**التمييز بين الفسخ القضائي والشرط الفاسخ الصريح جوهري في حماية الدائن**؛ فصياغة الشرط الفاسخ بدرجاته القانونية الدقيقة تختصر أمد التقاضي عند تقاعس الطرف المخلّ. كما يجب تقدير التعويض الاتفاقي (الشرط الجزائي) بصورة متناسبة مع الضرر المتوقع حتى لا يكون عرضة للتخفيض القضائي.

## 4. الإخطارات القانونية والموطن المختار

كم من حق تعطّل بسبب تعذّر إثبات تبليغ الإنذار! ينبغي أن يتضمن كل عقد تعيين موطن مختار واضح لكل طرف، وتحديد وسائل الإخطار المعتمدة قانونًا، وآلية الإشعار بتغيير العنوان تحت طائلة صحة التبليغ في الموطن المذكور بالعقد.

## 5. قائمة مراجعة سريعة قبل التوقيع

- هل تم التثبت من أهلية وصفة الموقّعين وسلطتهم في إلزام ذواتهم المعنوية؟
- هل تنسجم بنود العقد مع القواعد الآمرة في القانون دون بطلان كلي أو جزئي؟
- هل نُظّمت أحكام القوة القاهرة والظروف الطارئة وسرية المعلومات؟
- هل حُدّدت المحكمة المختصة أو شرط التحكيم بصياغة واضحة قابلة للتنفيذ؟`,
    },
    fr: {
      title:
        "Rédaction professionnelle de contrats : les clauses clés qui sécurisent vos droits et préviennent le contentieux",
      excerpt:
        "La valeur d’un contrat ne se mesure pas au nombre de pages, mais à sa solidité devant le juge dès le premier incident d’exécution. Panorama pratique de l’ingénierie contractuelle préventive.",
      category: "Contrats",
      author: "Maître Abir El Waer",
      readMinutes: 9,
      content: `Dans notre pratique depuis 2010, la grande majorité des litiges contractuels portés devant les juridictions civiles et commerciales aurait pu être évitée grâce à une rédaction juridique rigoureuse avant la signature. Un seul terme imprécis peut déplacer la charge de la preuve ou modifier la qualification même de l’engagement.

## 1. Le préambule et la valeur des annexes

Le préambule n’est jamais une clause de style : il éclaire le juge sur la commune intention des parties en cas d’ambiguïté. Veillez à ce qu’il reflète fidèlement l’économie et la finalité de l’opération, tout en précisant expressément qu’il fait partie intégrante du contrat.

## 2. Délimiter l’objet de l’obligation et le prix sans équivoque

La rédaction rigoureuse proscrit les formules vagues telles que « selon les usages » ou « dans les meilleurs délais ». Il convient de fixer :

- La nature exacte de la prestation, ses spécifications techniques, immobilières ou commerciales et les critères de réception.
- Le prix global, l’échéancier des paiements, le moyen de règlement traçable et les pénalités de retard.
- La répartition précise des droits d’enregistrement, frais fiscaux et honoraires afférents à l’acte.

## 3. Clause résolutoire expresse et clause pénale proportionnée

**Distinguer la résolution judiciaire de la clause résolutoire expresse est décisif pour protéger le créancier** : une rédaction graduée et conforme aux formalités légales de mise en demeure réduit considérablement les délais contentieux en cas de défaillance. De même, la clause pénale doit demeurer proportionnée au préjudice prévisible afin d’éviter toute révision judiciaire.

## 4. Élection de domicile et notifications formelles

Combien de droits se heurtent à la difficulté de prouver une mise en demeure ! Chaque contrat doit comporter une élection de domicile précise, désigner les modes de notification valides et obliger chaque partie à notifier tout changement d’adresse.

## 5. Liste de contrôle avant signature

- A-t-on vérifié la capacité, la qualité et les pouvoirs des signataires pour engager leur société ?
- Les stipulations respectent-elles les dispositions d’ordre public sous peine de nullité ?
- Les clauses de force majeure, d’imprévision et de confidentialité sont-elles encadrées ?
- La juridiction compétente ou la clause compromissoire est-elle rédigée de manière exécutoire ?`,
    },
    en: {
      title:
        "Professional contract drafting: essential clauses that safeguard your rights and prevent disputes",
      excerpt:
        "A well-drafted contract is not measured by page count, but by how firmly it holds up in court at the first sign of non-performance. A practical tour of preventive drafting.",
      category: "Contracts",
      author: "Abir El Waer",
      readMinutes: 9,
      content: `In our daily practice since 2010, the vast majority of civil and commercial contract disputes could have been avoided had proper legal drafting taken place before signing. A single imprecise phrase can shift the burden of proof or alter the legal nature of the entire obligation.

## 1. Recitals and the binding force of schedules

A preamble is never ornamental prose; it is the primary guide courts consult to discern the parties’ shared intent when a clause is contested. Ensure your recitals reflect the true commercial purpose of the deal and state expressly that they form an integral part of the contract.

## 2. Defining obligations and consideration with precision

Rigorous drafting leaves no room for vague phrases such as “in accordance with custom” or “payable shortly.” Every agreement should pin down:

- The exact scope of deliverables, technical or property specifications, and acceptance criteria.
- Total price, payment milestones, verified payment methods and consequences of late payment.
- Which party bears registration fees, stamp duties and transaction taxes.

## 3. Express termination clauses and balanced liquidated damages

**Distinguishing judicial termination from an express termination clause is vital for protecting the non-breaching party.** Properly structured default notice and termination steps save substantial litigation time. Likewise, liquidated damages should reflect a reasonable estimate of anticipated loss so they withstand judicial scrutiny.

## 4. Formal notices and elected domicile

Far too many claims stumble over proof of formal notice. Every contract should designate an elected domicile for each party, specify valid notice channels, and require prompt written notice of any address change.

## 5. Pre-signing legal checklist

- Have the legal capacity, authority and corporate signing powers of every signatory been verified?
- Do all clauses comply with mandatory statutory rules so no provision risks nullity?
- Are force majeure, hardship and confidentiality clearly regulated?
- Is the competent court or arbitration clause drafted clearly and enforceably?`,
    },
  },
  {
    id: 3,
    slug: "real-estate-title-and-sale-contracts",
    image: P(6077091),
    publishedAt: "2026-02-18T09:00:00Z",
    ar: {
      title:
        "التثبت القانوني في المعاملات العقارية: من فحص سند الملكية والقيود العينية إلى تحرير عقد البيع النهائي",
      excerpt:
        "شراء العقار أو الاستثمار فيه قرار مالي كبير لا يحتمل الاكتفاء بالوعود الشفهية. دليلك العملي لفحص الوضعية القانونية للعقار وتأمين انتقال الملكية.",
      category: "عقاري",
      author: "الأستاذة عبير الواعر",
      readMinutes: 7,
      content: `تمتاز المادة العقارية بدقة إجراءاتها وخطورة آثارها المالية؛ إذ قد يكتشف المشتري بعد دفع جزء كبير من الثمن وجود رهن رسمي، أو عقل تحفظية، أو شيوع غير مفرز، أو خلل في تسلسل الملكية يحول دون ترسيم حقه العقاري.

## أولًا: التدقيق في سند الملكية والسجل العقاري

قبل التوقيع على أي وعد بالبيع أو دفع أي عربون أو تسبقة، يتعين إجراء فحص قانوني شامل للوثائق العقارية يشمل:

- الاطلاع على شهادة الملكية أو الرسم العقاري المحدّث للتأكد من هوية المالك المرسّم ومساحة العقار ومشتملاته.
- التحقق من خلوّ العقار من الرهون، الامتيازات، الاعتراضات التحفظية، أو الدعاوى العقارية المقيّدة.
- التثبت من الوضعية العمرانية والتراتيب البلدية ومدى مطابقة البناء للرخص القانونية.

## ثانيًا: خصوصية العقارات المشاعة والموروثة

عند التعاقد على عقار مملوك على الشيوع أو آيل بالإرث، **لا يكفي التعاقد مع أحد الشركاء أو الورثة دون توكيل قانوني صحيح ومستوفٍ لشروطه الشكلية**، مع مراعاة قواعد الشفعة المقررة للشركاء في الملك المشاع وآجال ممارستها القانونية.

## ثالثًا: من الوعد بالبيع إلى العقد النهائي والترسيم

يؤدي الوعد بالبيع وظيفة تمهيدية بالغة الأهمية متى حُرّر بصورة قانونية سليمة؛ إذ يضبط الثمن، والمهلة المحددة لإتمام الشروط التعليقية (كالحصول على تمويل أو رفع يد عن رهن أو استخراج رخصة إدارية)، ويحدد الطبيعة القانونية للمبلغ المدفوع بين كونه عربونًا للعدول أو جزءًا من الثمن عند التنفيذ.

## رابعًا: الترسيم والتسجيل واستلام الحوز

لا تكتمل الحماية القانونية للمشتري بمجرد إمضاء العقد، بل باستكمال إجراءات التسجيل والترسيم بالسجل العقاري المختص، وتوثيق التسليم الفعلي للعقار خاليًا من كل الشواغل والأكرية غير المصرّح بها بموجب محضر أو بند صريح يحفظ حق الرجوع بالضمان.`,
    },
    fr: {
      title:
        "Sécurité juridique des transactions immobilières : de l’audit du titre foncier à l’acte définitif",
      excerpt:
        "Acquérir ou investir dans un bien immobilier engage un patrimoine important qui ne saurait reposer sur des promesses verbales. Guide pratique de vérification et de sécurisation du transfert de propriété.",
      category: "Immobilier",
      author: "Maître Abir El Waer",
      readMinutes: 7,
      content: `Le droit immobilier se distingue par la rigueur de son formalisme et l’ampleur de ses enjeux financiers. Trop souvent, un acquéreur découvre après avoir versé un acompte substantiel l’existence d’une hypothèque, d’une saisie conservatoire, d’une indivision non liquidée ou d’une rupture dans la chaîne des titres empêchant l’inscription de son droit.

## 1. L’audit préalable du titre de propriété et du registre foncier

Avant de signer toute promesse de vente ou de verser des arrhes, un contrôle juridique complet s’impose :

- Vérifier un certificat de propriété actualisé pour confirmer l’identité du propriétaire inscrit, la contenance et la consistance du bien.
- S’assurer de l’absence d’hypothèques, de privilèges, de prénotations, de saisies ou d’actions immobilières inscrites.
- Contrôler la situation urbanistique, la conformité aux plans d’aménagement et l’existence des autorisations de bâtir et de conformité.

## 2. Les particularités des biens indivis et successoraux

Lorsqu’un bien est détenu en indivision ou issu d’une succession, **il ne suffit jamais de contracter avec un seul coïndivisaire ou héritier sans procuration régulière et complète**, tout en anticipant les règles et délais légaux relatifs au droit de préemption des copropriétaires indivis.

## 3. De la promesse de vente à l’acte définitif

Une promesse de vente soigneusement rédigée sécurise la phase préparatoire : elle arrête le prix, encadre les conditions suspensives (obtention de financement bancaire, mainlevée d’hypothèque, autorisations administratives) et qualifie sans ambiguïté la somme versée entre acompte sur le prix ou dédit.

## 4. Enregistrement, inscription foncière et entrée en jouissance

La protection juridique de l’acquéreur ne s’achève pas à la signature : elle exige l’enregistrement fiscal et l’inscription au registre foncier compétent, ainsi que la constatation écrite de la délivrance matérielle d’un bien libre de toute occupation ou location non déclarée.`,
    },
    en: {
      title:
        "Legal due diligence in real estate transactions: from title verification to final deed registration",
      excerpt:
        "Purchasing or investing in property is a major financial commitment that cannot rely on verbal assurances. A practical guide to verifying title and securing property transfer.",
      category: "Real Estate",
      author: "Abir El Waer",
      readMinutes: 7,
      content: `Real estate transactions carry strict procedural requirements and major financial exposure. Without thorough legal verification, a buyer may discover—after paying a substantial deposit—an existing mortgage, conservatory attachment, unresolved co-ownership or a break in the chain of title blocking registration.

## 1. Auditing the title deed and land registry record

Before signing a preliminary sale agreement or paying any deposit, comprehensive legal due diligence should cover:

- Obtaining an updated land registry title certificate confirming the registered owner’s identity, boundaries and surface area.
- Checking the property is free of mortgages, liens, conservatory caveats or pending real estate litigation.
- Verifying zoning compliance, municipal regulations and valid building permits.

## 2. Co-owned and inherited properties

When acquiring co-owned or inherited real estate, **contracting with a single co-owner or heir without properly formalised powers of attorney from all holders is never sufficient**, and statutory pre-emption rights and deadlines among co-owners must be carefully respected.

## 3. From preliminary agreement to final sale deed

A properly drafted preliminary sale agreement locks in the purchase price, sets clear deadlines for conditions precedent (such as bank financing, mortgage release or administrative permits), and defines whether any upfront payment operates as a refundable deposit or part payment.

## 4. Registration, transfer of title and vacant possession

Full legal protection is not complete at signature alone; it requires timely tax registration and recording at the Land Registry, paired with documented physical handover free of undisclosed occupants or tenancies.`,
    },
  },
  {
    id: 4,
    slug: "civil-liability-and-compensation-claims",
    image: P(6077381),
    publishedAt: "2026-02-04T09:00:00Z",
    ar: {
      title:
        "المسؤولية المدنية ودعاوى التعويض عن الضرر: أركان المطالبة القضائية ووسائل الإثبات الحاسمة",
      excerpt:
        "متى ينعقد الحق في التعويض المادي والمعنوي؟ وكيف تُبنى دعوى المسؤولية المدنية العقدية أو التقصيرية على أسانيد إثبات متينة أمام القضاء؟",
      category: "مدني",
      author: "الأستاذة عبير الواعر",
      readMinutes: 7,
      content: `يقوم القانون المدني على مبدأ جوهري مفاده أن كل إخلال بالتزام تعاقدي أو كل فعل ضار يلحق بالغير خسارة مادية أو أذى معنويًا يوجب جبر الضرر متى توافرت أركان المسؤولية القانونية. غير أن كسب دعوى التعويض أمام المحاكم يرتبط ارتباطًا وثيقًا بحسن التكييف وإقامة الدليل.

## التمييز بين المسؤولية العقدية والمسؤولية التقصيرية

يتحدد المسار القانوني للدعوى ابتداءً بتشخيص العلاقة بين الطرفين:

- **المسؤولية العقدية:** تنشأ عند إخلال المتعاقد بتنفيذ التزام ناتج عن عقد صحيح قائم بين الطرفين، سواء بعدم التنفيذ الكلي، أو التنفيذ المعيب، أو التأخير في التنفيذ بعد الإنذار القانوني.
- **المسؤولية التقصيرية (الفعل الضار):** تقوم خارج النطاق التعاقدي نتيجة خطأ أو تقصير أو حراسة الأشياء، وتشمل طيفًا واسعًا من الأضرار المدنية والبدنية والمالية.

## الأركان الثلاثة التي تفحصها المحكمة بدقة

لا تقضي المحكمة بالتعويض لمجرد ادعاء الضرر، بل تتثبت من قيام ثلاثة عناصر متلازمة:

- ثبوت الخطأ أو الإخلال بالالتزام الملقى على عاتق المدعى عليه.
- تحقق ضرر شخصي، مباشر، ومحقّق الوقوع (سواء كان خسارة لاحقة أم كسبًا فائتًا، فضلًا عن الضرر المعنوي والأدبي).
- قيام علاقة سببية مباشرة تربط بين الخطأ والضرر دون انقطاع بسبب أجنبي أو خطأ المتضرر نفسه.

## دور المعاينات والاختبار الفني في حسم النزاع المدني

**الدليل هو قوام الحق أمام القضاء المدني.** لذلك نبادر في الملفات المدنية قبل رفع الدعوى أو بالتوازي معها إلى توثيق الوقائع عبر المعاينات القانونية والأذون القضائية، وطلب انتداب الخبراء المختصين لتقدير الأضرار الفنية والمالية بدقة موضوعية تعزّز موقف الموكل أمام المحكمة.`,
    },
    fr: {
      title:
        "Responsabilité civile et actions en indemnisation : fondements de la demande et preuve du préjudice",
      excerpt:
        "À quelles conditions ouvre-t-on droit à la réparation d’un préjudice matériel ou moral ? Comment structurer efficacement une action en responsabilité contractuelle ou délictuelle ?",
      category: "Civil",
      author: "Maître Abir El Waer",
      readMinutes: 7,
      content: `Le droit civil repose sur un principe cardinal : tout manquement à une obligation contractuelle ou tout fait dommageable causant à autrui une perte matérielle ou une atteinte morale oblige son auteur à réparation lorsque les conditions légales de la responsabilité sont réunies. Toutefois, le succès d’une action en dommages-intérêts dépend étroitement de la qualification juridique et de la force de la preuve.

## Distinguer responsabilité contractuelle et responsabilité délictuelle

L’orientation procédurale du dossier commence par la qualification exacte du lien juridique :

- **La responsabilité contractuelle :** elle résulte de l’inexécution totale, défectueuse ou tardive (après mise en demeure) d’une obligation issue d’un contrat valablement formé entre les parties.
- **La responsabilité délictuelle :** elle s’applique en dehors de tout lien contractuel, à raison d’une faute, d’une négligence ou du fait des choses sous sa garde, couvrant les préjudices matériels, corporels et moraux.

## Les trois conditions examinées par le juge

Une juridiction n’alloue jamais d’indemnisation sur de simples allégations ; elle vérifie rigoureusement la réunion de trois éléments cumulatifs :

- La preuve d’une faute ou d’un manquement imputable au défendeur.
- Un préjudice personnel, direct et certain (qu’il s’agisse d’une perte subie, d’un gain manqué ou d’un préjudice moral).
- Un lien de causalité direct et ininterrompu entre la faute retenue et le dommage invoqué.

## Le rôle décisif des constats et de l’expertise judiciaire

**La preuve est le socle du droit en matière civile.** C’est pourquoi nous veillons, dès l’amont ou parallèlement à l’assignation, à cristalliser les faits par des constats d’huissier et ordonnances sur requête, et à solliciter la désignation d’experts qualifiés pour chiffrer objectivement les préjudices techniques et financiers.`,
    },
    en: {
      title:
        "Civil liability and damages claims: legal elements and decisive evidentiary strategy",
      excerpt:
        "When does the right to material and moral compensation arise, and how should a contractual or tort liability claim be built on solid evidence before the civil courts?",
      category: "Civil Law",
      author: "Abir El Waer",
      readMinutes: 7,
      content: `Civil law rests on a foundational rule: any breach of a contractual obligation or wrongful act causing material loss or moral harm creates an obligation to make the injured party whole when the statutory elements of liability are satisfied. Winning compensation in court, however, hinges on accurate legal framing and rigorous proof.

## Contractual liability vs. tort liability

Determining the right procedural path begins by diagnosing the relationship between the parties:

- **Contractual liability:** arises from total non-performance, defective performance or delayed performance (following formal notice) of an obligation grounded in a valid contract.
- **Tort (non-contractual) liability:** arises outside any contractual relationship due to fault, negligence or liability for things in one’s custody, spanning physical, financial and moral harm.

## The three cumulative elements courts scrutinise

Courts do not award damages on assertion alone; they verify three interconnected elements:

- Proof of fault or breach attributable to the defendant.
- A personal, direct and certain loss (covering actual loss incurred, lost profit and moral damage).
- A direct causal link connecting the fault to the damage, unbroken by force majeure or the claimant’s own fault.

## Preserving evidence through formal inspections and expert reports

**Evidence is the backbone of every civil claim.** Before or alongside filing suit, we secure timely factual preservation through court-authorised inspections and bailiff records, and petition for independent technical or financial experts to quantify damages objectively.`,
    },
  },
  {
    id: 5,
    slug: "criminal-and-misdemeanor-defense-guarantees",
    image: P(6077325),
    publishedAt: "2026-01-20T09:00:00Z",
    ar: {
      title:
        "ضمانات الدفاع في القضايا الجناحية والجنائية: من طور البحث والتحقيق إلى المرافعة أمام المحكمة",
      excerpt:
        "في المادة الجزائية تتعلق القضايا بالحرية والسمعة والحقوق المالية معًا. تعرّف على أهمية المؤازرة القانونية المبكرة في الجنح والجنايات.",
      category: "جناحي وجنائي",
      author: "الأستاذة عبير الواعر",
      readMinutes: 8,
      content: `تكتسي القضايا الجناحية والجنائية حساسية بالغة؛ لأنها تمسّ الحرية الفردية والاعتبار الشخصي والذمة المالية في آنٍ واحد. وسواء كان الموكل في مركز المشتكى به/المتهم أو في مركز المتضرر القائم بالحق الشخصي، فإن التدخل القانوني منذ اللحظات الأولى يصنع فارقًا جوهريًا في مسار الملف.

## الفرق الجوهري بين المادة الجناحية والمادة الجنائية

ينعكس التكييف الجزائي للواقعة بين جنحة أو جناية على المحكمة المختصة، وإجراءات التحقيق، وآجال الطعن، وطبيعة العقوبات:

- **القضايا الجناحية (الجنح):** تشمل الجرائم ذات الوصف الجناحي كجنح المعاملات المالية والشيكات، خيانة الأمانة، التحيل/الاحتيال، الاعتداءات البسيطة، وجنح الجولان وحوادث الطرقات، وتُنظر أمام الدوائر الجناحية مع قابلية الاعتراض والاستئناف.
- **القضايا الجنائية (الجنايات):** تشمل الأفعال الأشد خطورة التي تستوجب تحقيقًا قضائيًا وجوبيًا على درجتين في الغالب، وتمحيصًا معمقًا للأدلة الجنائية والاختبارات الفنية قبل إحالتها على محكمة الجنايات.

## أهمية حضور المحامي في طور البحث والتحقيق

كثيرًا ما تُبنى القناعة القضائية على التصريحات الأولية ومحاضر البحث والاستنطاق. ومن هنا تتجلى أهمية المؤازرة القانونية المبكرة في:

- السهر على احترام الضمانات الإجرائية وحقوق الدفاع ومشروعية إجراءات التفتيش والحجز والسماع.
- إثارة الدفوع الشكلية المتعلقة ببطلان الإجراءات أو سقوط الدعوى العمومية بالتقادم أو انعدام أركان الجريمة.
- تقديم مطالب الإفراج المؤقت مؤيدةً بالضمانات القانونية والواقعية الكافية، وطلب السماعات والمكافحات والاختبارات المضادة.

## القيام بالحق الشخصي لفائدة المتضرر

لا يقتصر العمل الجزائي على الدفاع عن المتهم، بل يشمل أيضًا تمثيل المتضرر عبر تحرير الشكايات المؤيدة بالمستندات، وتكوين ملف القيام بالحق الشخصي للمطالبة باسترجاع الحقوق وجبر الأضرار المادية والمعنوية الناتجة مباشرة عن الجريمة.`,
    },
    fr: {
      title:
        "Garanties de la défense en matière correctionnelle et criminelle : de l’enquête à la plaidoirie",
      excerpt:
        "Au pénal, la liberté individuelle, l’honneur et le patrimoine sont simultanément en jeu. Comprendre l’importance décisive d’une assistance juridique dès les premiers actes.",
      category: "Correctionnel & Criminel",
      author: "Maître Abir El Waer",
      readMinutes: 8,
      content: `Les affaires correctionnelles et criminelles revêtent une sensibilité particulière car elles touchent simultanément à la liberté individuelle, à la réputation et au patrimoine. Que notre client intervienne en qualité de prévenu/accusé ou de victime constituée partie civile, une intervention rigoureuse dès l’origine oriente durablement l’issue du dossier.

## La distinction entre matière correctionnelle et matière criminelle

La qualification pénale des faits détermine la juridiction compétente, le régime de l’instruction, les délais de recours et l’échelle des peines :

- **Les affaires correctionnelles (délits) :** infractions financières et chèques, abus de confiance, escroquerie, atteintes aux personnes ou délits routiers, jugés par le tribunal correctionnel avec possibilité d’opposition et d’appel.
- **Les affaires criminelles (crimes) :** infractions les plus graves impliquant généralement une instruction préparatoire obligatoire à double degré et un examen approfondi des preuves avant renvoi devant la cour criminelle.

## L’assistance dès l’enquête et devant le juge d’instruction

La conviction du tribunal s’appuie souvent sur les premières auditions et procès-verbaux. La présence précoce de l’avocat permet de :

- Veiller au strict respect des droits de la défense et à la régularité des perquisitions, saisies et auditions.
- Soulever en temps utile les exceptions de nullité procédurale, la prescription de l’action publique ou l’absence d’élément constitutif.
- Présenter des demandes de mise en liberté provisoire étayées et solliciter confrontations, auditions et contre-expertises.

## La constitution de partie civile au profit de la victime

L’accompagnement pénal englobe également la défense des victimes : rédaction de plaintes documentées, suivi de l’enquête et constitution de partie civile afin d’obtenir la restitution des droits et la réparation des préjudices subis.`,
    },
    en: {
      title:
        "Defence safeguards in misdemeanour and criminal cases: from initial inquiry to trial",
      excerpt:
        "In criminal proceedings, personal liberty, reputation and financial interests are simultaneously at stake. Why early legal representation transforms the trajectory of a case.",
      category: "Criminal & Misdemeanour",
      author: "Abir El Waer",
      readMinutes: 8,
      content: `Misdemeanour and serious criminal matters carry extraordinary sensitivity because they affect liberty, personal standing and financial security all at once. Whether representing a defendant or an injured civil claimant, early and disciplined legal intervention shapes the entire trajectory of the file.

## Misdemeanours vs. serious criminal felonies

The statutory classification of an offence governs the competent court, investigation rules, appeal windows and sentencing range:

- **Misdemeanour proceedings:** encompass offences such as cheque and financial offences, breach of trust, fraud, non-aggravated assault and road traffic offences, heard before misdemeanour courts with opposition and appeal rights.
- **Serious criminal proceedings:** involve graver charges typically requiring formal judicial investigation across two tiers and thorough forensic scrutiny prior to trial before criminal assizes.

## Early representation during police inquiry and judicial investigation

Judicial findings are frequently shaped by initial statements and investigative records. Retaining counsel from the outset safeguards key rights:

- Monitoring compliance with procedural guarantees, defence rights and lawful search, seizure and questioning rules.
- Raising timely procedural nullity challenges, statutory limitation defences or missing legal elements of the offence.
- Filing well-supported bail applications and requesting witness hearings, confrontations and independent counter-expert reports.

## Representing victims as civil claimants

Criminal advocacy also protects injured parties through well-documented criminal complaints and civil party claims seeking restitution and full compensation for direct material and moral harm.`,
    },
  },
  {
    id: 6,
    slug: "commercial-disputes-and-negotiable-instruments",
    image: P(6077190),
    publishedAt: "2026-01-08T09:00:00Z",
    ar: {
      title:
        "المنازعات التجارية وحماية الأصل التجاري والأوراق التجارية: قراءة عملية للتجار والمؤسسات",
      excerpt:
        "يقوم النشاط التجاري على السرعة والائتمان، لكن غياب التحوط القانوني في الأوراق التجارية وعقود الكراء التجاري قد يعرّض المؤسسة لمخاطر جسيمة.",
      category: "تجاري",
      author: "الأستاذة عبير الواعر",
      readMinutes: 7,
      content: `يتميّز القانون التجاري بقواعد خاصة تختلف عن القواعد المدنية العامة من حيث حرية الإثبات بين التجار، وتضامن المدينين، والسرعة في الإجراءات، والآجال المسقطة القصيرة في الأوراق التجارية. ولذلك يحتاج التاجر والشركة إلى يقظة قانونية مستمرة في معاملاتهما اليومية.

## أولًا: حماية الأصل التجاري والحق في الكراء التجاري

يُعدّ الأصل التجاري بما يشتمل عليه من حرفاء وسمعة تجارية وحق في الإجارة وعلامة وتجهيزات أحد أثمن مقومات المشروع التجاري. ومن أبرز المزالق التي ننبّه إليها الموكلين:

- إبرام عقود كراء لمحلات تجارية دون التثبت من شروط اكتساب الملكية التجارية وحق التجديد أو غرامة الحرمان.
- شراء أصل تجاري أو تسييره حرًا دون احترام إجراءات الإشهار القانوني وآجال اعتراض دائني البائع، مما قد يجعل المشتري مسؤولًا بالتضامن عن ديون سابقة.

## ثانيًا: الأوراق التجارية واستخلاص الديون التجارية

الكمبيالة والشيك والسند لأمر أدوات وفاء وائتمان تحكمها شكليات قانونية صارمة؛ فأي إغفال لبيان إلزامي أو تفويت لأجل الاحتجاج والرجوع الصرفي قد يُفقد الورقة صفتها الصرفية ويحوّلها إلى مجرد سند عادي. لذا نحرص على مباشرة إجراءات الاستخلاص والأوامر بالدفع والحجوز التحفظية فور حلول الأجل.

## ثالثًا: المنازعات بين التجار وعقود التوزيع والشراكة

عند نشوب خلاف حول عقود التوريد أو الوكالة التجارية أو التوزيع الحصري، نعمل أولًا على تقييم حجم الخسائر وإمكانية التسوية التفاوضية السريعة التي تحفظ استمرارية النشاط، فإن تعذّر الحل الودي باشرنا الدعوى التجارية ملفًا متكامل المؤيدات من فواتير مؤشّرة، وصولات تسليم، ومراسلات تجارية رسمية.`,
    },
    fr: {
      title:
        "Litiges commerciaux, fonds de commerce et effets de commerce : repères pratiques pour les entreprises",
      excerpt:
        "La vie des affaires exige rapidité et crédit, mais l’imprudence juridique autour des chèques, lettres de change ou baux commerciaux expose l’entreprise à des risques majeurs.",
      category: "Commercial",
      author: "Maître Abir El Waer",
      readMinutes: 7,
      content: `Le droit commercial obéit à des règles propres distinctes du droit civil : liberté de la preuve entre commerçants, solidarité présumée des débiteurs, célérité procédurale et délais de prescription ou de déchéance très brefs en matière d’effets de commerce. Une vigilance juridique constante est donc indispensable.

## 1. Protéger le fonds de commerce et le bail commercial

Le fonds de commerce — clientèle, achalandage, droit au bail, enseigne et matériel — constitue souvent l’actif principal de l’entreprise. Parmi les pièges les plus fréquents :

- Signer un bail sans vérifier les conditions d’acquisition de la propriété commerciale, le droit au renouvellement ou l’indemnité d’éviction.
- Acquérir un fonds de commerce ou conclure une gérance libre sans respecter les formalités légales de publicité et les délais d’opposition des créanciers, exposant l’acquéreur à une responsabilité solidaire.

## 2. Effets de commerce et recouvrement des créances

La lettre de change, le chèque et le billet à ordre obéissent à un formalisme cambiaire strict : l’omission d’une mention obligatoire ou le dépassement des délais de protêt et de recours peut faire perdre au titre sa force cambiaire. Nous engageons sans délai les procédures d’injonction de payer et les saisies conservatoires dès l’échéance.

## 3. Différends entre commerçants, distribution et fourniture

Face à un litige d’approvisionnement, d’agence commerciale ou de distribution exclusive, nous évaluons d’abord la faisabilité d’une transaction rapide préservant la continuité d’exploitation ; à défaut d’accord amiable, nous engageons le contentieux commercial sur un dossier complet de factures acceptées, bons de livraison et mises en demeure.`,
    },
    en: {
      title:
        "Commercial disputes, business goodwill and negotiable instruments: practical guidance for businesses",
      excerpt:
        "Commerce relies on speed and credit, yet overlooking strict rules around bills of exchange, cheques or commercial leases can expose a company to severe financial risk.",
      category: "Commercial",
      author: "Abir El Waer",
      readMinutes: 7,
      content: `Commercial law operates under specialised rules distinct from general civil law: freedom of proof between merchants, joint liability of debtors, expedited procedures and short statutory deadlines governing negotiable instruments. Businesses therefore require steady legal vigilance.

## 1. Protecting business goodwill and commercial lease rights

Business goodwill—comprising clientele, trade name, equipment and leasehold rights—is frequently an enterprise’s most valuable asset. Common pitfalls include:

- Executing commercial leases without verifying the statutory conditions for lease renewal protection or eviction compensation.
- Acquiring a business or entering a management lease without observing mandatory public notice formalities and creditor opposition windows, which can expose the buyer to joint liability for prior debts.

## 2. Negotiable instruments and commercial debt recovery

Bills of exchange, cheques and promissory notes are governed by strict formal requirements: omitting a mandatory statutory detail or missing protest and recourse deadlines can strip the instrument of its commercial enforcement status. We act promptly at maturity with payment orders and conservatory attachments.

## 3. Inter-merchant, supply and distribution disputes

When disputes arise over supply, commercial agency or exclusive distribution agreements, we first assess swift negotiated settlements that preserve business continuity; where litigation is unavoidable, we build an airtight commercial claim supported by signed invoices, delivery receipts and formal notices.`,
    },
  },
  {
    id: 7,
    slug: "personal-status-and-inheritance-settlement",
    image: P(6077296),
    publishedAt: "2025-12-19T09:00:00Z",
    ar: {
      title:
        "قضايا الأحوال الشخصية وتصفية التركات: مقاربة قانونية تحفظ الحقوق وتصون خصوصية الأسرة",
      excerpt:
        "تتطلب قضايا الأسرة والمواريث توازنًا رقيقًا بين الحزم في صون الحقوق القانونية والحكمة في تجنيب الأسرة والأبناء وطأة النزاع المطوّل.",
      category: "شخصي",
      author: "الأستاذة عبير الواعر",
      readMinutes: 8,
      content: `تمثّل قضايا الأحوال الشخصية والمواريث جانبًا إنسانيًا دقيقًا في عمل المحامي؛ فهي لا تتعلق بأرقام وعقود فحسب، بل بروابط أسرية ومستقبل أبناء وحقوق إرثية متداخلة بين أفراد العائلة الواحدة. ومن هذا المنطلق نعتمد في مكتبنا منهجية تجمع بين السرية التامة، ومحاولة التقريب والصلح متى أمكن، والحزم القانوني الكامل عند اقتضاء التقاضي.

## أولًا: قضايا الزواج والطلاق والنفقة والحضانة

في دعاوى الفراق والطلاق بمختلف صورها القانونية، تبرز مسائل محورية تتطلب تأصيلًا دقيقًا وإثباتًا متوازنًا:

- تقدير النفقة الواجبة للزوجة والأبناء بما يتناسب مع الدخل الحقيقي للمنفق وحاجيات المنفق عليهم وتكاليف المعيشة والسكن والتعليم.
- إسناد الحضانة وتنظيم حق الزيارة والاصطحاب على قاعدة المصلحة الفضلى للمحضون باعتبارها المعيار الأسمى لدى قضاء الأسرة.
- تسوية الحقوق المالية والالتزامات المشتركة وتوثيق الاتفاقات الرضائية بأحكام قضائية نافذة تمنع تجدّد النزاع.

## ثانيًا: حصر الإرث وتصفية وقسمة التركات

كثيرًا ما يتأخر الورثة سنوات طويلة في تصفية التركة، فتتعقد الوضعية القانونية للعقارات والمنقولات والحسابات وتتشعب الأنصبة بتعاقب الوفيات. وتقوم المعالجة القانونية السليمة للتركة على خطوات مرتبة:

- استخراج حجة الوفاة وحصر الورثة الشرعيين والقانونيين وضبط فريضة كل وارث بدقة.
- جرد عناصر التركة الإيجابية والسلبية، وسداد الديون المتعلقة بها وتنفيذ الوصايا الصحيحة في حدودها القانونية.
- السعي إلى إبرام عقد قسمة رضائية عادلة وموثقة بين الورثة، أو مباشرة دعوى القسمة القضائية وفرز الأنصبة أو بيع ما لا يقبل القسمة العينية صونًا لحق كل ذي نصيب.`,
    },
    fr: {
      title:
        "Droit de la famille et liquidation des successions : préserver les droits dans le respect de l’intimité familiale",
      excerpt:
        "Les litiges familiaux et successoraux requièrent un juste équilibre entre la fermeté dans la défense des droits et la recherche de solutions apaisées protégeant l’intérêt des enfants.",
      category: "Famille",
      author: "Maître Abir El Waer",
      readMinutes: 8,
      content: `Le droit de la famille et des successions touche à la dimension la plus humaine du métier d’avocat : il ne s’agit pas seulement de chiffres ou d’actes, mais de liens familiaux, de l’avenir des enfants et de droits patrimoniaux partagés. Notre cabinet privilégie une approche alliant confidentialité stricte, recherche d’accords apaisés chaque fois que possible, et défense résolue devant le juge lorsque le contentieux s’impose.

## 1. Divorce, pension alimentaire et garde des enfants

Dans les procédures de divorce sous leurs différentes formes légales, plusieurs enjeux majeurs nécessitent une préparation rigoureuse :

- L’évaluation juste des pensions alimentaires selon les ressources réelles du débiteur et les besoins de logement, d’éducation et de vie des enfants.
- L’attribution de la garde et l’organisation du droit de visite guidées en priorité par l’intérêt supérieur de l’enfant.
- La liquidation des intérêts financiers communs et l’homologation judiciaire des accords amiables afin d’en garantir l’exécution.

## 2. Dévolution et partage des successions

Reporter pendant des années le règlement d’une succession complique la situation juridique des biens immobiliers et des comptes bancaires au fil des générations. Une liquidation ordonnée suit des étapes claires :

- Établissement de l’acte de décès et de l’acte d’hérédité déterminant avec exactitude la part de chaque héritier.
- Inventaire complet de l’actif et du passif successoral, apurement des dettes et exécution des legs dans les limites légales.
- Rédaction d’un acte de partage amiable équitable ou introduction d’une action en partage judiciaire ou licitation lorsque la division en nature est impossible.`,
    },
    en: {
      title:
        "Personal status and estate settlement: safeguarding legal entitlements while protecting family privacy",
      excerpt:
        "Family and inheritance matters demand a delicate balance between firm protection of legal rights and wise guidance that shields children and relatives from prolonged conflict.",
      category: "Family Law",
      author: "Abir El Waer",
      readMinutes: 8,
      content: `Personal status and estate matters touch the most human side of legal practice—involving family bonds, children’s wellbeing and intertwined inheritance entitlements. Our firm approaches every family matter with strict discretion, openness to constructive settlement wherever viable, and resolute advocacy when court protection is required.

## 1. Divorce, maintenance and child custody

Across all forms of divorce proceedings, three central issues require careful legal and evidentiary preparation:

- Assessing spousal and child maintenance realistically in light of actual income alongside housing, schooling and living costs.
- Determining custody and visitation arrangements guided above all by the child’s best interests.
- Settling shared financial entitlements and formalising amicable agreements through enforceable court orders.

## 2. Estate inventory and inheritance partition

Delaying estate settlement for years often complicates land titles, bank accounts and successive heirs’ shares. Sound estate administration follows clear, orderly steps:

- Securing official death and inheritance certificates establishing each heir’s exact legal share.
- Inventorying all estate assets and liabilities, settling valid debts and executing lawful wills within statutory limits.
- Negotiating a fair, documented amicable partition deed among heirs—or initiating judicial partition or court-ordered sale where physical division is impracticable.`,
    },
  },
  {
    id: 8,
    slug: "arbitration-clause-five-lines",
    image: P(34817076),
    publishedAt: "2025-12-01T09:00:00Z",
    ar: {
      title:
        "شرط التحكيم في العقود التجارية: خمسة ضوابط في الصياغة تحدّد أين وكيف يُحسم النزاع",
      excerpt:
        "يُكتب شرط التحكيم عادةً في السطور الأخيرة من العقد على عجل، لكنه يصبح البند الأول والأهم لحظة نشوب الخلاف. كيف نصوغ شرط تحكيم سليمًا وقابلًا للتنفيذ؟",
      category: "تحكيم واستشارات",
      author: "الأستاذة عبير الواعر",
      readMinutes: 6,
      content: `يلجأ المتعاقدون في العقود التجارية والاستثمارية وعقود المقاولات والشراكات إلى إدراج شرط التحكيم رغبةً في السرعة، والسرية، واختيار محكّمين ذوي دراية فنية بموضوع العقد. غير أن شرط التحكيم المعيب في صياغته قد يتحول هو نفسه إلى معركة إجرائية تستغرق شهورًا قبل البدء في أصل النزاع.

## الضوابط الخمسة لتحرير شرط تحكيم محكم

عندما نحرّر أو ندقق شرط تحكيم في مكتبنا، نتحقق من استيفائه لخمس ركائز لا غنى عنها:

- **تحديد نوع التحكيم بوضوح:** هل هو تحكيم مؤسسي يخضع لنظام مركز تحكيم معيّن ومسمّى بدقة، أم تحكيم حرّ يتطلب النص على آلية تعيين المحكّمين والسلطة المعيّنة عند امتناع أحد الأطراف؟
- **تعيين مقر التحكيم ولغته:** فمقر التحكيم لا يحدد مكان انعقاد الجلسات فحسب، بل يحدد القانون الإجرائي للتحكيم والمحكمة المختصة بدعاوى الإبطال والإكساء بالصيغة التنفيذية.
- **عدد المحكّمين:** محكّم فرد في العقود المتوسطة ترشيدًا للكلفة والوقت، أم هيئة ثلاثية في العقود الكبرى ذات التعقيد الفني والمالي؟
- **القانون الواجب التطبيق على موضوع النزاع:** النص صراحة على القانون الموضوعي الذي يفصل بموجبه المحكّمون في الحقوق والالتزامات.
- **نطاق المنازعات المشمولة بالشرط:** صياغة شاملة تغطي النزاعات المتعلقة بتفسير العقد، أو تنفيذه، أو صحته، أو فسخه، أو التعويض المترتب عنه.

إن خمسة أسطر تُصاغ برؤية قانونية خبيرة لحظة إبرام العقد، كفيلة بأن تحمي المؤسسة من سنوات من التنازع حول الاختصاص.`,
    },
    fr: {
      title:
        "La clause d’arbitrage dans les contrats d’affaires : cinq règles d’or pour sécuriser le règlement des litiges",
      excerpt:
        "Souvent reléguée aux dernières lignes d’un contrat, la clause compromissoire devient la clause la plus décisive dès qu’un différend survient. Comment la rédiger sans faille ?",
      category: "Arbitrage & Conseil",
      author: "Maître Abir El Waer",
      readMinutes: 6,
      content: `Dans les contrats commerciaux, d’investissement, de construction ou de partenariat, les parties choisissent fréquemment l’arbitrage pour sa célérité, sa confidentialité et la possibilité de désigner des arbitres spécialisés. Pourtant, une clause pathologique mal rédigée engendre des mois de contentieux préliminaire avant même d’aborder le fond du litige.

## Les cinq piliers d’une clause compromissoire efficace

Lorsque nous rédigeons ou auditons une clause d’arbitrage au cabinet, nous vérifions cinq éléments essentiels :

- **Type d’arbitrage :** arbitrage institutionnel soumis au règlement d’un centre précisément nommé, ou arbitrage ad hoc détaillant le mode de désignation et l’autorité de nomination en cas de blocage.
- **Siège et langue de l’arbitrage :** le siège détermine non seulement le lieu juridique de la procédure, mais aussi la loi procédurale et le juge étatique compétent pour les recours en annulation et l’exequatur.
- **Nombre d’arbitres :** arbitre unique pour maîtriser coûts et délais dans les contrats courants, ou tribunal de trois arbitres pour les opérations complexes à fort enjeu.
- **Droit applicable au fond :** mention expresse de la loi substantielle régissant l’interprétation et l’exécution des droits des parties.
- **Champ des différends couverts :** une formulation englobant l’interprétation, l’exécution, la validité, la résiliation et l’indemnisation.

Cinq lignes rédigées avec précision au moment de conclure protègent l’entreprise contre des années d’incertitude juridictionnelle.`,
    },
    en: {
      title:
        "The arbitration clause in commercial contracts: five drafting rules that govern how disputes are resolved",
      excerpt:
        "Often written hastily in the final lines of an agreement, the arbitration clause becomes the single most critical provision the moment a dispute arises. Here is how to draft it enforceably.",
      category: "Arbitration & Advisory",
      author: "Abir El Waer",
      readMinutes: 6,
      content: `Parties to commercial, investment, construction and joint venture contracts regularly include arbitration clauses for speed, confidentiality and specialist decision-makers. Yet a poorly drafted “pathological” clause can trigger months of procedural battles before the merits are ever heard.

## Five pillars of an airtight arbitration clause

Whenever we draft or review an arbitration clause, we verify five indispensable elements:

- **Institutional vs. ad hoc arbitration:** clearly specify whether the arbitration is administered by a named arbitral institution under its rules, or ad hoc with a fallback appointing authority if one party refuses to nominate an arbitrator.
- **Seat and language of arbitration:** the legal seat determines the procedural law of the arbitration and which state court has supervisory jurisdiction over annulment or enforcement.
- **Number of arbitrators:** a sole arbitrator to streamline cost and timing for mid-sized contracts, or a three-member tribunal for high-value technical disputes.
- **Governing substantive law:** explicitly state the law governing the contract’s interpretation and the parties’ rights and obligations.
- **Scope of disputes covered:** broad wording encompassing disputes relating to interpretation, performance, validity, termination and damages.

Five carefully drafted lines at contract signing can spare an enterprise years of jurisdictional litigation.`,
    },
  },
];

function mapDbPostToLocale(post: BlogPost, locale: SiteLocale): LocalizedBlogPost {
  if (locale === "ar") {
    return { ...post, isOriginalArabicOnly: false };
  }
  const match = CURATED_ARTICLES.find((a) => a.slug === post.slug);
  if (match) {
    const tr = match[locale];
    return {
      ...post,
      title: tr.title,
      excerpt: tr.excerpt,
      category: tr.category,
      author: tr.author,
      readMinutes: tr.readMinutes,
      content: tr.content,
      isOriginalArabicOnly: false,
    };
  }
  return { ...post, isOriginalArabicOnly: true };
}

function getFallbackArticles(locale: SiteLocale): LocalizedBlogPost[] {
  return CURATED_ARTICLES.map((item) => {
    const tr = item[locale];
    return {
      id: item.id,
      slug: item.slug,
      title: tr.title,
      excerpt: tr.excerpt,
      category: tr.category,
      author: tr.author,
      readMinutes: tr.readMinutes,
      published: true,
      image: item.image,
      content: tr.content,
      publishedAt: new Date(item.publishedAt),
      isOriginalArabicOnly: false,
    };
  });
}

export async function getPublishedArticles(
  locale: SiteLocale,
  limit?: number
): Promise<LocalizedBlogPost[]> {
  if (hasDatabase) {
    try {
      const baseQuery = db
        .select()
        .from(blogPosts)
        .where(eq(blogPosts.published, true))
        .orderBy(desc(blogPosts.publishedAt));
      const rows = limit ? await baseQuery.limit(limit) : await baseQuery;
      if (rows.length > 0) {
        return rows.map((row) => mapDbPostToLocale(row, locale));
      }
    } catch (error) {
      console.error("[articles] database unavailable, serving curated fallback:", error);
    }
  }
  const fallback = getFallbackArticles(locale);
  return limit ? fallback.slice(0, limit) : fallback;
}

export async function getPublishedArticleBySlug(
  slug: string,
  locale: SiteLocale
): Promise<LocalizedBlogPost | null> {
  if (hasDatabase) {
    try {
      const rows = await db
        .select()
        .from(blogPosts)
        .where(eq(blogPosts.slug, slug))
        .limit(1);
      const post = rows[0];
      if (post) {
        if (!post.published) return null;
        return mapDbPostToLocale(post, locale);
      }
    } catch (error) {
      console.error("[articles] database lookup failed, checking curated fallback:", error);
    }
  }
  const curated = CURATED_ARTICLES.find((item) => item.slug === slug);
  if (!curated) return null;
  const tr = curated[locale];
  return {
    id: curated.id,
    slug: curated.slug,
    title: tr.title,
    excerpt: tr.excerpt,
    category: tr.category,
    author: tr.author,
    readMinutes: tr.readMinutes,
    published: true,
    image: curated.image,
    content: tr.content,
    publishedAt: new Date(curated.publishedAt),
    isOriginalArabicOnly: false,
  };
}
