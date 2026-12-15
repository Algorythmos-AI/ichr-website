// Statement, Geneva, 14 December 2026 — "Condemning Mass Expulsion Orders and the Targeting of the
// Mahamid Arab Tribe in Niger".
// Source: press/DEC/6 (the client's text, note.rtf; the client's A4 edition with the addressee
// list, the media annex and the photo captions; five photographs and a 26-second video; received
// 15 December 2026). AR and FR are translations.
//
// One file, three locales. The mechanism lives in prisma/lib/press-statement.mjs.
//
// Usage:
//   DRY_RUN=1   node --env-file=.env.local prisma/seed-statement-niger-mahamid-expulsions.mjs
//               node --env-file=.env.local prisma/seed-statement-niger-mahamid-expulsions.mjs   # DRAFT
//   PUBLISH=1   node --env-file=.env.local prisma/seed-statement-niger-mahamid-expulsions.mjs   # live
//   UNPUBLISH=1 node --env-file=.env.local prisma/seed-statement-niger-mahamid-expulsions.mjs
//
// Covers: FORCE=1 node scripts/gen-photo-card.mjs prisma/seed-statement-niger-mahamid-expulsions.mjs
// Variants: node scripts/gen-image-variants.mjs condemnation-mass-expulsion-mahamid-arab-tribe-niger-december-2026
//
// EDITORIAL NOTES (15 December 2026, decisions by the owner):
//  - VERBATIM in substance. Light copy-edit only: the "NGOs" header and the "Statement." line
//    dropped, closing full stops on the title and date dropped, zero-width spaces removed, the
//    comma splice in the last paragraph made a semicolon, house sign-off.
//  - CONTENT follows the client's A4 edition: the addressee list ("To:"), the statement, and the
//    annex of ten published media sources with its links, at the owner's choice. The annex's
//    closing note (social media material not independently verified; no footage of the shooting
//    or of the deaths in N'Guigmi found) is kept.
//  - THE RADIO MESSAGE (No. 812/MISP/ATSG/SG/DRH/DAA, dated 16/04/2026) is captioned as in the
//    client's edition, at the owner's choice, although its authenticity is not established.
//    HumAngle reports a document directing officials to confiscate Mahamid identity documents.
//  - OUTSIDE REPORTING (15 December): Al Jazeera (11 November) reports the African Commission's
//    joint urgent appeal to Niger's president; Benin Web TV reports the Commission calling on
//    26 November for collective expulsions to Chad to be suspended. AFP reports a 31 December
//    deadline to leave. The Union of Arab Tribes of Eastern Niger statement of 12 December
//    (seven killed in N'Guigmi) was not found online; the text attributes it.
//  - Date 14 December 2026, as written; dateline Geneva at the owner's choice. Hashtags: house set.
//  - Images: photo cards from a frame (00:12.5) of the client's video of an excavator demolishing a
//    house, natural colour. Gallery: the radio message only. Not used, at the owner's choice: the
//    three watermarked news images (Toto Africa, The Gazette, Mahattat Mutaharrika) and the
//    photograph of an injured child.
import { pathToFileURL } from 'node:url';
import { publishStatement, envOpts } from './lib/press-statement.mjs';

export const SLUG = 'condemnation-mass-expulsion-mahamid-arab-tribe-niger-december-2026';
// Generated once, 15 December 2026. Never regenerate.
export const TRANSLATION_KEY = '2110a10f-1aef-4e6a-9353-738cb4afb3ad';

const img = (f) => `/blog/${SLUG}/${f}`;

const X = (handle, id) => `https://x.com/${handle}/status/${id}`;
const LINKS = {
  waslnew: X('waslnew', '2131357336488825216'),
  ighazer: X('ighazer', '2131053112127316059'),
  nizar: X('NizarE29697', '2131711276212461599'),
  dvs: X('DVSorg', '2131781229879984282'),
  chad: X('Chadhorizorl', '2130717807692136537'),
  rafiq: X('Rafiqinfos', '2131098953198211378'),
  f24obs:
    'https://www.france24.com/fr/afrique/20261212-expulsion-des-mahamid-du-niger-ces-populations-sont-convaincues-qu-elles-sont-nig%C3%A9riennes',
  f24chad:
    'https://www.france24.com/fr/vid%C3%A9o/20261209-niger-des-ressortissants-arabes-expuls%C3%A9s-vers-le-tchad',
  f24camp:
    'https://www.france24.com/fr/vid%C3%A9o/20261209-niger-la-communaut%C3%A9-arabe-mahamid-somm%C3%A9e-de-quitter-le-pays',
  punch: 'https://punchng.com/yobe-confirms-influx-of-4784-muhamid-arab-refugees-from-niger/',
  gazette: 'https://thegazette.ng/mahamid-arabs-expelled-niger-flood-yobe/',
};

const EN_BODY = `**To:**

- The Office of the United Nations High Commissioner for Human Rights (OHCHR)
- The UN Special Rapporteur on minority issues
- The African Commission on Human and Peoples' Rights
- The Government of the Republic of Niger
- Humanitarian organizations
- Diplomatic missions
- International organizations
- Members of the international press and media

The International Coalition of Human Rights Organizations condemns in the strongest possible terms the decisions by the authorities of the Republic of Niger to expel members of the Mahamid Arab tribe, as well as the resulting forced displacement of families and the grave threats to their lives and stability.

The Coalition rejects the use of ethnic affiliation as a basis for collective suspicion or the deprivation of rights, and affirms that security considerations and residency regulations do not grant authorities the right to target an entire tribe or hold its members collectively responsible for acts attributed to specific individuals.

In a statement issued on 12 December 2026, the Union of Arab Tribes of Eastern Niger reported the deaths of seven individuals within three days, including children and a woman, in addition to other casualties caused by gunfire in the N'Guigmi area. The statement also documented the demolition of homes, the burning of villages, the looting of property and funds, and the forced displacement of families. The gravity of these allegations demands urgent protection for those affected and an independent, impartial investigation to establish the circumstances surrounding the deaths and violations, determine responsibility, and ensure accountability for the perpetrators.

The Coalition underscores that mass expulsion on the basis of ethnic origin is expressly prohibited under Article 12(5) of the African Charter on Human and Peoples' Rights, even with respect to individuals classified by authorities as non-nationals. Furthermore, Articles 2, 3, 4 and 5 of the Charter guarantee non-discrimination, equality before the law, and the protection of human life and dignity. Security or immigration measures must never be weaponized as collective punishment, nor may they circumvent due process guarantees and the right of affected individuals to access judicial remedies.

The Coalition rejects the blanket questioning of the nationality of Mahamid tribe members or the confiscation of their identity documents based on their ethnic origin or tribal affiliation. Any dispute regarding citizenship or the validity of documentation must be subject to individualized examination, fair legal proceedings, and an effective right of appeal, while strictly preventing the arbitrary deprivation of nationality and the risk of statelessness. The Coalition stresses the imperative of heeding the call of the African Commission on Human and Peoples' Rights to halt collective or discriminatory deportations and safeguard the rights of those affected.

The Coalition calls upon the Government of Niger to immediately revoke all expulsion orders of a collective or discriminatory nature, halt forced displacements and the destruction of homes and property, and ensure that affected families have non-discriminatory access to water, food, healthcare and education. It further demands the restitution of arbitrarily confiscated or seized documents and property, the creation of conditions for the safe and voluntary return of displaced persons, full reparations for victims, and the protection of witnesses and human rights defenders from intimidation and reprisals.

The Coalition calls for strengthening minority rights through enforceable legislative and institutional safeguards, including measures to combat discrimination and incitement to hatred, protect cultural and linguistic identity, and ensure effective participation in decisions affecting their lives. Articles 26 and 27 of the International Covenant on Civil and Political Rights (ICCPR) affirm equality, protection against discrimination, and the rights of persons belonging to minorities — rights that cannot be denied on the basis of ethnic origin or restricted solely to citizens.

The Coalition urges the Office of the United Nations High Commissioner for Human Rights (OHCHR), the UN Special Rapporteur on minority issues, and the African Commission on Human and Peoples' Rights to intervene urgently with the Nigerien authorities and request independent access to the affected areas to conduct fact-finding and assess protection needs. It also calls upon humanitarian organizations to deliver urgent assistance, prioritizing children, women and older persons.

The Coalition holds the Nigerien authorities fully responsible for protecting all persons within their jurisdiction, preventing violations, investigating alleged abuses, and bringing perpetrators to justice. The protection of minorities is a binding legal obligation, and equality is the foundation of stability; Arab identity or affiliation with the Mahamid tribe must never be grounds for expulsion, disenfranchisement or violence.

---

**INTERNATIONAL COALITION OF HUMAN RIGHTS ORGANIZATIONS**

Advancing Human Rights • Peace • Justice

Geneva, 14 December 2026

---

## Annex: published media documenting the expulsions

Published videos and photos, mostly from the Diffa and Zinder regions, show homes demolished by bulldozers, villages set on fire, families left in the open, and people crossing into Yobe State, Nigeria.

1. **@waslnew (X), 11 December 2026.** Two videos of a bulldozer demolishing mud houses, and homes on fire. [View post](${LINKS.waslnew})
2. **@ighazer (X), 10 December 2026.** Four videos of demolitions and fires in Mainé-Soroa, cited by France 24. [View post](${LINKS.ighazer})
3. **@NizarE29697 (X), 12 December 2026.** Video of an excavator demolishing Mahamid homes in Diffa. [View post](${LINKS.nizar})
4. **@DVSorg (X), 12 December 2026.** Video of a village of straw huts on fire. [View post](${LINKS.dvs})
5. **@Chadhorizorl (X), 9 December 2026.** Video of household belongings thrown outside in Diffa. [View post](${LINKS.chad})
6. **@Rafiqinfos (X).** Interview with Mahamid spokesman Al-Gouni Mohamed Zein (testimony, not footage of the events). [View post](${LINKS.rafiq})
7. **France 24, "Les Observateurs", 12 December 2026.** Report with images of soldiers and material verified by France 24. [Read the report](${LINKS.f24obs})
8. **France 24 (video), 9 December 2026.** A video on those expelled to Chad, and a video on a camp in the desert. [Those expelled to Chad](${LINKS.f24chad}) · [A camp in the desert](${LINKS.f24camp})
9. **Punch (Nigeria).** Photo and report on 4,784 Mahamid refugees in Yobe State. [Read the report](${LINKS.punch})
10. **The Gazette (Nigeria).** Photos of a convoy of vehicles with Nigerien plates. [Read the report](${LINKS.gazette})

*Note: the social media material listed above has not been independently verified; no footage of the shooting or of the deaths in N'Guigmi was found among published sources.*`;

const EN_EXCERPT =
  "The Coalition condemns the Nigerien authorities' decisions to expel members of the Mahamid Arab tribe, rejects ethnicity as grounds for collective punishment, and calls for the expulsion orders to be revoked and for an independent, impartial investigation into the reported killings.";

const AR_BODY = `**إلى:**

- مفوضية الأمم المتحدة السامية لحقوق الإنسان
- المقرر الخاص للأمم المتحدة المعني بقضايا الأقليات
- اللجنة الأفريقية لحقوق الإنسان والشعوب
- حكومة جمهورية النيجر
- المنظمات الإنسانية
- البعثات الدبلوماسية
- المنظمات الدولية
- أعضاء الصحافة ووسائل الإعلام الدولية

يدين التحالف الدولي لمنظمات حقوق الإنسان بأشد العبارات قرارات سلطات جمهورية النيجر القاضية بطرد أبناء قبيلة المحاميد العربية، وما ترتب عليها من تهجير قسري للأسر وتهديدات جسيمة لحياتهم واستقرارهم.

ويرفض التحالف اتخاذ الانتماء العرقي أساساً للاشتباه الجماعي أو الحرمان من الحقوق، ويؤكد أن الاعتبارات الأمنية وأنظمة الإقامة لا تمنح السلطات الحق في استهداف قبيلة بأكملها أو تحميل أبنائها المسؤولية الجماعية عن أفعال تُنسب إلى أفراد بعينهم.

وفي بيان صدر في 12 ديسمبر 2026، أفاد اتحاد القبائل العربية في شرق النيجر بمقتل سبعة أشخاص خلال ثلاثة أيام، بينهم أطفال وامرأة، إضافة إلى إصابات أخرى بإطلاق النار في منطقة إنغيغمي. كما وثّق البيان هدم المنازل وإحراق القرى ونهب الممتلكات والأموال والتهجير القسري للأسر. وتستدعي خطورة هذه الادعاءات توفير حماية عاجلة للمتضررين وإجراء تحقيق مستقل ونزيه للوقوف على ملابسات الوفيات والانتهاكات، وتحديد المسؤوليات، وضمان محاسبة الجناة.

ويشدد التحالف على أن الطرد الجماعي على أساس الأصل العرقي محظور صراحةً بموجب المادة 12(5) من الميثاق الأفريقي لحقوق الإنسان والشعوب، حتى بالنسبة للأشخاص الذين تصنّفهم السلطات على أنهم من غير المواطنين. كما تكفل المواد 2 و3 و4 و5 من الميثاق عدم التمييز، والمساواة أمام القانون، وحماية حياة الإنسان وكرامته. ولا يجوز أبداً تحويل التدابير الأمنية أو تدابير الهجرة إلى أداة للعقاب الجماعي، ولا الالتفاف بها على ضمانات المحاكمة العادلة وحق المتضررين في اللجوء إلى سبل الانتصاف القضائية.

ويرفض التحالف التشكيك الشامل في جنسية أبناء قبيلة المحاميد أو مصادرة وثائق هويتهم بسبب أصلهم العرقي أو انتمائهم القبلي. ويجب أن يخضع أي نزاع بشأن الجنسية أو صحة الوثائق لفحص فردي وإجراءات قانونية عادلة وحق فعلي في الطعن، مع المنع الصارم للحرمان التعسفي من الجنسية ولخطر انعدام الجنسية. ويؤكد التحالف ضرورة الاستجابة لدعوة اللجنة الأفريقية لحقوق الإنسان والشعوب إلى وقف عمليات الترحيل الجماعية أو التمييزية وصون حقوق المتضررين.

ويدعو التحالف حكومة النيجر إلى الإلغاء الفوري لجميع أوامر الطرد ذات الطابع الجماعي أو التمييزي، ووقف التهجير القسري وهدم المنازل وتدمير الممتلكات، وضمان حصول الأسر المتضررة دون تمييز على المياه والغذاء والرعاية الصحية والتعليم. كما يطالب بإعادة الوثائق والممتلكات التي صودرت أو حُجزت تعسفاً، وتهيئة الظروف للعودة الآمنة والطوعية للنازحين، وجبر الضرر الكامل للضحايا، وحماية الشهود والمدافعين عن حقوق الإنسان من الترهيب والانتقام.

ويدعو التحالف إلى تعزيز حقوق الأقليات من خلال ضمانات تشريعية ومؤسسية قابلة للتنفيذ، تشمل تدابير لمكافحة التمييز والتحريض على الكراهية، وحماية الهوية الثقافية واللغوية، وضمان المشاركة الفعلية في القرارات التي تمس حياتهم. وتؤكد المادتان 26 و27 من العهد الدولي الخاص بالحقوق المدنية والسياسية المساواةَ والحمايةَ من التمييز وحقوقَ الأشخاص المنتمين إلى أقليات، وهي حقوق لا يجوز إنكارها على أساس الأصل العرقي ولا قصرها على المواطنين وحدهم.

ويحث التحالف مفوضية الأمم المتحدة السامية لحقوق الإنسان، والمقرر الخاص للأمم المتحدة المعني بقضايا الأقليات، واللجنة الأفريقية لحقوق الإنسان والشعوب على التدخل العاجل لدى سلطات النيجر وطلب وصول مستقل إلى المناطق المتضررة لتقصي الحقائق وتقييم احتياجات الحماية. كما يدعو المنظمات الإنسانية إلى تقديم مساعدات عاجلة، مع إعطاء الأولوية للأطفال والنساء وكبار السن.

ويحمّل التحالف سلطات النيجر المسؤولية الكاملة عن حماية جميع الأشخاص الخاضعين لولايتها، ومنع الانتهاكات، والتحقيق في الانتهاكات المزعومة، وتقديم الجناة إلى العدالة. إن حماية الأقليات التزام قانوني ملزم، والمساواة أساس الاستقرار؛ ولا يجوز أبداً أن تكون الهوية العربية أو الانتماء إلى قبيلة المحاميد سبباً للطرد أو الحرمان من الحقوق أو العنف.

---

**التحالف الدولي لمنظمات حقوق الإنسان**

النهوض بحقوق الإنسان • السلام • العدالة

جنيف، 14 ديسمبر 2026

---

## ملحق: وسائل الإعلام المنشورة التي توثّق عمليات الطرد

تُظهر مقاطع فيديو وصور منشورة، معظمها من منطقتي ديفا وزيندر، منازل تهدمها الجرافات، وقرى تُضرم فيها النيران، وأسراً متروكة في العراء، وأشخاصاً يعبرون إلى ولاية يوبي في نيجيريا.

1. **@waslnew (إكس)، 11 ديسمبر 2026.** مقطعا فيديو لجرافة تهدم بيوتاً طينية، ولمنازل تحترق. [عرض المنشور](${LINKS.waslnew})
2. **@ighazer (إكس)، 10 ديسمبر 2026.** أربعة مقاطع فيديو لعمليات هدم وحرائق في ماين سوروا، استشهدت بها فرانس 24. [عرض المنشور](${LINKS.ighazer})
3. **@NizarE29697 (إكس)، 12 ديسمبر 2026.** مقطع فيديو لحفّارة تهدم منازل المحاميد في ديفا. [عرض المنشور](${LINKS.nizar})
4. **@DVSorg (إكس)، 12 ديسمبر 2026.** مقطع فيديو لقرية من أكواخ القش تحترق. [عرض المنشور](${LINKS.dvs})
5. **@Chadhorizorl (إكس)، 9 ديسمبر 2026.** مقطع فيديو لأمتعة منزلية أُلقيت في الخارج في ديفا. [عرض المنشور](${LINKS.chad})
6. **@Rafiqinfos (إكس).** مقابلة مع المتحدث باسم المحاميد القوني محمد زين (شهادة، وليست لقطات للأحداث). [عرض المنشور](${LINKS.rafiq})
7. **فرانس 24، «المراقبون»، 12 ديسمبر 2026.** تقرير بصور لجنود ومواد تحققت منها فرانس 24. [قراءة التقرير](${LINKS.f24obs})
8. **فرانس 24 (فيديو)، 9 ديسمبر 2026.** مقطع عن المطرودين إلى تشاد، ومقطع عن مخيم في الصحراء. [المطرودون إلى تشاد](${LINKS.f24chad}) · [مخيم في الصحراء](${LINKS.f24camp})
9. **بانش (نيجيريا).** صورة وتقرير عن 4784 لاجئاً من المحاميد في ولاية يوبي. [قراءة التقرير](${LINKS.punch})
10. **ذا غازيت (نيجيريا).** صور لقافلة مركبات تحمل لوحات نيجرية. [قراءة التقرير](${LINKS.gazette})

*ملاحظة: لم يُتحقق بشكل مستقل من مواد وسائل التواصل الاجتماعي المذكورة أعلاه؛ ولم يُعثر بين المصادر المنشورة على أي لقطات لإطلاق النار أو للوفيات في إنغيغمي.*`;

const AR_EXCERPT =
  'يدين التحالف قرارات سلطات النيجر بطرد أبناء قبيلة المحاميد العربية، ويرفض اتخاذ الانتماء العرقي ذريعة للعقاب الجماعي، ويدعو إلى إلغاء أوامر الطرد وإجراء تحقيق مستقل ونزيه في حالات القتل المبلّغ عنها.';

const FR_BODY = `**Destinataires :**

- Le Haut-Commissariat des Nations Unies aux droits de l'homme (HCDH)
- Le Rapporteur spécial des Nations Unies sur les questions relatives aux minorités
- La Commission africaine des droits de l'homme et des peuples
- Le Gouvernement de la République du Niger
- Les organisations humanitaires
- Les missions diplomatiques
- Les organisations internationales
- Les membres de la presse et des médias internationaux

La Coalition internationale des organisations de défense des droits de l'homme condamne dans les termes les plus fermes les décisions des autorités de la République du Niger d'expulser des membres de la tribu arabe Mahamid, ainsi que le déplacement forcé de familles qui en résulte et les graves menaces qui pèsent sur leur vie et leur stabilité.

La Coalition rejette l'utilisation de l'appartenance ethnique comme fondement d'une suspicion collective ou d'une privation de droits, et affirme que les considérations de sécurité et la réglementation du séjour ne donnent pas aux autorités le droit de cibler une tribu entière ni de tenir ses membres collectivement responsables d'actes attribués à des individus déterminés.

Dans une déclaration publiée le 12 décembre 2026, l'Union des tribus arabes de l'Est du Niger a fait état de la mort de sept personnes en trois jours, dont des enfants et une femme, ainsi que d'autres victimes de tirs dans la zone de N'Guigmi. La déclaration documente également la démolition de maisons, l'incendie de villages, le pillage de biens et d'argent et le déplacement forcé de familles. La gravité de ces allégations exige une protection urgente des personnes touchées et une enquête indépendante et impartiale afin d'établir les circonstances des décès et des violations, de déterminer les responsabilités et de garantir que les auteurs rendent des comptes.

La Coalition souligne que l'expulsion massive fondée sur l'origine ethnique est expressément interdite par l'article 12(5) de la Charte africaine des droits de l'homme et des peuples, y compris à l'égard de personnes que les autorités considèrent comme non nationales. En outre, les articles 2, 3, 4 et 5 de la Charte garantissent la non-discrimination, l'égalité devant la loi et la protection de la vie et de la dignité humaines. Les mesures de sécurité ou d'immigration ne doivent jamais servir d'arme de punition collective, ni permettre de contourner les garanties d'une procédure régulière et le droit des personnes concernées à un recours judiciaire.

La Coalition rejette la remise en cause généralisée de la nationalité des membres de la tribu Mahamid et la confiscation de leurs pièces d'identité en raison de leur origine ethnique ou de leur appartenance tribale. Tout différend relatif à la nationalité ou à la validité des documents doit faire l'objet d'un examen individuel, d'une procédure équitable et d'un droit de recours effectif, en prévenant strictement la privation arbitraire de nationalité et le risque d'apatridie. La Coalition insiste sur l'impératif de répondre à l'appel de la Commission africaine des droits de l'homme et des peuples à mettre fin aux expulsions collectives ou discriminatoires et à préserver les droits des personnes touchées.

La Coalition appelle le Gouvernement du Niger à révoquer immédiatement tous les ordres d'expulsion de nature collective ou discriminatoire, à mettre fin aux déplacements forcés et à la destruction de maisons et de biens, et à garantir aux familles touchées un accès non discriminatoire à l'eau, à la nourriture, aux soins de santé et à l'éducation. Elle exige en outre la restitution des documents et des biens confisqués ou saisis arbitrairement, la création des conditions d'un retour sûr et volontaire des personnes déplacées, la réparation intégrale des victimes et la protection des témoins et des défenseurs des droits de l'homme contre l'intimidation et les représailles.

La Coalition appelle à renforcer les droits des minorités par des garanties législatives et institutionnelles contraignantes, notamment des mesures de lutte contre la discrimination et l'incitation à la haine, de protection de l'identité culturelle et linguistique et de participation effective aux décisions qui touchent leur vie. Les articles 26 et 27 du Pacte international relatif aux droits civils et politiques (PIDCP) consacrent l'égalité, la protection contre la discrimination et les droits des personnes appartenant à des minorités — des droits qui ne peuvent être refusés en raison de l'origine ethnique ni réservés aux seuls citoyens.

La Coalition exhorte le Haut-Commissariat des Nations Unies aux droits de l'homme (HCDH), le Rapporteur spécial des Nations Unies sur les questions relatives aux minorités et la Commission africaine des droits de l'homme et des peuples à intervenir d'urgence auprès des autorités nigériennes et à demander un accès indépendant aux zones touchées afin d'établir les faits et d'évaluer les besoins de protection. Elle appelle également les organisations humanitaires à fournir une aide d'urgence, en donnant la priorité aux enfants, aux femmes et aux personnes âgées.

La Coalition tient les autorités nigériennes pleinement responsables de la protection de toutes les personnes relevant de leur juridiction, de la prévention des violations, des enquêtes sur les exactions alléguées et de la traduction de leurs auteurs en justice. La protection des minorités est une obligation juridique contraignante, et l'égalité est le fondement de la stabilité ; l'identité arabe ou l'appartenance à la tribu Mahamid ne doivent jamais justifier l'expulsion, la privation de droits ou la violence.

---

**COALITION INTERNATIONALE DES ORGANISATIONS DE DÉFENSE DES DROITS DE L'HOMME**

Promouvoir les droits de l'homme • La paix • La justice

Genève, 14 décembre 2026

---

## Annexe : médias publiés documentant les expulsions

Des vidéos et des photos publiées, provenant pour la plupart des régions de Diffa et de Zinder, montrent des maisons démolies au bulldozer, des villages incendiés, des familles laissées à la rue et des personnes passant dans l'État de Yobe, au Nigeria.

1. **@waslnew (X), 11 décembre 2026.** Deux vidéos d'un bulldozer démolissant des maisons en terre, et de maisons en feu. [Voir la publication](${LINKS.waslnew})
2. **@ighazer (X), 10 décembre 2026.** Quatre vidéos de démolitions et d'incendies à Mainé-Soroa, citées par France 24. [Voir la publication](${LINKS.ighazer})
3. **@NizarE29697 (X), 12 décembre 2026.** Vidéo d'une pelleteuse démolissant des maisons de Mahamid à Diffa. [Voir la publication](${LINKS.nizar})
4. **@DVSorg (X), 12 décembre 2026.** Vidéo d'un village de cases en paille en feu. [Voir la publication](${LINKS.dvs})
5. **@Chadhorizorl (X), 9 décembre 2026.** Vidéo d'effets ménagers jetés dehors à Diffa. [Voir la publication](${LINKS.chad})
6. **@Rafiqinfos (X).** Entretien avec le porte-parole des Mahamid, Al-Gouni Mohamed Zein (témoignage, pas des images des événements). [Voir la publication](${LINKS.rafiq})
7. **France 24, « Les Observateurs », 12 décembre 2026.** Reportage avec des images de soldats et des documents vérifiés par France 24. [Lire le reportage](${LINKS.f24obs})
8. **France 24 (vidéo), 9 décembre 2026.** Une vidéo sur les personnes expulsées vers le Tchad et une vidéo sur un camp dans le désert. [Les expulsés vers le Tchad](${LINKS.f24chad}) · [Un camp dans le désert](${LINKS.f24camp})
9. **Punch (Nigeria).** Photo et article sur 4 784 réfugiés mahamid dans l'État de Yobe. [Lire l'article](${LINKS.punch})
10. **The Gazette (Nigeria).** Photos d'un convoi de véhicules immatriculés au Niger. [Lire l'article](${LINKS.gazette})

*Note : les contenus des réseaux sociaux énumérés ci-dessus n'ont pas été vérifiés de manière indépendante ; aucune image des tirs ni des décès à N'Guigmi n'a été trouvée parmi les sources publiées.*`;

const FR_EXCERPT =
  "La Coalition condamne les décisions des autorités nigériennes d'expulser des membres de la tribu arabe Mahamid, rejette l'appartenance ethnique comme motif de punition collective et demande la révocation des ordres d'expulsion et une enquête indépendante et impartiale sur les morts signalées.";

const RADIO = 'radio-message.jpg';

export const STATEMENT = {
  slug: SLUG,
  translationKey: TRANSLATION_KEY,
  category: 'Statement',
  date: '2026-12-14',
  hashtags: ['#international_coalition_for_h_rights', '#Niger', '#Mahamid', '#MinorityRights'],
  locales: [
    {
      locale: 'en',
      title: 'Statement Condemning Mass Expulsion Orders and the Targeting of the Mahamid Arab Tribe in Niger',
      excerpt: EN_EXCERPT,
      body: EN_BODY,
      location: 'Geneva',
      authorName: 'ICHRO Communications',
      coverImageUrl: img('cover.jpg'),
      gallery: [
        {
          url: img(RADIO),
          caption:
            "Radio message from Niger's Ministry of the Interior, No. 812/MISP/ATSG/SG/DRH/DAA dated 16/04/2026, to the Governors of Zinder and Diffa, ordering the identification and repatriation of the Mahamid Arabs and the withdrawal of their civil status documents.",
          order: 0,
        },
      ],
    },
    {
      locale: 'ar',
      title: 'بيان إدانة لأوامر الطرد الجماعي واستهداف قبيلة المحاميد العربية في النيجر',
      excerpt: AR_EXCERPT,
      body: AR_BODY,
      location: 'جنيف',
      authorName: 'إعلام ICHRO',
      coverImageUrl: img('cover-ar.jpg'),
      gallery: [
        {
          url: img(RADIO),
          caption:
            'برقية لاسلكية من وزارة الداخلية في النيجر، رقم 812/MISP/ATSG/SG/DRH/DAA بتاريخ 16/04/2026، موجّهة إلى حاكمي زيندر وديفا، تأمر بحصر عرب المحاميد وترحيلهم وسحب وثائق أحوالهم المدنية.',
          order: 0,
        },
      ],
    },
    {
      locale: 'fr',
      title: "Déclaration condamnant les ordres d'expulsion massive et le ciblage de la tribu arabe Mahamid au Niger",
      excerpt: FR_EXCERPT,
      body: FR_BODY,
      location: 'Genève',
      authorName: 'Communication ICHRO',
      coverImageUrl: img('cover-fr.jpg'),
      gallery: [
        {
          url: img(RADIO),
          caption:
            "Message radio du ministère de l'Intérieur du Niger, n° 812/MISP/ATSG/SG/DRH/DAA du 16/04/2026, adressé aux gouverneurs de Zinder et de Diffa, ordonnant l'identification et le rapatriement des Arabes Mahamid et le retrait de leurs pièces d'état civil.",
          order: 0,
        },
      ],
    },
  ],
};

// Cover: a frame of the client's video of an excavator demolishing a house, natural colour.
// Not committed (press/).
export const PHOTO_CARD_BAND = { photo: 'press/DEC/6/mahamid-band.jpg', tone: 'natural' };

export const PHOTO_CARDS = {
  en: {
    file: 'cover.jpg',
    label: 'STATEMENT',
    org: 'The International Coalition of Human Rights Organizations',
    headline: 'condemns mass expulsion orders targeting the Mahamid Arab tribe in Niger',
    dateline: 'GENEVA',
    date: 'Date: 14 December 2026',
    lead: 'Ethnic origin can never justify collective expulsion. The Coalition calls on Niger to revoke the orders, halt forced displacement and demolitions, and allow an independent investigation into the reported killings.',
  },
  ar: {
    file: 'cover-ar.jpg',
    rtl: true,
    label: 'بيان',
    org: 'التحالف الدولي لمنظمات حقوق الإنسان',
    headline: 'يدين أوامر الطرد الجماعي واستهداف قبيلة المحاميد العربية في النيجر',
    dateline: 'جنيف',
    date: 'التاريخ: 14 ديسمبر 2026',
    lead: 'لا يمكن للأصل العرقي أن يبرر الطرد الجماعي أبداً. ويدعو التحالف النيجر إلى إلغاء الأوامر، ووقف التهجير القسري وهدم المنازل، والسماح بتحقيق مستقل في حالات القتل المبلّغ عنها.',
  },
  fr: {
    file: 'cover-fr.jpg',
    label: 'DÉCLARATION',
    org: "La Coalition internationale des organisations de défense des droits de l'homme",
    headline: "condamne les ordres d'expulsion massive visant la tribu arabe Mahamid au Niger",
    dateline: 'GENÈVE',
    date: 'Date : 14 décembre 2026',
    lead: "L'origine ethnique ne justifie jamais une expulsion collective. La Coalition appelle le Niger à révoquer ces ordres, à cesser déplacements forcés et démolitions, et à permettre une enquête indépendante.",
  },
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  publishStatement(STATEMENT, envOpts()).catch((e) => {
    console.error(e.message ?? e);
    process.exit(1);
  });
}
