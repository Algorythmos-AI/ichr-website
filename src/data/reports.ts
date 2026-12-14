// The document library on /reports.
//
// WHY A FILE AND NOT THE DATABASE: the same reasons as src/data/videos.ts. A report is a
// PDF and a cover in git, published by a deploy; the database would add a migration and
// an admin surface for a handful of rows that change a few times a year.
//
// TO ADD A REPORT:
//   1. public/reports/<slug>/report.<lang>.pdf  (the document, as supplied; a print file
//      is cropped to its trim box first — no content change)
//   2. public/reports/<slug>/cover.jpg          (page 1, about 1200 px high)
//   3. node scripts/gen-image-variants.mjs <slug>
//   4. an entry below, with copy in all three locales. `bytes` is the file's size on disk.
// src/lib/reports.test.ts fails the build if a file, a size, a cover variant or a
// translation is missing.
//
// Attribution matters here. Only some documents are the Coalition's own; the others are
// published by member and partner organisations and are credited to them, with their
// findings stated as theirs.

import type { Locale } from '@/i18n';

export interface ReportCopy {
  title: string;
  /** Optional second line, e.g. the study's printed subtitle. */
  subtitle?: string;
  /** "Report", "Study", "Poster" … in this language. */
  kind: string;
  /** The organisation(s) that produced it, as credited on the document. */
  author: string;
  /** What period or event it covers — the document's own dating, never a guess. */
  coverage: string;
  /** Two or three sentences, attributed to the document, keeping its hedges. */
  summary: string;
  /** The document's own caveats (translation status, illustrations …). */
  note?: string;
  /** Required when `graphic` is true: what the reader is being warned about. */
  warning?: string;
}

export interface Report {
  /** Folder under public/reports/. Lowercase kebab-case. */
  slug: string;
  /** Site-absolute path of the PDF. */
  file: string;
  /** Site-absolute path of the cover image (page 1). */
  cover: string;
  /** Size on disk, stated before the click. reports.test.ts checks it. */
  bytes: number;
  pages: number;
  /** The document's own language. */
  docLang: Locale;
  /** Contains, or links to, graphic material: the download sits behind a warning. */
  graphic: boolean;
  copy: Record<Locale, ReportCopy>;
}

const ICHRO = {
  en: 'International Coalition of Human Rights Organizations (ICHRO)',
  ar: 'التحالف الدولي لمنظمات حقوق الإنسان (ICHRO)',
  fr: "Coalition internationale des organisations de défense des droits de l'homme (ICHRO)",
} as const;

/** Display order: the Coalition's own report first, then partner reports, then the poster. */
export const REPORTS: Report[] = [
  {
    slug: 'chemical-weapons-chlorine-sudan',
    file: '/reports/chemical-weapons-chlorine-sudan/report.en.pdf',
    cover: '/reports/chemical-weapons-chlorine-sudan/cover.jpg',
    bytes: 6692490,
    pages: 24,
    docLang: 'en',
    graphic: false,
    copy: {
      en: {
        title: 'Documenting the Use of Chemical Weapons and Chlorine Gas in Sudan: A Comprehensive Report',
        kind: 'Report',
        author: ICHRO.en,
        coverage: 'Sources reviewed through October 2026',
        summary:
          'Examines allegations, reported by intelligence, human rights and press sources, that the Sudanese Armed Forces developed and used chlorine-filled munitions around Khartoum, Kordofan and Darfur from 2024. The evidence it reviews is documentary, visual and circumstantial; the report notes that no laboratory results identifying the agent were available at publication. It calls for an independent international investigation.',
      },
      ar: {
        title: 'توثيق استخدام الأسلحة الكيميائية وغاز الكلور في السودان: تقرير شامل',
        kind: 'تقرير',
        author: ICHRO.ar,
        coverage: 'المصادر مُراجَعة حتى أكتوبر 2026',
        summary:
          'يتناول التقرير ادعاءات، أوردتها مصادر استخباراتية وحقوقية وصحفية، بأن القوات المسلحة السودانية طوّرت ذخائر محشوة بالكلور واستخدمتها حول الخرطوم وكردفان ودارفور منذ عام 2024. والأدلة التي يستعرضها وثائقية ومرئية وظرفية، ويشير التقرير إلى أنه لم تتوافر عند النشر نتائج مختبرية تحدد المادة المستخدمة. ويدعو إلى تحقيق دولي مستقل.',
      },
      fr: {
        title: "Documenter l'utilisation d'armes chimiques et de chlore au Soudan : rapport complet",
        kind: 'Rapport',
        author: ICHRO.fr,
        coverage: "Sources examinées jusqu'en octobre 2026",
        summary:
          "Examine les allégations, rapportées par des sources de renseignement, des organisations de défense des droits de l'homme et la presse, selon lesquelles les Forces armées soudanaises auraient mis au point et utilisé des munitions au chlore autour de Khartoum, du Kordofan et du Darfour à partir de 2024. Les éléments examinés sont documentaires, visuels et circonstanciels ; le rapport précise qu'aucun résultat de laboratoire identifiant l'agent n'était disponible à la publication. Il demande une enquête internationale indépendante.",
      },
    },
  },
  {
    slug: 'kanabi-wad-madani-crimes-against-civilians',
    file: '/reports/kanabi-wad-madani-crimes-against-civilians/report.en.pdf',
    cover: '/reports/kanabi-wad-madani-crimes-against-civilians/cover.jpg',
    bytes: 2920353,
    pages: 30,
    docLang: 'en',
    graphic: true,
    copy: {
      en: {
        title: 'Kanabi and Wad Madani: Crimes Against Civilians',
        kind: 'Documentation report',
        author: 'Sudanese Rural Community (SRC)',
        coverage: 'Events of January 2025, Al-Jazira State',
        summary:
          'A case file on killings, detentions, arson and identity-based targeting of civilians in the kanabi settlements and in Wad Madani after the Rapid Support Forces withdrew, which the SRC attributes to the Sudanese army and allied forces. Its register records 83 witnesses and at least 1,800 people killed without trial in the area covered.',
        note: 'English illustrated reading version: a non-certified, partly abridged translation. The French original is the complete evidence record. The cover illustration is conceptual.',
        warning:
          'This report contains descriptions of killings, throat-cutting and mutilation, and links to recordings of them.',
      },
      ar: {
        title: 'الكنابي وود مدني: جرائم ضد المدنيين',
        kind: 'تقرير توثيقي',
        author: 'منظمة مجتمع الريف السوداني (SRC)',
        coverage: 'أحداث يناير 2025، ولاية الجزيرة',
        summary:
          'ملف قضية عن عمليات القتل والاحتجاز والحرق والاستهداف على أساس الهوية التي طالت المدنيين في الكنابي وفي ود مدني بعد انسحاب قوات الدعم السريع، وتنسبها المنظمة إلى الجيش السوداني والقوات المتحالفة معه. ويسجّل سجلّها 83 شاهداً وما لا يقل عن 1,800 شخص قُتلوا دون محاكمة في المنطقة المشمولة.',
        note: 'نسخة إنجليزية مصوّرة للقراءة: ترجمة غير معتمدة ومختصرة جزئياً. النسخة الفرنسية الأصلية هي السجل الكامل للأدلة. صورة الغلاف تعبيرية.',
        warning: 'يتضمن هذا التقرير أوصافاً لعمليات قتل وذبح وتمثيل بالجثث، وروابط إلى تسجيلات لها.',
      },
      fr: {
        title: 'Kanabi et Wad Madani : crimes contre les civils',
        kind: 'Rapport de documentation',
        author: 'Organisation de la communauté rurale soudanaise (SRC)',
        coverage: "Événements de janvier 2025, État d'Al-Jazira",
        summary:
          "Dossier sur les meurtres, détentions, incendies et ciblages fondés sur l'identité visant des civils dans les kanabi et à Wad Madani après le retrait des Forces de soutien rapide, que la SRC attribue à l'armée soudanaise et aux forces alliées. Son registre recense 83 témoins et au moins 1 800 personnes tuées sans procès dans la zone couverte.",
        note: "Version de lecture illustrée en anglais : traduction non certifiée et partiellement abrégée. L'original français constitue le dossier de preuves complet. L'illustration de couverture est conceptuelle.",
        warning:
          "Ce rapport contient des descriptions de meurtres, d'égorgements et de mutilations, ainsi que des liens vers leurs enregistrements.",
      },
    },
  },
  {
    slug: 'identity-color-based-violence-sudan',
    file: '/reports/identity-color-based-violence-sudan/report.en.pdf',
    cover: '/reports/identity-color-based-violence-sudan/cover.jpg',
    bytes: 2360085,
    pages: 42,
    docLang: 'en',
    graphic: false,
    copy: {
      en: {
        title: 'Identity and Color-Based Violence in Sudan',
        subtitle:
          'A human rights study documenting attacks on civilians in Campo Tayba, Gezira State, January 2025',
        kind: 'Study',
        author: 'Darfur Victims Support Organization (DVSO) and Canabi Congress',
        coverage: 'Events of January 2025, Gezira State',
        summary:
          'Drawing on interviews with victims and witnesses, the study documents attacks on the village of Campo Tayba that it says killed more than 40 civilians and displaced families, and attributes them to the Sudan Shield Forces, allied with the Sudanese army, and to other groups. It calls for investigations and accountability.',
      },
      ar: {
        title: 'العنف القائم على الهوية واللون في السودان',
        subtitle: 'دراسة حقوقية توثّق الهجمات على المدنيين في كمبو طيبة، ولاية الجزيرة، يناير 2025',
        kind: 'دراسة',
        author: 'منظمة دعم ضحايا دارفور (DVSO) ومؤتمر الكنابي',
        coverage: 'أحداث يناير 2025، ولاية الجزيرة',
        summary:
          'استناداً إلى مقابلات مع الضحايا والشهود، توثّق الدراسة هجمات على قرية كمبو طيبة تقول إنها أودت بحياة أكثر من 40 مدنياً وشرّدت أسراً، وتنسبها إلى قوات درع السودان المتحالفة مع الجيش السوداني وإلى مجموعات أخرى. وتدعو إلى التحقيق والمحاسبة.',
      },
      fr: {
        title: "La violence fondée sur l'identité et la couleur au Soudan",
        subtitle:
          "Étude sur les droits de l'homme documentant les attaques contre des civils à Campo Tayba, État d'Al-Gezira, janvier 2025",
        kind: 'Étude',
        author: 'Organisation de soutien aux victimes du Darfour (DVSO) et Congrès des Kanabi',
        coverage: "Événements de janvier 2025, État d'Al-Gezira",
        summary:
          "S'appuyant sur des entretiens avec des victimes et des témoins, l'étude documente des attaques contre le village de Campo Tayba qui, selon elle, ont tué plus de 40 civils et déplacé des familles, et les attribue aux Forces du Bouclier du Soudan, alliées à l'armée soudanaise, ainsi qu'à d'autres groupes. Elle appelle à des enquêtes et à l'établissement des responsabilités.",
      },
    },
  },
  {
    slug: 'brussels-conference-violations-poster',
    file: '/reports/brussels-conference-violations-poster/poster.en.pdf',
    cover: '/reports/brussels-conference-violations-poster/cover.jpg',
    bytes: 1152762,
    pages: 1,
    docLang: 'en',
    graphic: true,
    copy: {
      en: {
        title: 'Violations by the Sudanese Armed Forces (SAF) and Allied Militias Against Civilians',
        kind: 'Poster',
        author: ICHRO.en,
        coverage: 'Brussels Conference on Sudan, 4 December 2026',
        summary:
          'The poster displayed at the Brussels Conference on Sudan. Its QR codes link to video evidence of killings, beheadings and ethnic targeting, and to the full Identity and Kanabi reports.',
        note: 'Print size 40 × 50 cm.',
        warning: 'The QR codes on this poster open graphic and disturbing video footage.',
      },
      ar: {
        title: 'انتهاكات القوات المسلحة السودانية والميليشيات المتحالفة معها ضد المدنيين',
        kind: 'ملصق',
        author: ICHRO.ar,
        coverage: 'مؤتمر بروكسل بشأن السودان، 4 ديسمبر 2026',
        summary:
          'الملصق الذي عُرض في مؤتمر بروكسل بشأن السودان. تقود رموز QR فيه إلى أدلة مصوّرة على عمليات قتل وقطع رؤوس واستهداف عرقي، وإلى النصين الكاملين لتقريرَي الهوية والكنابي.',
        note: 'مقاس الطباعة 40 × 50 سم.',
        warning: 'تفتح رموز QR في هذا الملصق مقاطع فيديو صادمة ومزعجة.',
      },
      fr: {
        title:
          'Violations commises par les Forces armées soudanaises (FAS) et les milices alliées contre les civils',
        kind: 'Affiche',
        author: ICHRO.fr,
        coverage: 'Conférence de Bruxelles sur le Soudan, 4 décembre 2026',
        summary:
          "L'affiche présentée à la Conférence de Bruxelles sur le Soudan. Ses codes QR renvoient à des preuves vidéo de meurtres, de décapitations et de ciblages ethniques, ainsi qu'aux textes complets des rapports sur la violence fondée sur l'identité et sur Kanabi.",
        note: "Format d'impression 40 × 50 cm.",
        warning: 'Les codes QR de cette affiche ouvrent des vidéos choquantes et éprouvantes.',
      },
    },
  },
];
