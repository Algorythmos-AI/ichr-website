// Statement, Geneva, 12 December 2026 — "Condemning the Shelling of Civilians in Reheid Al-Birdi,
// South Darfur" (published as "…the Drone Strike on Civilians…", see the notes).
// Source: press/DEC/5 (the client's text, notes.rtf, and two photographs; received 13 December
// 2026). AR and FR are translations.
//
// One file, three locales. The mechanism lives in prisma/lib/press-statement.mjs.
//
// Usage:
//   DRY_RUN=1   node --env-file=.env.local prisma/seed-statement-reheid-al-birdi-south-darfur.mjs
//               node --env-file=.env.local prisma/seed-statement-reheid-al-birdi-south-darfur.mjs   # DRAFT
//   PUBLISH=1   node --env-file=.env.local prisma/seed-statement-reheid-al-birdi-south-darfur.mjs   # live
//   UNPUBLISH=1 node --env-file=.env.local prisma/seed-statement-reheid-al-birdi-south-darfur.mjs
//
// Covers: FORCE=1 node scripts/gen-photo-card.mjs prisma/seed-statement-reheid-al-birdi-south-darfur.mjs
// Variants: node scripts/gen-image-variants.mjs condemnation-drone-strike-civilians-reheid-al-birdi-south-darfur-december-2026
//
// EDITORIAL NOTES (14 December 2026, decisions by the owner):
//  - VERBATIM in substance, including the direct attribution of the strike to the Sudanese Armed
//    Forces. Light copy-edit only: the "NGOs" header and the "Statement." line dropped, closing
//    full stops on the title and date dropped, zero-width spaces removed, paragraph breaks kept.
//  - TITLE: the client's title says "Shelling"; the text describes a drone strike. Published as
//    "Statement Condemning the Drone Strike on Civilians in Reheid Al-Birdi, South Darfur", at
//    the owner's choice.
//  - THE TOLL is the client's and is internally consistent: six killed at once and ten injured,
//    four of whom died on Saturday morning, so ten killed and six injured.
//  - OUTSIDE REPORTING (14 December): Assayha reports the same toll (10 killed, 6 injured, SAF
//    drones, Friday evening). Darfur24 (13 December) reports four killed and eight injured, says
//    a local RSF deputy commander was among the dead, and attributes the strike to the army as
//    local sources' belief. The owner chose to publish the client's text as sent.
//  - Date 12 December 2026, as written; Friday 11 December is correct for the strike. Dateline
//    Geneva at the owner's choice (the text names no city). House sign-off.
//  - Spelling: "Reheid Al-Birdi" as the client writes it (elsewhere Rahad al-Berdi); AR رهيد البردي,
//    as on the locality sign in the client's photograph.
//  - Hashtags: the house set, at the owner's choice. The client's set (#BrusselsConference,
//    #Kordofan, #darfour) is not used: the strike was in South Darfur and unrelated to the
//    conference.
//  - Cover: photo cards from the client's photograph of the Reheid Al-Birdi locality headquarters
//    sign, natural colour. The second photograph (the South Darfur Ministry of Health gate, likely
//    in Nyala, with a bloodstain on the ground) is not used, at the owner's choice. No gallery.
import { pathToFileURL } from 'node:url';
import { publishStatement, envOpts } from './lib/press-statement.mjs';

export const SLUG = 'condemnation-drone-strike-civilians-reheid-al-birdi-south-darfur-december-2026';
// Generated once, 14 December 2026. Never regenerate.
export const TRANSLATION_KEY = '27a0a5a6-c3ef-434d-a68f-b8e09590a4f9';

const img = (f) => `/blog/${SLUG}/${f}`;

const EN_BODY = `The International Coalition of Human Rights Organizations strongly condemns the drone strike carried out by the Sudanese Armed Forces (SAF), which targeted residential neighbourhoods in the town of Reheid Al-Birdi, South Darfur State, on the evening of Friday, 11 December 2026, resulting in the killing of ten civilians and the injury of six others.

The strike occurred at approximately 8:00 p.m., claiming the lives of six individuals instantly and injuring ten others, four of whom subsequently succumbed to their wounds on Saturday morning. The attack sparked widespread panic among residents after hitting densely populated areas in the centre of the town.

The Coalition underscores that the deliberate targeting of civilians constitutes a war crime, and that the deployment of unmanned aerial vehicles (UAVs) does not absolve parties of their obligations under international humanitarian law to protect civilian populations, adhere to the principle of distinction between civilians and combatants, uphold proportionality, and take all feasible precautions to avoid and minimise incidental loss of civilian life.

The Coalition demands that the Sudanese Armed Forces immediately cease all attacks against civilians and residential areas. It further calls for an independent, impartial international investigation into the Reheid Al-Birdi incident, encompassing command responsibility as well as the planning and execution of the strike, to ensure full accountability for all perpetrators.

Furthermore, the Coalition urges the Independent International Fact-Finding Mission for the Sudan and the Office of the United Nations High Commissioner for Human Rights (OHCHR) to document the incident, preserve physical evidence and survivor testimonies, ensure the protection of witnesses and victims' families, and make all collected evidence available to competent judicial authorities. It also stresses the urgent need to provide immediate medical care to the wounded and to facilitate unimpeded humanitarian access to those affected.

The Coalition calls upon the international community to take concrete, effective measures to protect civilians, prevent the use of weapons and drones in the commission of grave violations against them, and translate statements of condemnation into tangible actions that halt ongoing attacks and advance accountability.

Extending its deepest condolences to the families of the deceased and the residents of Reheid Al-Birdi, the Coalition reaffirms that the rights of victims to truth, justice and reparations must remain central to any efforts to end the conflict, and that political settlements must never come at the expense of accountability for serious international crimes.

---

**INTERNATIONAL COALITION OF HUMAN RIGHTS ORGANIZATIONS**

Advancing Human Rights • Peace • Justice

Geneva, 12 December 2026`;

const EN_EXCERPT =
  'The Coalition condemns the Sudanese Armed Forces drone strike on residential neighbourhoods of Reheid Al-Birdi, South Darfur, on the evening of 11 December, which killed ten civilians and injured six, and calls for an independent, impartial international investigation.';

const AR_BODY = `يدين التحالف الدولي لمنظمات حقوق الإنسان بشدة الغارة بطائرة مسيّرة التي نفذتها القوات المسلحة السودانية، واستهدفت أحياءً سكنية في مدينة رهيد البردي بولاية جنوب دارفور مساء يوم الجمعة 11 ديسمبر 2026، ما أسفر عن مقتل عشرة مدنيين وإصابة ستة آخرين.

ووقعت الغارة نحو الساعة الثامنة مساءً، فأودت بحياة ستة أشخاص على الفور وأصابت عشرة آخرين، توفي أربعة منهم متأثرين بجراحهم صباح يوم السبت. وقد أثار الهجوم حالة واسعة من الذعر بين السكان بعد أن أصاب مناطق مكتظة بالسكان في وسط المدينة.

ويؤكد التحالف أن الاستهداف المتعمد للمدنيين يشكّل جريمة حرب، وأن استخدام الطائرات المسيّرة لا يُعفي الأطراف من التزاماتها بموجب القانون الدولي الإنساني بحماية السكان المدنيين، والتقيّد بمبدأ التمييز بين المدنيين والمقاتلين، ومراعاة مبدأ التناسب، واتخاذ جميع الاحتياطات الممكنة لتجنّب الخسائر العرضية في أرواح المدنيين والحدّ منها.

ويطالب التحالف القوات المسلحة السودانية بالوقف الفوري لجميع الهجمات على المدنيين والمناطق السكنية. كما يدعو إلى تحقيق دولي مستقل ونزيه في حادثة رهيد البردي، يشمل مسؤولية القيادة إلى جانب التخطيط للغارة وتنفيذها، بما يضمن المساءلة الكاملة لجميع مرتكبيها.

ويحثّ التحالف كذلك بعثة الأمم المتحدة الدولية المستقلة لتقصّي الحقائق بشأن السودان ومفوضية الأمم المتحدة السامية لحقوق الإنسان على توثيق الحادثة، وحفظ الأدلة المادية وشهادات الناجين، وضمان حماية الشهود وأسر الضحايا، وإتاحة جميع الأدلة التي يتم جمعها للسلطات القضائية المختصة. ويشدّد أيضاً على الحاجة العاجلة إلى تقديم الرعاية الطبية الفورية للجرحى وتيسير وصول المساعدات الإنسانية دون عوائق إلى المتضررين.

ويدعو التحالف المجتمع الدولي إلى اتخاذ تدابير ملموسة وفعّالة لحماية المدنيين، ومنع استخدام الأسلحة والطائرات المسيّرة في ارتكاب انتهاكات جسيمة بحقهم، وترجمة بيانات الإدانة إلى أفعال ملموسة توقف الهجمات المستمرة وتعزّز المساءلة.

وإذ يتقدّم التحالف بأحرّ التعازي إلى أسر الضحايا وسكان رهيد البردي، فإنه يجدّد التأكيد على أن حقوق الضحايا في الحقيقة والعدالة وجبر الضرر يجب أن تظل محوراً لأي جهود لإنهاء النزاع، وأن التسويات السياسية يجب ألا تأتي أبداً على حساب المساءلة عن الجرائم الدولية الجسيمة.

---

**التحالف الدولي لمنظمات حقوق الإنسان**

النهوض بحقوق الإنسان • السلام • العدالة

جنيف، 12 ديسمبر 2026`;

const AR_EXCERPT =
  'يدين التحالف الغارة بطائرة مسيّرة التي نفذتها القوات المسلحة السودانية على أحياء سكنية في رهيد البردي بجنوب دارفور مساء 11 ديسمبر، وأسفرت عن مقتل عشرة مدنيين وإصابة ستة، ويدعو إلى تحقيق دولي مستقل ونزيه.';

const FR_BODY = `La Coalition internationale des organisations de défense des droits de l'homme condamne fermement la frappe de drone menée par les Forces armées soudanaises (FAS), qui a visé des quartiers résidentiels de la ville de Reheid Al-Birdi, dans l'État du Darfour-Sud, le soir du vendredi 11 décembre 2026, tuant dix civils et en blessant six autres.

La frappe a eu lieu vers 20 heures ; elle a coûté la vie à six personnes sur le coup et en a blessé dix autres, dont quatre ont succombé à leurs blessures le samedi matin. L'attaque a semé une vive panique parmi les habitants après avoir touché des zones densément peuplées du centre-ville.

La Coalition souligne que le ciblage délibéré de civils constitue un crime de guerre et que le recours à des véhicules aériens sans pilote (drones) ne dispense pas les parties de leurs obligations au titre du droit international humanitaire : protéger les populations civiles, respecter le principe de distinction entre civils et combattants, respecter le principe de proportionnalité et prendre toutes les précautions possibles pour éviter et réduire au minimum les pertes accidentelles en vies civiles.

La Coalition exige que les Forces armées soudanaises cessent immédiatement toute attaque contre les civils et les zones résidentielles. Elle demande en outre une enquête internationale indépendante et impartiale sur l'incident de Reheid Al-Birdi, portant sur la responsabilité du commandement ainsi que sur la planification et l'exécution de la frappe, afin que tous les auteurs aient à rendre pleinement des comptes.

La Coalition exhorte par ailleurs la Mission internationale indépendante d'établissement des faits pour le Soudan et le Haut-Commissariat des Nations Unies aux droits de l'homme (HCDH) à documenter l'incident, à préserver les preuves matérielles et les témoignages des survivants, à assurer la protection des témoins et des familles des victimes, et à mettre l'ensemble des preuves recueillies à la disposition des autorités judiciaires compétentes. Elle insiste également sur l'urgence de soigner immédiatement les blessés et de garantir un accès humanitaire sans entrave aux personnes touchées.

La Coalition appelle la communauté internationale à prendre des mesures concrètes et efficaces pour protéger les civils, empêcher l'utilisation d'armes et de drones pour commettre des violations graves à leur encontre, et traduire les déclarations de condamnation en actions tangibles qui mettent fin aux attaques en cours et font progresser l'établissement des responsabilités.

Présentant ses plus sincères condoléances aux familles des victimes et aux habitants de Reheid Al-Birdi, la Coalition réaffirme que les droits des victimes à la vérité, à la justice et à réparation doivent rester au cœur de tout effort visant à mettre fin au conflit, et que les règlements politiques ne doivent jamais se faire au détriment de l'obligation de rendre des comptes pour les crimes internationaux graves.

---

**COALITION INTERNATIONALE DES ORGANISATIONS DE DÉFENSE DES DROITS DE L'HOMME**

Promouvoir les droits de l'homme • La paix • La justice

Genève, 12 décembre 2026`;

const FR_EXCERPT =
  "La Coalition condamne la frappe de drone des Forces armées soudanaises contre des quartiers résidentiels de Reheid Al-Birdi, au Darfour-Sud, le soir du 11 décembre, qui a tué dix civils et en a blessé six, et demande une enquête internationale indépendante et impartiale.";

export const STATEMENT = {
  slug: SLUG,
  translationKey: TRANSLATION_KEY,
  category: 'Statement',
  date: '2026-12-12',
  hashtags: ['#international_coalition_for_h_rights', '#Sudan', '#Darfur', '#ProtectCivilians'],
  locales: [
    {
      locale: 'en',
      title: 'Statement Condemning the Drone Strike on Civilians in Reheid Al-Birdi, South Darfur',
      excerpt: EN_EXCERPT,
      body: EN_BODY,
      location: 'Geneva',
      authorName: 'ICHRO Communications',
      coverImageUrl: img('cover.jpg'),
    },
    {
      locale: 'ar',
      title: 'بيان إدانة للغارة بطائرة مسيّرة على المدنيين في رهيد البردي بجنوب دارفور',
      excerpt: AR_EXCERPT,
      body: AR_BODY,
      location: 'جنيف',
      authorName: 'إعلام ICHRO',
      coverImageUrl: img('cover-ar.jpg'),
    },
    {
      locale: 'fr',
      title: 'Déclaration condamnant la frappe de drone contre des civils à Reheid Al-Birdi, au Darfour-Sud',
      excerpt: FR_EXCERPT,
      body: FR_BODY,
      location: 'Genève',
      authorName: 'Communication ICHRO',
      coverImageUrl: img('cover-fr.jpg'),
    },
  ],
};

// Cover: the client's photograph of the Reheid Al-Birdi locality headquarters sign, natural
// colour. Not committed (press/).
export const PHOTO_CARD_BAND = { photo: 'press/DEC/5/reheid-band.jpg', tone: 'natural' };

export const PHOTO_CARDS = {
  en: {
    file: 'cover.jpg',
    label: 'STATEMENT',
    org: 'The International Coalition of Human Rights Organizations',
    headline: 'condemns the drone strike on civilians in Reheid Al‑Birdi, South Darfur',
    dateline: 'GENEVA',
    date: 'Date: 12 December 2026',
    lead: 'A Sudanese Armed Forces drone strike on residential neighbourhoods on the evening of 11 December killed ten civilians and injured six. The Coalition calls for an independent, impartial international investigation.',
  },
  ar: {
    file: 'cover-ar.jpg',
    rtl: true,
    label: 'بيان',
    org: 'التحالف الدولي لمنظمات حقوق الإنسان',
    headline: 'يدين الغارة بطائرة مسيّرة على المدنيين في رهيد البردي بجنوب دارفور',
    dateline: 'جنيف',
    date: 'التاريخ: 12 ديسمبر 2026',
    lead: 'أسفرت غارة بطائرة مسيّرة نفذتها القوات المسلحة السودانية على أحياء سكنية مساء 11 ديسمبر عن مقتل عشرة مدنيين وإصابة ستة. ويدعو التحالف إلى تحقيق دولي مستقل ونزيه.',
  },
  fr: {
    file: 'cover-fr.jpg',
    label: 'DÉCLARATION',
    org: "La Coalition internationale des organisations de défense des droits de l'homme",
    headline: 'condamne la frappe de drone contre des civils à Reheid Al‑Birdi, au Darfour‑Sud',
    dateline: 'GENÈVE',
    date: 'Date : 12 décembre 2026',
    lead: "Une frappe de drone des Forces armées soudanaises contre des quartiers résidentiels a tué dix civils et en a blessé six le soir du 11 décembre. La Coalition demande une enquête internationale indépendante et impartiale.",
  },
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  publishStatement(STATEMENT, envOpts()).catch((e) => {
    console.error(e.message ?? e);
    process.exit(1);
  });
}
