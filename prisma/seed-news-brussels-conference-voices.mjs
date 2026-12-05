// News, Brussels, 5 December 2026 — two interviews recorded at the Conference on Human Rights in
// Sudan (Brussels, 4 December 2026) and published on the Coalition's YouTube channel on
// 5 December: Paulo Casaca (https://youtu.be/-SJvfvyiDjI, English) and a Sudanese participant
// (https://youtu.be/6eKPBTk-y3M, Arabic). Both are on /media; this article presents them.
//
// Source: the two videos themselves (transcribed and checked against the footage) and the
// client's conference conclusions text (Casaca's five proposals), sent on 5 December 2026.
//
// One file, three locales. The mechanism lives in prisma/lib/press-statement.mjs.
//
// Usage:
//   DRY_RUN=1   node --env-file=.env.local prisma/seed-news-brussels-conference-voices.mjs
//               node --env-file=.env.local prisma/seed-news-brussels-conference-voices.mjs   # DRAFT
//   PUBLISH=1   node --env-file=.env.local prisma/seed-news-brussels-conference-voices.mjs   # live
//   UNPUBLISH=1 node --env-file=.env.local prisma/seed-news-brussels-conference-voices.mjs
//
// Covers: FORCE=1 node scripts/gen-photo-card.mjs prisma/seed-news-brussels-conference-voices.mjs
//
// EDITORIAL NOTES (6 December 2026, decisions by the owner):
//  - NOT A STATEMENT. Category News: the Coalition presents what two speakers said. Every claim
//    is attributed to the speaker ("he said", "in his words"); the closing line says the views
//    are the speakers' own. Card label NEWS / أخبار / ACTUALITÉS, never STATEMENT.
//  - CHEMICAL WEAPONS: the 2024 use, the 2025 US sanctions and the OPCW council remark are
//    Mr Casaca's statements, reported as such. Quotes are from the video, verbatim ("act on it.
//    The evidence is there."; "should have been done yesterday, but if not yesterday, today").
//  - FIVE PROPOSALS: from the client's conference conclusions, attributed to them ("according to
//    the conference conclusions shared with the Coalition"), shortened.
//  - THE SECOND SPEAKER is unnamed ("a Sudanese participant") — the client has not supplied a
//    name. On camera he says "the Islamic Movement" (الحركة الإسلامية); the client's YouTube
//    title says "Muslim Brotherhood". Both terms, attributed: the Islamic Movement is described
//    as "the Islamist movement that grew out of Sudan's Muslim Brotherhood" (AR: التي خرجت من
//    رحم جماعة الإخوان المسلمين في السودان; FR: issu des Frères musulmans soudanais), and the
//    accusation stays his ("crimes he said it committed").
//  - Links: the two /media pages (relative, all locales) and the Coalition's press release on the
//    conference (brussels-conference-human-rights-sudan-december-2026), which must be live
//    first. No gallery.
//  - COVER: photo cards from the client's photograph of the closing panel (Mr Casaca seated,
//    right; the "Documenting the use of chemical weapons" roll-up behind), natural colour.
import { pathToFileURL } from 'node:url';
import { publishStatement, envOpts } from './lib/press-statement.mjs';

export const SLUG = 'brussels-conference-sudan-voices-december-2026';
// Generated once, 6 December 2026. Never regenerate.
export const TRANSLATION_KEY = '650dbcce-c8f7-477e-9343-41b2832aa11f';

const PRESS_RELEASE = 'brussels-conference-human-rights-sudan-december-2026';
const CASACA = 'brussels-conference-paulo-casaca';
const PARTICIPANT = 'brussels-conference-sudanese-participant';

const EN_BODY = `On 4 December 2026, human rights defenders, European organisations and members of the Sudanese diaspora met in Brussels for the Conference on Human Rights in Sudan, where the International Coalition of Human Rights Organizations (ICHRO) presented its documentation of violations against civilians. Two of the voices heard that day are now on the Coalition's media page, with English and Arabic subtitles.

**Paulo Casaca: "The evidence is there"**

Paulo Casaca, a former Member of the European Parliament who now directs the Brussels-based Alliance to Renew Cooperation among Humankind, spoke about chemical weapons in Sudan. He said there is extensive evidence that chemical weapons were used in 2024 by government forces and allied militias, and that apart from sanctions imposed by the United States in 2025, almost nothing has followed. In his words, no evidence has been collected and none has been acted upon, even though Sudan was only last week removed from a governing council of the organisation created to prevent chemical weapons.

He argued that the civilian authorities removed from government in the 2021 coup are the only viable and credible way to end the killing and to hold those responsible to account. His message to the European Parliament was direct: "Act on it. The evidence is there." He urged the Foreign Affairs Committee and its Subcommittee on Human Rights to demand that UN sanctions, now limited to Darfur, be extended to the whole of Sudan, and that foreign states fuelling destabilisation be stopped. "This is something that should have been done yesterday," he said, "but if not yesterday, today."

According to the conference conclusions shared with the Coalition, Mr Casaca's closing intervention set out five proposals for European and international action:

1. **Investigate and extend the arms embargo:** refer evidence of chemical weapons use to the Organisation for the Prohibition of Chemical Weapons, secure access for international investigators, extend the embargo to all of Sudan and tighten end-use checks on dual-use materials.
2. **Sanction the networks:** list the armed formations, front companies and financial intermediaries involved, and trace the gold revenues and supply chains that fund the war, while protecting humanitarian exemptions.
3. **Widen accountability beyond Darfur:** broaden the International Criminal Court referral, encourage national investigations under universal jurisdiction, support the UN Fact-Finding Mission, preserve evidence, protect witnesses and secure reparations for victims.
4. **Tie European cooperation to the protection of civilians:** humanitarian access, the closure of unofficial detention centres, the disarmament of auxiliary armed formations and respect for international humanitarian law, with support for women-led protection initiatives and a place for victims' representatives in peace talks.
5. **Hold a public hearing in the European Parliament in early 2027,** presenting the Coalition's reports and the conference conclusions to the Foreign Affairs Committee and the Subcommittee on Human Rights.

[Watch Paulo Casaca's interview](/media/${CASACA})

**A Sudanese participant: "Every criminal must be held to account"**

A Sudanese participant, speaking in Arabic, called the conference "a special and important day in the lives of the Sudanese people". He said the discussion was realistic and, for the first time, took on issues tied directly to Sudan's humanitarian reality, drawing on carefully documented papers presented by human rights activists and defenders.

He called for a serious international stance to stop the war and to punish every criminal and every militia responsible for crimes in Sudan, from the historical systematic violence in what was formerly southern Sudan, in Darfur and in the Nuba Mountains, to what is happening now in Kordofan. Members of the Sudanese diaspora also took part, discussing the future of the peace process.

Above all, he said, participants insisted that everyone who committed these crimes must be held to account, and that the Islamic Movement, the Islamist movement that grew out of Sudan's Muslim Brotherhood, must answer for the crimes he said it committed in the name of the military institution and through the leadership of the Sudanese army.

[Watch the participant's interview](/media/${PARTICIPANT})

**The conference's conclusions**

Participants called for recommendations to be submitted to the relevant United Nations bodies, for an emergency session of the UN Security Council on Sudan and for urgent hearings in the European Parliament. [Read the Coalition's press release on the conference](/news/${PRESS_RELEASE}).

The views expressed in these interviews are those of the speakers.

---

**INTERNATIONAL COALITION OF HUMAN RIGHTS ORGANIZATIONS**

Advancing Human Rights • Peace • Justice

Brussels, 5 December 2026`;

const EN_EXCERPT =
  'Two voices from the Brussels Conference on Human Rights in Sudan: former MEP Paulo Casaca urges Europe to act on the evidence of chemical weapons use and extend the arms embargo to all of Sudan, and a Sudanese participant calls for every perpetrator to be held to account.';

const AR_BODY = `في 4 ديسمبر 2026، اجتمع في بروكسل مدافعون عن حقوق الإنسان ومنظمات أوروبية وأبناء من الجالية السودانية في المهجر في مؤتمر حقوق الإنسان في السودان، حيث عرض التحالف الدولي لمنظمات حقوق الإنسان (ICHRO) توثيقه للانتهاكات المرتكبة بحق المدنيين. وباتت مقابلتان من أصوات ذلك اليوم متاحتين الآن على صفحة الوسائط التابعة للتحالف، مع ترجمة مصاحبة باللغتين العربية والإنجليزية.

**باولو كاساكا: «الأدلة موجودة»**

تحدّث باولو كاساكا، العضو السابق في البرلمان الأوروبي والمدير الحالي لجمعية «التحالف من أجل تجديد التعاون بين البشر» ومقرّها بروكسل، عن الأسلحة الكيميائية في السودان. وقال إن هناك أدلة وافرة على استخدام القوات الحكومية والميليشيات المتحالفة معها أسلحةً كيميائية في عام 2024، وإنه باستثناء العقوبات التي فرضتها الولايات المتحدة في عام 2025، لم يُتّخذ أي إجراء يُذكر. وبحسب تعبيره، لم تُجمع الأدلة ولم يُتصرّف بناءً عليها، رغم أن السودان أُبعد الأسبوع الماضي فقط من أحد المجالس القيادية في المنظمة المعنية بحظر الأسلحة الكيميائية.

ورأى أن السلطات المدنية التي أُطيح بها في انقلاب عام 2021 هي الحل الوحيد القابل للتطبيق وذو المصداقية لوقف القتل ومحاسبة المسؤولين. وكانت رسالته إلى البرلمان الأوروبي مباشرة: «تحرّكوا. الأدلة موجودة». ودعا لجنة الشؤون الخارجية واللجنة الفرعية لحقوق الإنسان إلى المطالبة بتوسيع عقوبات الأمم المتحدة، المقتصرة حاليًا على دارفور، لتشمل السودان بأكمله، وبوقف الدول الأجنبية التي تؤجّج زعزعة الاستقرار. وقال: «كان ينبغي فعل ذلك بالأمس، وإن لم يكن بالأمس فاليوم».

ووفقًا لخلاصات المؤتمر التي اطّلع عليها التحالف، طرح السيد كاساكا في مداخلته الختامية خمسة مقترحات للتحرك الأوروبي والدولي:

1. **التحقيق وتوسيع حظر السلاح:** إحالة أدلة استخدام الأسلحة الكيميائية إلى منظمة حظر الأسلحة الكيميائية، وضمان وصول المحققين الدوليين، وتوسيع الحظر ليشمل السودان كله، وتشديد الرقابة على الاستخدام النهائي للمواد ذات الاستخدام المزدوج.
2. **فرض العقوبات على الشبكات:** إدراج التشكيلات المسلحة والشركات الواجهة والوسطاء الماليين المتورطين، وتتبّع عائدات الذهب وسلاسل الإمداد التي تموّل الحرب، مع حماية الاستثناءات الإنسانية.
3. **توسيع المساءلة الدولية إلى ما بعد دارفور:** توسيع إحالة المحكمة الجنائية الدولية، وتشجيع التحقيقات الوطنية بموجب الولاية القضائية العالمية، ودعم بعثة الأمم المتحدة لتقصي الحقائق، وحفظ الأدلة، وحماية الشهود، وضمان جبر الضرر للضحايا.
4. **ربط التعاون الأوروبي بحماية المدنيين:** وصول المساعدات الإنسانية، وإغلاق مراكز الاحتجاز غير الرسمية، ونزع سلاح التشكيلات المسلحة المساندة، واحترام القانون الدولي الإنساني، مع دعم مبادرات الحماية التي تقودها النساء وإشراك ممثلي الضحايا في محادثات السلام.
5. **عقد جلسة استماع علنية في البرلمان الأوروبي مطلع عام 2027،** تُعرض فيها تقارير التحالف وخلاصات المؤتمر على لجنة الشؤون الخارجية واللجنة الفرعية لحقوق الإنسان.

[شاهد مقابلة باولو كاساكا](/ar/media/${CASACA})

**مشارك سوداني: «يجب محاسبة كل المجرمين»**

وصف أحد المشاركين السودانيين المؤتمر، متحدثًا بالعربية، بأنه «يوم خاص ومهم في حياة السودانيين». وقال إن النقاش كان واقعيًا، وتناول لأول مرة قضايا مهمة ترتبط بالواقع الإنساني في السودان، استنادًا إلى أوراق بالغة الدقة والتوثيق قدّمها نشطاء ومدافعون عن حقوق الإنسان.

ودعا إلى موقف دولي جاد لإيقاف الحرب ومعاقبة كل المجرمين وكل الميليشيات التي ارتكبت الجرائم في السودان، من جرائم العنف الممنهج التاريخية في جنوب السودان سابقًا ودارفور وجبال النوبة، إلى ما يحدث الآن في كردفان. كما شارك في المؤتمر عدد من السودانيين في المهجر، وتناقشوا حول مستقبل عملية السلام في البلاد.

وقال إن الأهم هو تأكيد الجميع على ضرورة محاسبة كل من ارتكب هذه الجرائم، وأن الحركة الإسلامية، وهي الحركة الإسلاموية التي خرجت من رحم جماعة الإخوان المسلمين في السودان، يجب أن تُحاسَب وتتحمّل مسؤولية الجرائم التي قال إنها ارتكبتها باسم المؤسسة العسكرية وعبر قيادات الجيش السوداني.

[شاهد مقابلة المشارك السوداني](/ar/media/${PARTICIPANT})

**خلاصات المؤتمر**

دعا المشاركون إلى رفع توصيات إلى هيئات الأمم المتحدة المعنية، وإلى عقد جلسة طارئة لمجلس الأمن الدولي بشأن السودان، وإلى عقد جلسات استماع عاجلة في البرلمان الأوروبي. [اقرأ البيان الصحفي للتحالف حول المؤتمر](/ar/news/${PRESS_RELEASE}).

الآراء الواردة في هاتين المقابلتين تعبّر عن أصحابها.

---

**التحالف الدولي لمنظمات حقوق الإنسان**

تعزيز حقوق الإنسان • السلام • العدالة

بروكسل، 5 ديسمبر 2026`;

const AR_EXCERPT =
  'صوتان من مؤتمر بروكسل لحقوق الإنسان في السودان: النائب الأوروبي السابق باولو كاساكا يدعو أوروبا إلى التحرك بناءً على أدلة استخدام الأسلحة الكيميائية وتوسيع حظر السلاح ليشمل السودان كله، ومشارك سوداني يطالب بمحاسبة كل مرتكبي الجرائم.';

const FR_BODY = `Le 4 décembre 2026, des défenseurs des droits humains, des organisations européennes et des membres de la diaspora soudanaise se sont réunis à Bruxelles pour la Conférence sur les droits de l'homme au Soudan, où la Coalition internationale des organisations de défense des droits de l'homme (ICHRO) a présenté sa documentation des violations commises contre les civils. Deux des voix entendues ce jour-là sont désormais disponibles sur la page médias de la Coalition, sous-titrées en anglais et en arabe.

**Paulo Casaca : « Les preuves sont là »**

Paulo Casaca, ancien député européen et directeur de l'association bruxelloise Alliance to Renew Cooperation among Humankind, s'est exprimé sur les armes chimiques au Soudan. Il a affirmé qu'il existe de nombreuses preuves de l'utilisation d'armes chimiques en 2024 par les forces gouvernementales et les milices alliées et que, hormis les sanctions imposées par les États-Unis en 2025, presque rien n'a suivi. Selon lui, aucune preuve n'a été recueillie ni suivie d'effet, alors même que le Soudan n'a été écarté que la semaine dernière d'un conseil dirigeant de l'organisation créée pour prévenir les armes chimiques.

Il a estimé que les autorités civiles écartées du pouvoir par le coup d'État de 2021 sont la seule solution viable et crédible pour mettre fin aux tueries et amener les responsables à rendre des comptes. Son message au Parlement européen était direct : « Agissez. Les preuves sont là. » Il a exhorté la commission des affaires étrangères et sa sous-commission des droits de l'homme à exiger que les sanctions de l'ONU, aujourd'hui limitées au Darfour, soient étendues à l'ensemble du Soudan, et que les États étrangers qui alimentent la déstabilisation soient arrêtés. « C'est quelque chose qui aurait dû être fait hier, a-t-il déclaré, mais à défaut d'hier, aujourd'hui. »

Selon les conclusions de la conférence transmises à la Coalition, M. Casaca a présenté dans son intervention de clôture cinq propositions d'action européenne et internationale :

1. **Enquêter et étendre l'embargo sur les armes :** transmettre les preuves d'utilisation d'armes chimiques à l'Organisation pour l'interdiction des armes chimiques, garantir l'accès des enquêteurs internationaux, étendre l'embargo à tout le Soudan et renforcer le contrôle de l'utilisation finale des biens à double usage.
2. **Sanctionner les réseaux :** inscrire sur les listes les formations armées, sociétés écrans et intermédiaires financiers impliqués, et retracer les revenus de l'or et les chaînes d'approvisionnement qui financent la guerre, tout en préservant les exemptions humanitaires.
3. **Élargir la justice internationale au-delà du Darfour :** étendre le renvoi devant la Cour pénale internationale, encourager les enquêtes nationales fondées sur la compétence universelle, soutenir la Mission d'établissement des faits de l'ONU, préserver les preuves, protéger les témoins et garantir des réparations aux victimes.
4. **Lier la coopération européenne à la protection des civils :** accès humanitaire, fermeture des centres de détention non officiels, désarmement des formations armées auxiliaires et respect du droit international humanitaire, avec un soutien aux initiatives de protection menées par des femmes et une place pour les représentants des victimes dans les pourparlers de paix.
5. **Tenir une audition publique au Parlement européen début 2027,** pour présenter les rapports de la Coalition et les conclusions de la conférence à la commission des affaires étrangères et à la sous-commission des droits de l'homme.

[Voir l'entretien avec Paulo Casaca](/fr/media/${CASACA})

**Un participant soudanais : « Tous les criminels doivent rendre des comptes »**

Un participant soudanais, s'exprimant en arabe, a qualifié la conférence de « journée particulière et importante dans la vie des Soudanais ». Il a estimé que la discussion avait été réaliste et qu'elle avait abordé, pour la première fois, des questions directement liées à la réalité humanitaire du Soudan, sur la base de documents d'une grande précision présentés par des militants et des défenseurs des droits humains.

Il a appelé à une position internationale sérieuse pour arrêter la guerre et punir tous les criminels et toutes les milices responsables de crimes au Soudan, des violences systématiques historiques dans l'ancien Sud-Soudan, au Darfour et dans les monts Nouba, jusqu'à ce qui se passe aujourd'hui au Kordofan. Des membres de la diaspora soudanaise ont également pris part aux échanges sur l'avenir du processus de paix.

Surtout, a-t-il dit, les participants ont insisté pour que tous les auteurs de ces crimes rendent des comptes, et pour que le Mouvement islamique, mouvement islamiste issu des Frères musulmans soudanais, réponde des crimes qu'il a, selon lui, commis au nom de l'institution militaire et par l'intermédiaire de la direction de l'armée soudanaise.

[Voir l'entretien avec le participant soudanais](/fr/media/${PARTICIPANT})

**Les conclusions de la conférence**

Les participants ont appelé à soumettre des recommandations aux organes compétents des Nations unies, à convoquer une session d'urgence du Conseil de sécurité sur le Soudan et à organiser des auditions urgentes au Parlement européen. [Lire le communiqué de presse de la Coalition sur la conférence](/fr/news/${PRESS_RELEASE}).

Les opinions exprimées dans ces entretiens n'engagent que leurs auteurs.

---

**COALITION INTERNATIONALE DES ORGANISATIONS DE DÉFENSE DES DROITS DE L'HOMME**

Promouvoir les droits de l'homme • La paix • La justice

Bruxelles, 5 décembre 2026`;

const FR_EXCERPT =
  "Deux voix de la Conférence de Bruxelles sur les droits de l'homme au Soudan : l'ancien député européen Paulo Casaca appelle l'Europe à agir sur les preuves d'utilisation d'armes chimiques et à étendre l'embargo sur les armes à tout le Soudan, et un participant soudanais demande que tous les auteurs de crimes rendent des comptes.";

export const STATEMENT = {
  slug: SLUG,
  translationKey: TRANSLATION_KEY,
  category: 'News',
  date: '2026-12-05',
  hashtags: ['#international_coalition_for_h_rights', '#Sudan', '#Brussels', '#ChemicalWeapons'],
  locales: [
    {
      locale: 'en',
      title: 'Voices from the Brussels Conference on Sudan: "Act on the Evidence" and Hold Every Perpetrator to Account',
      excerpt: EN_EXCERPT,
      body: EN_BODY,
      location: 'Brussels',
      authorName: 'ICHRO Communications',
      coverImageUrl: `/blog/${SLUG}/cover.jpg`,
    },
    {
      locale: 'ar',
      title: 'أصوات من مؤتمر بروكسل حول السودان: «تحرّكوا بناءً على الأدلة» ومحاسبة كل مرتكبي الجرائم',
      excerpt: AR_EXCERPT,
      body: AR_BODY,
      location: 'بروكسل',
      authorName: 'إعلام ICHRO',
      coverImageUrl: `/blog/${SLUG}/cover-ar.jpg`,
    },
    {
      locale: 'fr',
      title: "Paroles de la Conférence de Bruxelles sur le Soudan : « agir sur les preuves » et juger tous les responsables",
      excerpt: FR_EXCERPT,
      body: FR_BODY,
      location: 'Bruxelles',
      authorName: 'Communication ICHRO',
      coverImageUrl: `/blog/${SLUG}/cover-fr.jpg`,
    },
  ],
};

// Cover: client-style photo card (docs/runbooks/press/photo-card.md) from the client's photograph
// of the closing panel at the conference, in its own colours. Not committed (press/).
export const PHOTO_CARD_BAND = { photo: 'press/DEC/voices-band.jpg', tone: 'natural' };

export const PHOTO_CARDS = {
  en: {
    file: 'cover.jpg',
    label: 'NEWS',
    org: 'Voices from the Brussels Conference on Sudan',
    headline: '“Act on the evidence” of chemical weapons use, and hold every perpetrator to account',
    dateline: 'BRUSSELS',
    date: 'Date: 5 December 2026',
    lead: 'Former MEP Paulo Casaca urges Europe to act on the evidence of chemical weapons use and extend the arms embargo to all of Sudan. A Sudanese participant calls for every perpetrator to be held to account. Watch both interviews, with English and Arabic subtitles.',
  },
  ar: {
    file: 'cover-ar.jpg',
    rtl: true,
    label: 'أخبار',
    org: 'أصوات من مؤتمر بروكسل حول السودان',
    headline: '«تحرّكوا بناءً على الأدلة» على استخدام الأسلحة الكيميائية، وحاسبوا كل مرتكبي الجرائم',
    dateline: 'بروكسل',
    date: 'التاريخ: 5 ديسمبر 2026',
    lead: 'النائب الأوروبي السابق باولو كاساكا يدعو أوروبا إلى التحرك بناءً على أدلة استخدام الأسلحة الكيميائية وتوسيع حظر السلاح ليشمل السودان كله، ومشارك سوداني يطالب بمحاسبة كل مرتكبي الجرائم. شاهدوا المقابلتين مع ترجمة بالعربية والإنجليزية.',
  },
  fr: {
    file: 'cover-fr.jpg',
    label: 'ACTUALITÉS',
    org: 'Paroles de la Conférence de Bruxelles sur le Soudan',
    headline: '« Agir sur les preuves » d’armes chimiques et juger tous les responsables',
    dateline: 'BRUXELLES',
    date: 'Date : 5 décembre 2026',
    lead: "L'ancien député européen Paulo Casaca appelle l'Europe à agir sur les preuves d'armes chimiques et à étendre l'embargo sur les armes à tout le Soudan. Un participant soudanais demande que tous les auteurs de crimes rendent des comptes. Entretiens sous-titrés en anglais et en arabe.",
  },
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  publishStatement(STATEMENT, envOpts()).catch((e) => {
    console.error(e.message ?? e);
    process.exit(1);
  });
}
