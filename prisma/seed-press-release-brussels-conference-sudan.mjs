// Press release, Brussels, 4 December 2026 — the Conference on Human Rights in Sudan, held in
// Brussels (Press Club Brussels Europe) with European organisations, civil society groups and
// organisations working on women's rights and child protection.
//
// Source: press/DEC (notes.rtf — English only — and nine event photographs, 1280x720 and
// 1600x900, sent by the client on 6 December 2026). AR and FR are translations.
//
// Usage:
//   DRY_RUN=1   node --env-file=.env.local prisma/seed-press-release-brussels-conference-sudan.mjs
//               node --env-file=.env.local prisma/seed-press-release-brussels-conference-sudan.mjs   # DRAFT
//   PUBLISH=1   node --env-file=.env.local prisma/seed-press-release-brussels-conference-sudan.mjs   # live
//   UNPUBLISH=1 node --env-file=.env.local prisma/seed-press-release-brussels-conference-sudan.mjs
//
// Covers: FORCE=1 node scripts/gen-photo-card.mjs prisma/seed-press-release-brussels-conference-sudan.mjs
//
// EDITORIAL NOTES (6 December 2026, decisions by the owner):
//  - DATE AND DATELINE: Brussels, 4 December 2026, the conference day named in the text. The
//    text carries no signed date.
//  - TEXT: the client's text, verbatim in substance. Light copy-edit only: zero-width spaces
//    and stray leading spaces removed; an Arabic comma (،) after "European organizations"
//    replaced and the list given its "and"; mid-section line breaks kept as paragraphs. The
//    source sign-off "The International Coalition of Human Rights Organizations(NGOs)" and its
//    hashtag lines are replaced by the house sign-off; a few of the hashtags go to `hashtags`.
//  - HEDGES: "reported violations" is kept in all three languages. "Currently the worst
//    humanitarian crisis in the world" is the client's wording and is kept.
//  - "Kanabi (agricultural camp)" is the client's gloss and is kept: AR الكنابي (المخيمات
//    الزراعية), FR Kanabi (campements agricoles).
//  - VENUE: the text does not name it; the photographs show Press Club Brussels Europe. It is
//    named in the gallery captions only, not in the body.
//  - PEOPLE: no speaker is named. The roll-up in the photographs lists speakers, but the client
//    did not supply names for the photographs, so the captions describe roles only.
//  - GALLERY: eight of the nine photographs. Photo "01.26.45" (a framed exhibition poster of a
//    badly injured child, captioned with an attribution the text does not make) is NOT used.
//  - COVER: photo cards in all three locales, built from photo "01.27.15" (a speaker at the
//    podium, the Coalition slide on screen, the audience), natural colour.
//  - The event itself was not found in outside reporting on 6 December 2026; it is attested by
//    the client's photographs and the Coalition's own conference roll-up.
import { pathToFileURL } from 'node:url';
import { publishStatement, envOpts } from './lib/press-statement.mjs';

export const SLUG = 'brussels-conference-human-rights-sudan-december-2026';
// Generated once, 6 December 2026. Never regenerate.
export const TRANSLATION_KEY = '3ac1b20e-be32-444a-8b6a-960e54df8a58';

const img = (f) => `/blog/${SLUG}/${f}`;

const EN_BODY = `On 4 December 2026, the Conference on Human Rights in Sudan convened in the Belgian capital, bringing together numerous European organizations, civil society groups standing in solidarity with war victims, and organizations dedicated to women's rights and child protection.

Participants heard several reports addressing the state of constitutional and legal rights for civilians amid the war in Sudan, with a particular focus on rural human rights—especially in Darfur, Kordofan and the Central Region.

The reports also covered the use and impact of chemical weapons, the killings and abuses suffered by the Kanabi (agricultural camp) communities and discrimination against citizens based on ethnic, racial or geographic origin.

Furthermore, presentations highlighted the violations committed against women, the deprivation of children's rights to education, healthcare and identification documents, as well as the role of foreign interference in prolonging the war and exacerbating civilian suffering.

The attendees unanimously agreed on the absence of any effective, impartial legal or judicial frameworks to protect human rights in Sudan. They noted that this void has resulted in egregious violations, including indiscriminate shelling and drone strikes targeting civilian gatherings in villages and cities, causing heavy casualties among civilians, including women and children.

Participants also condemned the systematic destruction of markets, schools, medical centers, water resources, trade routes and supply lines. In addition, they pointed to the exploitation of civilians as instruments of war—through ethnic or tribal mobilization and their use as human shields—alongside the proliferation of armed militias committing grave abuses driven by political, ideological, ethnic or other discriminatory motives.

On the ground, reported violations included extrajudicial executions, arbitrary detentions based on mere suspicion, torture, enforced disappearances, the weaponization of food and the obstruction of humanitarian organizations from reaching those in need, leaving thousands of families facing imminent famine.

At the conclusion of the meeting, participants unanimously agreed on the urgent need to address and submit recommendations to all relevant United Nations bodies and to call for an emergency session of the UN Security Council regarding the situation in Sudan.

They also resolved to engage and pressure the European Union to fulfill its role in accordance with its founding principles and to urge the European Parliament to hold urgent hearings.

Finally, the conference called for a broad awareness campaign to highlight the ongoing tragedy in Sudan—currently the worst humanitarian crisis in the world—alongside a public mobilization and advocacy drive to expose the perpetrators, financiers and decision-makers behind this war, hold them accountable, bring them to justice, assist survivors, and rebuild affected communities and families.

---

**INTERNATIONAL COALITION OF HUMAN RIGHTS ORGANIZATIONS**

Advancing Human Rights • Peace • Justice

Brussels, 4 December 2026`;

const EN_EXCERPT =
  'On 4 December 2026, the Conference on Human Rights in Sudan convened in Brussels. Participants agreed that no effective, impartial legal framework protects civilians in Sudan, and called for recommendations to UN bodies, an emergency session of the Security Council and urgent hearings in the European Parliament.';

const AR_BODY = `في 4 ديسمبر 2026، انعقد في العاصمة البلجيكية مؤتمر حقوق الإنسان في السودان، بمشاركة عدد كبير من المنظمات الأوروبية، ومجموعات المجتمع المدني المتضامنة مع ضحايا الحرب، والمنظمات المعنية بحقوق المرأة وحماية الطفل.

واستمع المشاركون إلى عدة تقارير تناولت أوضاع الحقوق الدستورية والقانونية للمدنيين في ظل الحرب في السودان، مع تركيز خاص على حقوق الإنسان في الريف، ولا سيما في دارفور وكردفان والإقليم الأوسط.

كما تناولت التقارير استخدام الأسلحة الكيميائية وآثارها، وعمليات القتل والانتهاكات التي تعرّضت لها مجتمعات الكنابي (المخيمات الزراعية)، والتمييز ضد المواطنين على أساس الأصل العرقي أو العنصري أو الجغرافي.

وسلّطت العروض المقدّمة الضوء كذلك على الانتهاكات المرتكبة بحق النساء، وحرمان الأطفال من حقوقهم في التعليم والرعاية الصحية ووثائق الهوية، إضافةً إلى دور التدخل الأجنبي في إطالة أمد الحرب ومضاعفة معاناة المدنيين.

وأجمع الحاضرون على غياب أي أطر قانونية أو قضائية فعّالة ومحايدة لحماية حقوق الإنسان في السودان، مشيرين إلى أن هذا الفراغ أدّى إلى انتهاكات جسيمة، من بينها القصف العشوائي والضربات بالطائرات المسيّرة التي تستهدف تجمعات المدنيين في القرى والمدن، ما أوقع خسائر فادحة في صفوف المدنيين، ومنهم نساء وأطفال.

كما أدان المشاركون التدمير الممنهج للأسواق والمدارس والمراكز الطبية وموارد المياه وطرق التجارة وخطوط الإمداد. وأشاروا إلى استغلال المدنيين أدواتٍ للحرب، من خلال التعبئة العرقية أو القبلية واستخدامهم دروعاً بشرية، إلى جانب انتشار الميليشيات المسلحة التي ترتكب انتهاكات جسيمة بدوافع سياسية أو أيديولوجية أو عرقية أو غيرها من الدوافع التمييزية.

وعلى أرض الواقع، شملت الانتهاكات المُبلَّغ عنها الإعدامات خارج نطاق القضاء، والاحتجاز التعسفي لمجرد الاشتباه، والتعذيب، والاختفاء القسري، واستخدام الغذاء سلاحاً، وعرقلة وصول المنظمات الإنسانية إلى المحتاجين، ما جعل آلاف الأسر تواجه خطر مجاعة وشيكة.

وفي ختام الاجتماع، أجمع المشاركون على الحاجة الملحّة إلى صياغة توصيات ورفعها إلى جميع هيئات الأمم المتحدة المعنية، والدعوة إلى عقد جلسة طارئة لمجلس الأمن الدولي بشأن الوضع في السودان.

كما قرّروا التواصل مع الاتحاد الأوروبي والضغط عليه للاضطلاع بدوره وفقاً لمبادئه التأسيسية، وحثّ البرلمان الأوروبي على عقد جلسات استماع عاجلة.

وأخيراً، دعا المؤتمر إلى حملة توعية واسعة لتسليط الضوء على المأساة المستمرة في السودان، التي تُعدّ حالياً أسوأ أزمة إنسانية في العالم، إلى جانب حملة تعبئة ومناصرة عامة لكشف مرتكبي هذه الحرب وممّوليها وصانعي القرار فيها، ومحاسبتهم وتقديمهم إلى العدالة، ومساعدة الناجين، وإعادة بناء المجتمعات والأسر المتضررة.

---

**التحالف الدولي لمنظمات حقوق الإنسان**

النهوض بحقوق الإنسان • السلام • العدالة

بروكسل، 4 ديسمبر 2026`;

const AR_EXCERPT =
  'في 4 ديسمبر 2026، انعقد في بروكسل مؤتمر حقوق الإنسان في السودان. وأجمع المشاركون على غياب أي إطار قانوني فعّال ومحايد يحمي المدنيين في السودان، ودعوا إلى رفع توصيات إلى هيئات الأمم المتحدة، وعقد جلسة طارئة لمجلس الأمن، وجلسات استماع عاجلة في البرلمان الأوروبي.';

const FR_BODY = `Le 4 décembre 2026, la Conférence sur les droits de l'homme au Soudan s'est tenue dans la capitale belge, réunissant de nombreuses organisations européennes, des groupes de la société civile solidaires des victimes de la guerre et des organisations engagées pour les droits des femmes et la protection de l'enfance.

Les participants ont entendu plusieurs rapports consacrés à la situation des droits constitutionnels et juridiques des civils dans la guerre au Soudan, avec une attention particulière aux droits humains en milieu rural, notamment au Darfour, au Kordofan et dans la région du Centre.

Les rapports ont également porté sur l'emploi des armes chimiques et leurs effets, sur les meurtres et les exactions subis par les communautés des Kanabi (campements agricoles), et sur les discriminations visant des citoyens en raison de leur origine ethnique, raciale ou géographique.

Les interventions ont en outre mis en lumière les violations commises contre les femmes, la privation des enfants de leurs droits à l'éducation, aux soins de santé et aux documents d'identité, ainsi que le rôle des ingérences étrangères dans la prolongation de la guerre et l'aggravation des souffrances des civils.

Les participants ont unanimement constaté l'absence de tout cadre juridique ou judiciaire effectif et impartial pour protéger les droits humains au Soudan. Ils ont relevé que ce vide a entraîné des violations graves, notamment des bombardements aveugles et des frappes de drones visant des rassemblements de civils dans les villages et les villes, causant de lourdes pertes parmi les civils, dont des femmes et des enfants.

Les participants ont également condamné la destruction systématique de marchés, d'écoles, de centres médicaux, de ressources en eau, de routes commerciales et de lignes d'approvisionnement. Ils ont en outre dénoncé l'instrumentalisation des civils comme armes de guerre — par la mobilisation ethnique ou tribale et leur utilisation comme boucliers humains —, ainsi que la prolifération de milices armées commettant des exactions graves pour des motifs politiques, idéologiques, ethniques ou d'autres motifs discriminatoires.

Sur le terrain, les violations signalées comprennent des exécutions extrajudiciaires, des détentions arbitraires sur simple soupçon, la torture, des disparitions forcées, l'utilisation de la nourriture comme arme et l'entrave à l'accès des organisations humanitaires aux personnes dans le besoin, exposant des milliers de familles à une famine imminente.

À l'issue de la réunion, les participants ont unanimement reconnu la nécessité urgente d'élaborer et de soumettre des recommandations à tous les organes compétents des Nations unies et d'appeler à une session d'urgence du Conseil de sécurité de l'ONU sur la situation au Soudan.

Ils ont également décidé de s'adresser à l'Union européenne et de faire pression sur elle afin qu'elle joue son rôle conformément à ses principes fondateurs, et d'exhorter le Parlement européen à tenir des auditions urgentes.

Enfin, la conférence a appelé à une vaste campagne de sensibilisation pour mettre en lumière la tragédie qui se poursuit au Soudan — actuellement la pire crise humanitaire au monde —, ainsi qu'à une mobilisation publique et à une action de plaidoyer pour dénoncer les auteurs, les financeurs et les décideurs de cette guerre, les amener à rendre des comptes, les traduire en justice, venir en aide aux survivants et reconstruire les communautés et les familles touchées.

---

**COALITION INTERNATIONALE DES ORGANISATIONS DE DÉFENSE DES DROITS DE L'HOMME**

Promouvoir les droits de l'homme • La paix • La justice

Bruxelles, 4 décembre 2026`;

const FR_EXCERPT =
  "Le 4 décembre 2026, la Conférence sur les droits de l'homme au Soudan s'est tenue à Bruxelles. Les participants ont constaté qu'aucun cadre juridique effectif et impartial ne protège les civils au Soudan et ont appelé à des recommandations aux organes de l'ONU, à une session d'urgence du Conseil de sécurité et à des auditions urgentes au Parlement européen.";

// Gallery: eight of the client's nine photographs (see EDITORIAL NOTES). Files are
// re-encoded from press/DEC in this order.
export const GALLERY_SOURCES = [
  'WhatsApp Image 2026-12-06 at 01.27.15.jpeg',
  'WhatsApp Image 2026-12-06 at 01.29.48.jpeg',
  'WhatsApp Image 2026-12-06 at 01.31.54.jpeg',
  'WhatsApp Image 2026-12-06 at 01.29.15.jpeg',
  'WhatsApp Image 2026-12-06 at 01.27.31.jpeg',
  'WhatsApp Image 2026-12-06 at 01.25.42.jpeg',
  'WhatsApp Image 2026-12-06 at 01.27.56.jpeg',
  'WhatsApp Image 2026-12-06 at 01.28.18.jpeg',
];

const CAPTIONS = {
  en: [
    'A speaker addresses the Conference on Human Rights in Sudan, Press Club Brussels Europe, 4 December 2026.',
    "A speaker at the podium beside the Coalition's Brussels Conference on Sudan roll-up, Press Club Brussels Europe, 4 December 2026.",
    "A speaker at the podium in front of the Coalition's roll-up on documenting the use of chemical weapons and chlorine gas in Sudan, Press Club Brussels Europe, 4 December 2026.",
    'A speaker addresses the conference, Press Club Brussels Europe, 4 December 2026.',
    "Participants at the conference, beside the speakers' table draped with the flag of Sudan, Press Club Brussels Europe, 4 December 2026.",
    'Participants follow a video presentation during the conference, Press Club Brussels Europe, 4 December 2026.',
    'Participants at the conference, Press Club Brussels Europe, 4 December 2026.',
    'The conference audience, Press Club Brussels Europe, 4 December 2026.',
  ],
  ar: [
    'متحدثة أمام مؤتمر حقوق الإنسان في السودان، نادي الصحافة بروكسل أوروبا، 4 ديسمبر 2026.',
    'متحدثة على المنصة بجوار لافتة التحالف لمؤتمر بروكسل حول السودان، نادي الصحافة بروكسل أوروبا، 4 ديسمبر 2026.',
    'متحدثة على المنصة أمام لافتة التحالف حول توثيق استخدام الأسلحة الكيميائية وغاز الكلور في السودان، نادي الصحافة بروكسل أوروبا، 4 ديسمبر 2026.',
    'متحدث أمام المؤتمر، نادي الصحافة بروكسل أوروبا، 4 ديسمبر 2026.',
    'مشاركون في المؤتمر بجوار منصة المتحدثين المغطاة بعلم السودان، نادي الصحافة بروكسل أوروبا، 4 ديسمبر 2026.',
    'مشاركون يتابعون عرضاً مصوّراً خلال المؤتمر، نادي الصحافة بروكسل أوروبا، 4 ديسمبر 2026.',
    'مشاركون في المؤتمر، نادي الصحافة بروكسل أوروبا، 4 ديسمبر 2026.',
    'جمهور المؤتمر، نادي الصحافة بروكسل أوروبا، 4 ديسمبر 2026.',
  ],
  fr: [
    "Une intervenante devant la Conférence sur les droits de l'homme au Soudan, Press Club Brussels Europe, 4 décembre 2026.",
    "Une intervenante au pupitre, à côté du kakémono de la Coalition pour la Conférence de Bruxelles sur le Soudan, Press Club Brussels Europe, 4 décembre 2026.",
    "Une intervenante au pupitre, devant le kakémono de la Coalition sur la documentation de l'emploi d'armes chimiques et de chlore au Soudan, Press Club Brussels Europe, 4 décembre 2026.",
    'Un intervenant devant la conférence, Press Club Brussels Europe, 4 décembre 2026.',
    'Des participants à la conférence, à côté de la table des intervenants drapée du drapeau soudanais, Press Club Brussels Europe, 4 décembre 2026.',
    'Des participants suivent une présentation vidéo pendant la conférence, Press Club Brussels Europe, 4 décembre 2026.',
    'Des participants à la conférence, Press Club Brussels Europe, 4 décembre 2026.',
    'Le public de la conférence, Press Club Brussels Europe, 4 décembre 2026.',
  ],
};

const gallery = (locale) =>
  CAPTIONS[locale].map((caption, i) => ({ url: img(`photo-${i + 1}.jpg`), caption, order: i }));

export const STATEMENT = {
  slug: SLUG,
  translationKey: TRANSLATION_KEY,
  category: 'Press Release',
  date: '2026-12-04',
  hashtags: [
    '#international_coalition_for_h_rights',
    '#Sudan',
    '#SudanHumanRights',
    '#BrusselsConference',
    '#ProtectCivilians',
  ],
  locales: [
    {
      locale: 'en',
      title: 'Brussels Conference on Human Rights in Sudan, 4 December 2026',
      excerpt: EN_EXCERPT,
      body: EN_BODY,
      location: 'Brussels',
      authorName: 'ICHRO Communications',
      coverImageUrl: img('cover.jpg'),
      gallery: gallery('en'),
    },
    {
      locale: 'ar',
      title: 'مؤتمر بروكسل لحقوق الإنسان في السودان، 4 ديسمبر 2026',
      excerpt: AR_EXCERPT,
      body: AR_BODY,
      location: 'بروكسل',
      authorName: 'إعلام ICHRO',
      coverImageUrl: img('cover-ar.jpg'),
      gallery: gallery('ar'),
    },
    {
      locale: 'fr',
      title: "Conférence de Bruxelles sur les droits de l'homme au Soudan, 4 décembre 2026",
      excerpt: FR_EXCERPT,
      body: FR_BODY,
      location: 'Bruxelles',
      authorName: 'Communication ICHRO',
      coverImageUrl: img('cover-fr.jpg'),
      gallery: gallery('fr'),
    },
  ],
};

// The band is the client's photo "01.27.15", copied as press/DEC/brussels-band.jpg (untracked).
export const PHOTO_CARD_BAND = { photo: 'press/DEC/brussels-band.jpg', tone: 'natural' };

export const PHOTO_CARDS = {
  en: {
    file: 'cover.jpg',
    label: 'PRESS RELEASE',
    org: 'Brussels Conference on Human Rights in Sudan',
    headline: 'Participants call for an emergency session of the UN Security Council',
    dateline: 'BRUSSELS',
    date: 'Date: 4 December 2026',
    lead: 'European organisations and civil society groups agreed that no effective, impartial legal framework protects civilians in Sudan, and called for recommendations to UN bodies and urgent hearings in the European Parliament.',
  },
  ar: {
    file: 'cover-ar.jpg',
    rtl: true,
    label: 'بيان صحفي',
    org: 'مؤتمر بروكسل لحقوق الإنسان في السودان',
    headline: 'المشاركون يدعون إلى جلسة طارئة لمجلس الأمن الدولي',
    dateline: 'بروكسل',
    date: 'التاريخ: 4 ديسمبر 2026',
    lead: 'أجمعت منظمات أوروبية ومجموعات من المجتمع المدني على غياب أي إطار قانوني فعّال ومحايد يحمي المدنيين في السودان، ودعت إلى رفع توصيات إلى هيئات الأمم المتحدة وعقد جلسات استماع عاجلة في البرلمان الأوروبي.',
  },
  fr: {
    file: 'cover-fr.jpg',
    label: 'COMMUNIQUÉ DE PRESSE',
    org: "Conférence de Bruxelles sur les droits de l'homme au Soudan",
    headline: "Les participants appellent à une session d'urgence du Conseil de sécurité de l'ONU",
    dateline: 'BRUXELLES',
    date: 'Date : 4 décembre 2026',
    lead: "Organisations européennes et société civile ont constaté qu'aucun cadre juridique effectif et impartial ne protège les civils au Soudan, et appelé à saisir les organes de l'ONU et à des auditions urgentes au Parlement européen.",
  },
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  publishStatement(STATEMENT, envOpts()).catch((e) => {
    console.error(e.message ?? e);
    process.exit(1);
  });
}
