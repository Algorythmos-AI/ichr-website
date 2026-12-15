// The video registry for /media.
//
// WHY A FILE AND NOT THE DATABASE: per docs/engineering/handbook.md, `prisma migrate deploy` is a silent
// no-op in this repo, TCP 5432 to Neon is blocked locally, and every schema change is a
// hand-written idempotent HTTPS script. None of that risk buys anything for a handful of
// rows that change monthly. Revisit at ~20 videos, or the first time a non-developer
// needs to publish one without a deploy.
//
// TO ADD A VIDEO: `node scripts/add-video.mjs <youtube-url>` — it extracts the ID, reads
// the real duration and upload date off the watch page, downloads the poster, generates
// the responsive variants and prints an entry to paste below. Then translate the three
// strings per locale. src/lib/videos.test.ts fails the build if anything is missing.
//
// One slug serves all three locales (/media/x, /ar/media/x, /fr/media/x), matching how
// Post already works — so the hreflang alternates are a 1:1 map with no lookup.

import type { Locale } from '@/i18n';

/** Playlists double as the filter facet on /media. Labels live in the i18n dicts under
 *  `media.playlists`; videos.test.ts asserts every id has a label in all three. */
export const PLAYLISTS = [
  'brussels-conference-2026',
  'statements-2026',
  'geneva-panel-2026',
  'advocacy-2025',
] as const;
export type PlaylistId = (typeof PLAYLISTS)[number];

export interface VideoCopy {
  /** A clean site headline — NOT the YouTube title, which is truncated and
   *  speaker-first. The speaker belongs in `speaker`. */
  title: string;
  /** Byline: "Name · Affiliation", or a description of the segment. */
  speaker: string;
  /** Dateline place, IN THIS LANGUAGE — "Geneva" / "جنيف" / "Genève". It lives here
   *  rather than on Video because a shared string rendered Latin "GENEVA" into the
   *  Arabic dateline, where every existing article says جنيف. */
  location?: string;
  /** 1–3 sentences. Also the meta description and the JSON-LD `description`. */
  summary: string;
  /** Optional full text of the statement the video accompanies, rendered on the detail page
   *  in place of the summary. A string is a paragraph; `{ lead, items }` is an introductory
   *  sentence followed by a bulleted list. Set it in all three locales or none, with the same
   *  block structure — videos.test.ts enforces both. */
  statement?: StatementBlock[];
  /** Sign-off under the statement, e.g. the organisation's name. Requires `statement`. */
  signOff?: string;
}

export type StatementBlock = string | { lead: string; items: string[] };

export interface Video {
  /** Shared across all three locales. Lowercase kebab-case. */
  slug: string;
  /** The 11-character YouTube ID. Extracted by the script, never retyped. */
  youtubeId: string;
  /** When it was published to YouTube (UTC). Schema.org `uploadDate`. */
  uploadDate: string;
  /** When the footage was recorded — what the reader actually cares about, and what
   *  the Dateline shows. Distinct from uploadDate: the Geneva panel was held on
   *  25 August and uploaded on the 29th. */
  eventDate: string;
  /** THE only duration field. Every format is derived in src/lib/duration.ts. */
  durationSeconds: number;
  playlist: PlaylistId;
  /** Site-absolute path under /media/<slug>/. Must have responsive variants. */
  poster: string;
  /** Slug of the related newsroom article, if any. Shared across locales. */
  relatedPostSlug?: string;
  /** Omit for a live video. `false` keeps the entry — copy, poster and manifest all stay
   *  validated by videos.test.ts — but hides it from /media, the homepage and the sitemap,
   *  and 404s its detail page. Delete the line to re-list it; nothing else is needed. */
  published?: boolean;
  /** Portrait (9:16) source — a YouTube Short. The detail player renders 9:16 instead of
   *  16:9, and videos.test.ts requires the poster to be portrait too. Omit for landscape. */
  vertical?: boolean;
  i18n: Record<Locale, VideoCopy>;
}

// The Geneva panel — "Women's Condition and Violence in Wartime: Focus on the Sudan
// Crisis", Club Suisse de la Presse, 25 August 2026. Jointly organised by ICHR, EADM,
// TYFA and Post Versa. Arabic name and venue forms are taken verbatim from the existing
// Arabic articles (عبد الرحيم قرين, آندي فيرمو, رامون راهانغميتان, النادي السويسري
// للصحافة) so the site never spells the same person two ways.
//
// THE EIGHT ENTRIES BELOW ARE CURRENTLY UNLISTED (`published: false`), at the client's request on
// 31 August 2026, pending a new batch of videos. Nothing has been deleted: the copy, posters,
// responsive variants and manifest entries are all still here and still test-validated, so
// re-listing a video is exactly one deleted line.
const VIDEOS: Video[] = [
  // H.E. Ahmed Tidiane Souaré, former Prime Minister of the Republic of Guinea: a recorded address
  // to the same conference, uploaded 15 December 2026 in two versions, one with English and one
  // with Arabic subtitles (same footage, 963 s each). Copy is built from the client's caption and
  // the on-screen card. No dateline: the address was recorded away from the venue.
  {
    slug: 'brussels-conference-ahmed-tidiane-souare',
    youtubeId: 'W2mL_pg_uak',
    uploadDate: '2026-12-15',
    eventDate: '2026-12-04',
    durationSeconds: 963,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-ahmed-tidiane-souare/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title:
          'Ahmed Tidiane Souaré: Chemical Weapons in Sudan and Extending the Arms Embargo to Protect Civilians',
        speaker: 'H.E. Ahmed Tidiane Souaré · Former Prime Minister of the Republic of Guinea',
        summary:
          'Ahead of the expiry of the UN Security Council resolution, Ahmed Tidiane Souaré calls on States to enforce accountability for the use of chemical weapons in Sudan’s war and to extend the Darfur arms embargo to the whole of Sudan, explicitly covering dual-use chemical precursors, with monitoring, end-user verification and investigation of international supply networks. With English subtitles.',
      },
      ar: {
        title: 'أحمد تيجان سواري: الأسلحة الكيميائية في السودان وتوسيع حظر الأسلحة لحماية المدنيين',
        speaker: 'معالي السيد أحمد تيجان سواري · رئيس وزراء جمهورية غينيا الأسبق',
        summary:
          'قبل انتهاء أجل قرار مجلس الأمن الدولي، يدعو أحمد تيجان سواري الدول إلى المساءلة عن استخدام الأسلحة الكيميائية في حرب السودان، وإلى تمديد حظر الأسلحة المفروض على دارفور ليشمل كامل أراضي السودان، مع شمول السلائف الكيميائية ذات الاستخدام المزدوج صراحةً، والرقابة والتحقق من المستخدم النهائي، والتحقيق في شبكات الإمداد الدولية. مترجم إلى الإنجليزية.',
      },
      fr: {
        title:
          'Ahmed Tidiane Souaré : les armes chimiques au Soudan et l’extension de l’embargo sur les armes pour protéger les civils',
        speaker: 'S.E. Ahmed Tidiane Souaré · Ancien Premier ministre de la République de Guinée',
        summary:
          'À l’approche de l’expiration de la résolution du Conseil de sécurité de l’ONU, Ahmed Tidiane Souaré appelle les États à établir les responsabilités pour l’usage d’armes chimiques dans la guerre au Soudan et à étendre l’embargo sur les armes du Darfour à tout le Soudan, en couvrant explicitement les précurseurs chimiques à double usage, avec contrôle, vérification de l’utilisateur final et enquêtes sur les réseaux d’approvisionnement internationaux. Sous-titré en anglais.',
      },
    },
  },
  {
    slug: 'brussels-conference-ahmed-tidiane-souare-arabic',
    youtubeId: 'kuyVtl6sn6s',
    uploadDate: '2026-12-15',
    eventDate: '2026-12-04',
    durationSeconds: 963,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-ahmed-tidiane-souare-arabic/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title:
          'Ahmed Tidiane Souaré: Chemical Weapons in Sudan and Extending the Arms Embargo (Arabic subtitles)',
        speaker: 'H.E. Ahmed Tidiane Souaré · Former Prime Minister of the Republic of Guinea',
        summary:
          'The same address with Arabic subtitles: Ahmed Tidiane Souaré calls on States to enforce accountability for chemical weapons in Sudan’s war and to extend the Darfur arms embargo to the whole of Sudan, explicitly covering dual-use chemical precursors, with monitoring, end-user verification and investigation of international supply networks.',
      },
      ar: {
        title:
          'أحمد تيجان سواري: الأسلحة الكيميائية في السودان وتوسيع حظر الأسلحة لحماية المدنيين (مترجم إلى العربية)',
        speaker: 'معالي السيد أحمد تيجان سواري · رئيس وزراء جمهورية غينيا الأسبق',
        summary:
          'الكلمة نفسها مترجمةً إلى العربية: يدعو أحمد تيجان سواري الدول إلى المساءلة عن استخدام الأسلحة الكيميائية في حرب السودان، وإلى تمديد حظر الأسلحة المفروض على دارفور ليشمل كامل أراضي السودان، مع شمول السلائف الكيميائية ذات الاستخدام المزدوج صراحةً، والرقابة والتحقق من المستخدم النهائي، والتحقيق في شبكات الإمداد الدولية.',
      },
      fr: {
        title:
          'Ahmed Tidiane Souaré : les armes chimiques au Soudan et l’extension de l’embargo sur les armes (sous-titres arabes)',
        speaker: 'S.E. Ahmed Tidiane Souaré · Ancien Premier ministre de la République de Guinée',
        summary:
          'La même intervention sous-titrée en arabe : Ahmed Tidiane Souaré appelle les États à établir les responsabilités pour l’usage d’armes chimiques dans la guerre au Soudan et à étendre l’embargo sur les armes du Darfour à tout le Soudan, en couvrant explicitement les précurseurs chimiques à double usage, avec contrôle, vérification de l’utilisateur final et enquêtes sur les réseaux d’approvisionnement internationaux.',
      },
    },
  },
  // Paulo Casaca's closing address to the same conference, uploaded 11 December 2026: five
  // legislative and policy proposals for the European institutions, presented on behalf of the
  // Coalition's advocacy networks. Spoken in English (checked against YouTube's captions). Copy is
  // built from the client's caption and the speech itself. Poster cropped from sddefault (640×360).
  {
    slug: 'brussels-conference-paulo-casaca-proposals',
    youtubeId: 'WYCXvLqs3-s',
    uploadDate: '2026-12-11',
    eventDate: '2026-12-04',
    durationSeconds: 613,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-paulo-casaca-proposals/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Paulo Casaca: Five Legislative and Policy Proposals for the European Institutions on Sudan',
        speaker: 'Paulo Casaca · Former Member of the European Parliament',
        location: 'Brussels',
        summary:
          'Closing the conference, Paulo Casaca presents five legislative and policy proposals for the European institutions on behalf of the Coalition’s advocacy networks: chemical-weapons accountability and an arms embargo extended to all of Sudan; sanctions on militias and their front networks; international justice beyond Darfur; EU diplomacy conditioned on human rights; and a European Parliament hearing in early 2027. In English.',
      },
      ar: {
        title: 'باولو كاساكا: خمسة مقترحات تشريعية وسياسية للمؤسسات الأوروبية بشأن السودان',
        speaker: 'باولو كاساكا · عضو سابق في البرلمان الأوروبي',
        location: 'بروكسل',
        summary:
          'في ختام المؤتمر، يقدّم باولو كاساكا باسم شبكات المناصرة في التحالف خمسة مقترحات تشريعية وسياسية للمؤسسات الأوروبية: المساءلة عن الأسلحة الكيميائية وتوسيع حظر الأسلحة ليشمل السودان كله، وفرض عقوبات على الميليشيات وشبكات الواجهة، وتوسيع العدالة الدولية إلى ما بعد دارفور، وربط الدبلوماسية الأوروبية بحقوق الإنسان، وعقد جلسة استماع في البرلمان الأوروبي مطلع عام 2027. بالإنجليزية.',
      },
      fr: {
        title:
          'Paulo Casaca : cinq propositions législatives et politiques aux institutions européennes sur le Soudan',
        speaker: 'Paulo Casaca · Ancien député européen',
        location: 'Bruxelles',
        summary:
          'En clôture de la conférence, Paulo Casaca présente, au nom des réseaux de plaidoyer de la Coalition, cinq propositions législatives et politiques aux institutions européennes : responsabilité pour les armes chimiques et extension de l’embargo sur les armes à tout le Soudan ; sanctions contre les milices et leurs réseaux de façade ; justice internationale au-delà du Darfour ; diplomatie de l’UE conditionnée aux droits humains ; et une audition au Parlement européen début 2027. En anglais.',
      },
    },
  },
  // A sixth address from the same conference, uploaded later on 10 December 2026: Al-Sadiq Rabih of
  // the Sudanese-Belgian Friendship Organization, speaking in Arabic. Copy is built from the
  // client's caption; the chemical-weapons findings are cited by the speaker and attributed to him.
  // Organisation name as the client gave it for this video. Poster as below (640×360).
  {
    slug: 'brussels-conference-al-sadiq-rabih-address',
    youtubeId: 'j-W39D3xHSs',
    uploadDate: '2026-12-10',
    eventDate: '2026-12-04',
    durationSeconds: 564,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-al-sadiq-rabih-address/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Al-Sadiq Rabih: Ending the War, Protecting Civilians and Accountability for Chemical Weapons',
        speaker: 'Al-Sadiq Rabih · Sudanese-Belgian Friendship Organization',
        location: 'Brussels',
        summary:
          'In his address to the conference, Al-Sadiq Rabih calls for ending the war, protecting civilians and justice for victims. On chemical weapons, he cites the United States’ formal determination of April 2025 and independent investigations that, he says, document the use of chlorine gas as a weapon in Khartoum, Kordofan and Darfur. In Arabic.',
      },
      ar: {
        title: 'الصادق رابح: إنهاء الحرب وحماية المدنيين والمساءلة عن الأسلحة الكيميائية',
        speaker: 'الصادق رابح · منظمة الصداقة السودانية البلجيكية',
        location: 'بروكسل',
        summary:
          'في كلمته أمام المؤتمر، يدعو الصادق رابح إلى إنهاء الحرب وحماية المدنيين وتحقيق العدالة للضحايا. وفي ملف الأسلحة الكيميائية، يستشهد بالقرار الرسمي الذي أصدرته الولايات المتحدة في أبريل 2025، وبتحقيقات مستقلة يقول إنها وثّقت استخدام غاز الكلور سلاحاً في الخرطوم وكردفان ودارفور. بالعربية.',
      },
      fr: {
        title:
          'Al-Sadiq Rabih : fin de la guerre, protection des civils et responsabilité pour les armes chimiques',
        speaker: 'Al-Sadiq Rabih · Organisation d’amitié soudano-belge',
        location: 'Bruxelles',
        summary:
          'Dans son intervention à la conférence, Al-Sadiq Rabih appelle à mettre fin à la guerre, à protéger les civils et à rendre justice aux victimes. Sur les armes chimiques, il cite la détermination officielle des États-Unis d’avril 2025 et des enquêtes indépendantes qui, selon lui, documentent l’usage du chlore comme arme à Khartoum, au Kordofan et au Darfour. En arabe.',
      },
    },
  },
  // A fifth address from the same conference, uploaded later on 10 December 2026: Dr. Mohamed Ali
  // of the Coalition. Copy is built from the client's caption; the attribution of the bombardment
  // is the speaker's and is kept as such. Speaker forms follow his Geneva entry below. Poster as
  // for the four addresses that follow (letterbox removed, 640×360).
  {
    slug: 'brussels-conference-mohamed-ali-address',
    youtubeId: 'Eb-fEZBUiJg',
    uploadDate: '2026-12-10',
    eventDate: '2026-12-04',
    durationSeconds: 528,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-mohamed-ali-address/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Dr. Mohamed Ali: The Bombardment of Civilians in the Nuba Mountains, Kordofan and Darfur',
        speaker: 'Dr. Mohamed Ali · International Coalition of Human Rights Organizations',
        location: 'Brussels',
        summary:
          'In his address to the conference, Dr. Mohamed Ali, Media Relations Officer of the Coalition, sheds light on the indiscriminate bombardment of densely populated civilian areas across the Nuba Mountains, Kordofan and Darfur, which he attributes to Islamist forces allied with the former regime. In English.',
      },
      ar: {
        title: 'د. محمد علي: قصف المدنيين في جبال النوبة وكردفان ودارفور',
        speaker: 'الدكتور محمد علي · التحالف الدولي لمنظمات حقوق الإنسان',
        location: 'بروكسل',
        summary:
          'في كلمته أمام المؤتمر، يسلّط الدكتور محمد علي، مسؤول العلاقات الإعلامية في التحالف، الضوء على القصف العشوائي للمناطق المدنية المكتظة بالسكان في جبال النوبة وكردفان ودارفور، الذي ينسبه إلى القوات الإسلامية المتحالفة مع النظام السابق. بالإنجليزية.',
      },
      fr: {
        title: 'Dr Mohamed Ali : le bombardement des civils dans les monts Nouba, au Kordofan et au Darfour',
        speaker:
          'Dr Mohamed Ali · Coalition internationale des organisations de défense des droits de l’homme',
        location: 'Bruxelles',
        summary:
          'Dans son intervention à la conférence, le Dr Mohamed Ali, chargé des relations avec les médias de la Coalition, met en lumière les bombardements aveugles de zones civiles densément peuplées dans les monts Nouba, au Kordofan et au Darfour, qu’il attribue à des forces islamistes alliées à l’ancien régime. En anglais.',
      },
    },
  },
  // Four full conference addresses from the Conference on Human Rights in Sudan, Brussels,
  // 4 December 2026, uploaded 10 December 2026 (UTC): Andy Vermaut, Iulia Paskevska, Hamed Omer
  // Hawi and Paulo Casaca. They are the speeches from the platform, distinct from the shorter
  // interviews above. Copy is built only from the title cards the client supplied; every claim is
  // the speaker's and is attributed as such. Name forms follow the existing site copy (آندي فيرمو,
  // بوست فيرسا, باولو كاساكا, Iulia Paskevska). Posters: the YouTube frame with the letterbox
  // removed (640×360); re-run add-video with FORCE=1 once YouTube serves the HD thumbnail.
  {
    slug: 'brussels-conference-andy-vermaut-address',
    youtubeId: 'CSSwdKvvzAI',
    uploadDate: '2026-12-10',
    eventDate: '2026-12-04',
    durationSeconds: 1857,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-andy-vermaut-address/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Andy Vermaut: External Interventions in the War in Sudan',
        speaker: 'Andy Vermaut · President, Post Versa – Association for the Defence of Fundamental Rights',
        location: 'Brussels',
        summary:
          'In his address to the conference, Andy Vermaut examines foreign involvement in the war in Sudan, focusing on what he describes as Egyptian airstrikes targeting Sudanese gold miners and Saudi support for the Muslim Brotherhood, and on what that involvement means for civilians. In English.',
      },
      ar: {
        title: 'آندي فيرمو: التدخلات الخارجية في الحرب في السودان',
        speaker: 'آندي فيرمو · رئيس بوست فيرسا – جمعية الدفاع عن الحقوق الأساسية',
        location: 'بروكسل',
        summary:
          'في كلمته أمام المؤتمر، يتناول آندي فيرمو التدخل الأجنبي في الحرب في السودان، مركّزًا على ما يصفه بغارات جوية مصرية تستهدف المعدّنين السودانيين في مناطق تعدين الذهب، وبدعم سعودي لجماعة الإخوان المسلمين، وعلى ما يعنيه هذا التدخل للمدنيين. بالإنجليزية.',
      },
      fr: {
        title: 'Andy Vermaut : les interventions étrangères dans la guerre au Soudan',
        speaker:
          'Andy Vermaut · Président de Post Versa – Association pour la défense des droits fondamentaux',
        location: 'Bruxelles',
        summary:
          "Dans son intervention à la conférence, Andy Vermaut examine l'implication étrangère dans la guerre au Soudan, en s'attachant à ce qu'il décrit comme des frappes aériennes égyptiennes visant des orpailleurs soudanais et un soutien saoudien aux Frères musulmans, et à ce que cette implication signifie pour les civils. En anglais.",
      },
    },
  },
  {
    slug: 'brussels-conference-iulia-paskevska-address',
    youtubeId: 'n0n0FnRMVLM',
    uploadDate: '2026-12-10',
    eventDate: '2026-12-04',
    durationSeconds: 1001,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-iulia-paskevska-address/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Iulia Paskevska: Russia and the Islamic Movement in Sudan’s Armed Forces',
        speaker:
          'Dr. Iulia Paskevska · Lawyer and professor, International Movement for the Rights of Victims of Russian Aggression',
        location: 'Brussels',
        summary:
          'In her address to the conference, Dr. Iulia Paskevska traces Russia’s relations with the leadership of the Islamic Movement within the Sudanese Armed Forces: Moscow’s growing involvement from 2017, the gold trade and access to the Red Sea, and the political and military ties that followed the outbreak of war in 2023. In English.',
      },
      ar: {
        title: 'يوليا باسكيفسكا: روسيا والحركة الإسلامية داخل القوات المسلحة السودانية',
        speaker: 'د. يوليا باسكيفسكا · محامية وأستاذة جامعية، الحركة الدولية لحقوق ضحايا العدوان الروسي',
        location: 'بروكسل',
        summary:
          'في كلمتها أمام المؤتمر، تستعرض د. يوليا باسكيفسكا علاقات روسيا بقيادة الحركة الإسلامية داخل القوات المسلحة السودانية: تنامي الانخراط الروسي منذ عام 2017، وتجارة الذهب والوصول إلى البحر الأحمر، والروابط السياسية والعسكرية التي أعقبت اندلاع الحرب في عام 2023. بالإنجليزية.',
      },
      fr: {
        title: 'Iulia Paskevska : la Russie et le Mouvement islamique au sein des forces armées soudanaises',
        speaker:
          'Dr Iulia Paskevska · Avocate et professeure, Mouvement international pour les droits des victimes de l’agression russe',
        location: 'Bruxelles',
        summary:
          "Dans son intervention à la conférence, Iulia Paskevska retrace les relations de la Russie avec la direction du Mouvement islamique au sein des forces armées soudanaises : l'implication croissante de Moscou depuis 2017, le commerce de l'or et l'accès à la mer Rouge, puis les liens politiques et militaires noués après le déclenchement de la guerre en 2023. En anglais.",
      },
    },
  },
  {
    slug: 'brussels-conference-hamed-omer-hawi-address',
    youtubeId: 'F0_GvxN1fmA',
    uploadDate: '2026-12-10',
    eventDate: '2026-12-04',
    durationSeconds: 675,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-hamed-omer-hawi-address/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Hamed Omer Hawi: How the War Strips Rural Sudan of Its Livelihoods and Rights',
        speaker:
          'Dr. Hamed Omer Hawi · Former Head of the Department of Political Science, University of Juba',
        location: 'Brussels',
        summary:
          'In his address to the conference, Dr. Hamed Omer Hawi describes how the war deprives rural communities of their sources of income and their fundamental rights, and sets out the constitutional rights of rural residents and of the Kanabi communities in Sudan. In English.',
      },
      ar: {
        title: 'حامد عمر حاوي: كيف تحرم الحرب ريف السودان من مصادر رزقه وحقوقه',
        speaker: 'د. حامد عمر حاوي · الرئيس السابق لقسم العلوم السياسية، جامعة جوبا',
        location: 'بروكسل',
        summary:
          'في كلمته أمام المؤتمر، يصف د. حامد عمر حاوي كيف تحرم الحرب المجتمعات الريفية من مصادر دخلها ومن حقوقها الأساسية، ويعرض الحقوق الدستورية لسكان الريف ولمجتمعات الكنابي في السودان. بالإنجليزية.',
      },
      fr: {
        title: 'Hamed Omer Hawi : comment la guerre prive le Soudan rural de ses revenus et de ses droits',
        speaker: 'Dr Hamed Omer Hawi · Ancien chef du département de science politique, Université de Djouba',
        location: 'Bruxelles',
        summary:
          'Dans son intervention à la conférence, Hamed Omer Hawi décrit comment la guerre prive les communautés rurales de leurs sources de revenus et de leurs droits fondamentaux, et expose les droits constitutionnels des habitants des zones rurales et des communautés kanabi au Soudan. En anglais.',
      },
    },
  },
  {
    slug: 'brussels-conference-paulo-casaca-address',
    youtubeId: 'VLHG4IEAsvA',
    uploadDate: '2026-12-10',
    eventDate: '2026-12-04',
    durationSeconds: 597,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-paulo-casaca-address/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Paulo Casaca: A Sudan-Wide Arms Embargo That Covers Dual-Use Chemicals',
        speaker: 'Paulo Casaca · Former Member of the European Parliament',
        location: 'Brussels',
        summary:
          'In his address to the conference, Paulo Casaca calls on EU member states on the UN Security Council to support extending the arms embargo on Darfur to the entire territory of Sudan, with an explicit provision covering dual-use chemical materials. In English.',
      },
      ar: {
        title: 'باولو كاساكا: حظر أسلحة يشمل السودان كله والمواد الكيميائية ذات الاستخدام المزدوج',
        speaker: 'باولو كاساكا · عضو سابق في البرلمان الأوروبي',
        location: 'بروكسل',
        summary:
          'في كلمته أمام المؤتمر، يدعو باولو كاساكا الدول الأعضاء في الاتحاد الأوروبي داخل مجلس الأمن الدولي إلى دعم توسيع حظر الأسلحة المفروض على دارفور ليشمل كامل أراضي السودان، مع نص صريح يشمل المواد الكيميائية ذات الاستخدام المزدوج. بالإنجليزية.',
      },
      fr: {
        title:
          'Paulo Casaca : un embargo sur les armes étendu à tout le Soudan et aux produits chimiques à double usage',
        speaker: 'Paulo Casaca · Ancien député européen',
        location: 'Bruxelles',
        summary:
          "Dans son intervention à la conférence, Paulo Casaca appelle les États membres de l'UE siégeant au Conseil de sécurité de l'ONU à soutenir l'extension de l'embargo sur les armes visant le Darfour à l'ensemble du territoire soudanais, avec une disposition explicite couvrant les matières chimiques à double usage. En anglais.",
      },
    },
  },
  // Six more videos from the Conference on Human Rights in Sudan, Brussels, 4 December 2026,
  // uploaded 8 December 2026 (UTC): the conference overview and five Geneva Times interviews.
  // All six point at the conference press release (prisma/seed-press-release-brussels-conference-sudan.mjs),
  // which is already live, so they ship listed in one release. Every claim in a summary is the
  // speaker's and is attributed as such. Name forms follow the existing site copy: آندي فيرمو,
  // منال مسلمي, "Post Versa". "Iulia Paskevska" is taken from her conference name card.
  // Posters: the Coalition's own YouTube thumbnails.
  {
    slug: 'brussels-conference-overview',
    youtubeId: 'xfzBnzeONAc',
    uploadDate: '2026-12-08',
    eventDate: '2026-12-04',
    durationSeconds: 133,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-overview/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Brussels Conference on Human Rights in Sudan: Calls for Peace, Justice and Accountability',
        speaker: 'Conference overview · Press Club Brussels Europe',
        location: 'Brussels',
        summary:
          'An overview of the conference: human rights advocates, researchers and civil society examined the toll of the war on civilians in Darfur, Kordofan, the Blue Nile and central Sudan, and called for an emergency UN Security Council session, an arms embargo covering all of Sudan, wider international criminal jurisdiction and justice for victims.',
      },
      ar: {
        title: 'مؤتمر بروكسل لحقوق الإنسان في السودان: دعوات إلى السلام والعدالة والمساءلة',
        speaker: 'عرض عام للمؤتمر · نادي الصحافة في بروكسل',
        location: 'بروكسل',
        summary:
          'عرض عام للمؤتمر: بحث مدافعون عن حقوق الإنسان وباحثون وممثلون عن المجتمع المدني ما خلّفته الحرب على المدنيين في دارفور وكردفان والنيل الأزرق ووسط السودان، ودعوا إلى جلسة طارئة لمجلس الأمن الدولي، وحظر أسلحة يشمل السودان كله، وتوسيع الولاية الجنائية الدولية، وتحقيق العدالة للضحايا.',
      },
      fr: {
        title:
          'Conférence de Bruxelles sur les droits de l’homme au Soudan : appels à la paix, à la justice et à la responsabilité',
        speaker: 'Présentation de la conférence · Press Club Brussels Europe',
        location: 'Bruxelles',
        summary:
          "Une présentation de la conférence : défenseurs des droits de l'homme, chercheurs et société civile ont examiné le coût de la guerre pour les civils au Darfour, au Kordofan, dans le Nil Bleu et au centre du Soudan, et ont appelé à une session d'urgence du Conseil de sécurité de l'ONU, à un embargo sur les armes couvrant tout le Soudan, à l'élargissement de la compétence pénale internationale et à la justice pour les victimes.",
      },
    },
  },
  {
    slug: 'brussels-conference-andy-vermaut',
    youtubeId: 'rgF8WuQp9Wk',
    uploadDate: '2026-12-08',
    eventDate: '2026-12-04',
    durationSeconds: 298,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-andy-vermaut/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Andy Vermaut: Europe Is Too Silent on Sudan',
        speaker: 'Andy Vermaut · Post Versa; ICHRO representative in Brussels',
        location: 'Brussels',
        summary:
          'A co-organiser of the conference, Andy Vermaut says Europe has stayed too silent on a war he says has killed more than 100,000 people, calls for sanctions on the Russian influence and assets he sees fuelling it, and describes how the Coalition is raising Sudan with Belgian and European institutions. In English.',
      },
      ar: {
        title: 'آندي فيرمو: أوروبا تلتزم صمتًا مفرطًا تجاه السودان',
        speaker: 'آندي فيرمو · بوست فيرسا؛ ممثل التحالف الدولي لمنظمات حقوق الإنسان في بروكسل',
        location: 'بروكسل',
        summary:
          'يقول آندي فيرمو، أحد المنظّمين المشاركين للمؤتمر، إن أوروبا تلتزم صمتًا مفرطًا تجاه حرب يقول إنها أودت بحياة أكثر من مئة ألف شخص، ويدعو إلى فرض عقوبات على النفوذ والأصول الروسية التي يرى أنها تؤجج الحرب، ويشرح كيف يطرح التحالف قضية السودان على المؤسسات البلجيكية والأوروبية. بالإنجليزية.',
      },
      fr: {
        title: 'Andy Vermaut : l’Europe reste trop silencieuse sur le Soudan',
        speaker: 'Andy Vermaut · Post Versa ; représentant de l’ICHRO à Bruxelles',
        location: 'Bruxelles',
        summary:
          "Co-organisateur de la conférence, Andy Vermaut estime que l'Europe reste trop silencieuse sur une guerre qui, selon lui, a fait plus de 100 000 morts, appelle à sanctionner l'influence et les avoirs russes qui, à ses yeux, l'alimentent, et explique comment la Coalition porte la question soudanaise auprès des institutions belges et européennes. En anglais.",
      },
    },
  },
  {
    slug: 'brussels-conference-paulo-casaca-arms-embargo',
    youtubeId: 'c4dqYFKYENI',
    uploadDate: '2026-12-08',
    eventDate: '2026-12-04',
    durationSeconds: 348,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-paulo-casaca-arms-embargo/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Paulo Casaca: Extend the Arms Embargo to All of Sudan',
        speaker: 'Paulo Casaca · Former Member of the European Parliament',
        location: 'Brussels',
        summary:
          'Ahead of the 11 December deadline to renew UN arms sanctions on Darfur, Paulo Casaca urges EU members of the Security Council to extend the embargo to the whole of Sudan, including dual-use chemicals, and says everyone involved in what he describes as a chemical weapons programme must be prosecuted. In English.',
      },
      ar: {
        title: 'باولو كاساكا: يجب توسيع حظر الأسلحة ليشمل السودان كله',
        speaker: 'باولو كاساكا · عضو سابق في البرلمان الأوروبي',
        location: 'بروكسل',
        summary:
          'قبل انتهاء مهلة تجديد عقوبات الأمم المتحدة على الأسلحة في دارفور في 11 ديسمبر، يحثّ باولو كاساكا الدول الأعضاء في الاتحاد الأوروبي في مجلس الأمن على توسيع الحظر ليشمل السودان كله، بما في ذلك المواد الكيميائية ذات الاستخدام المزدوج، ويقول إن كل من شارك فيما يصفه ببرنامج للأسلحة الكيميائية يجب أن يُلاحق قضائيًا. بالإنجليزية.',
      },
      fr: {
        title: 'Paulo Casaca : étendre l’embargo sur les armes à tout le Soudan',
        speaker: 'Paulo Casaca · Ancien député européen',
        location: 'Bruxelles',
        summary:
          "À l'approche de l'échéance du 11 décembre pour le renouvellement des sanctions de l'ONU sur les armes au Darfour, Paulo Casaca exhorte les membres européens du Conseil de sécurité à étendre l'embargo à tout le Soudan, produits chimiques à double usage compris, et affirme que tous ceux qui ont participé à ce qu'il décrit comme un programme d'armes chimiques doivent être poursuivis. En anglais.",
      },
    },
  },
  {
    slug: 'brussels-conference-manel-msalmi',
    youtubeId: '4JtxVzsC0E8',
    uploadDate: '2026-12-08',
    eventDate: '2026-12-04',
    durationSeconds: 196,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-manel-msalmi/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Manel Msalmi: Justice for Sudan’s Women and Girls',
        speaker: 'Manel Msalmi · President, European Association for the Defence of Minorities',
        location: 'Brussels',
        summary:
          'Manel Msalmi, who moderated the conference’s second panel, calls for an end to violence against women, support for Sudanese women and girls who survived sexual violence and persecution, help for refugees and humanitarian aid, and asks the EU to back a ceasefire and investigations into chemical weapons use. In English.',
      },
      ar: {
        title: 'منال مسلمي: العدالة لنساء السودان وفتياته',
        speaker: 'منال مسلمي · رئيسة الرابطة الأوروبية للدفاع عن الأقليات',
        location: 'بروكسل',
        summary:
          'تدعو منال مسلمي، التي أدارت الجلسة الثانية للمؤتمر، إلى وقف العنف ضد النساء، ودعم النساء والفتيات السودانيات الناجيات من العنف الجنسي والاضطهاد، ومساندة اللاجئين وإيصال المساعدات الإنسانية، وتطالب الاتحاد الأوروبي بدعم وقف إطلاق النار والتحقيق في استخدام الأسلحة الكيميائية. بالإنجليزية.',
      },
      fr: {
        title: 'Manel Msalmi : justice pour les femmes et les filles du Soudan',
        speaker: 'Manel Msalmi · Présidente de l’Association européenne pour la défense des minorités',
        location: 'Bruxelles',
        summary:
          "Manel Msalmi, qui a modéré le deuxième panel de la conférence, appelle à mettre fin aux violences contre les femmes, à soutenir les femmes et les filles soudanaises victimes de violences sexuelles et de persécutions, à aider les réfugiés et à acheminer l'aide humanitaire, et demande à l'UE de soutenir un cessez-le-feu et des enquêtes sur l'emploi d'armes chimiques. En anglais.",
      },
    },
  },
  {
    slug: 'brussels-conference-iulia-paskevska',
    youtubeId: 'wLDP1DROU18',
    uploadDate: '2026-12-08',
    eventDate: '2026-12-04',
    durationSeconds: 214,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-iulia-paskevska/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Iulia Paskevska: Sanctions Only Matter If They Work',
        speaker: 'Iulia Paskevska · Human rights expert',
        location: 'Brussels',
        summary:
          'Ukrainian human rights expert Iulia Paskevska says Russia’s growing diplomatic and economic role helps keep the war in Sudan going, argues that European sanctions need effective implementation and new monitoring mechanisms, and urges the EU to support Sudanese human rights organisations and a roadmap for protecting civilians. In English.',
      },
      ar: {
        title: 'يوليا باسكيفسكا: لا قيمة للعقوبات ما لم تُطبَّق بفعالية',
        speaker: 'يوليا باسكيفسكا · خبيرة في حقوق الإنسان',
        location: 'بروكسل',
        summary:
          'تقول خبيرة حقوق الإنسان الأوكرانية يوليا باسكيفسكا إن الدور الدبلوماسي والاقتصادي المتنامي لروسيا يُسهم في استمرار الحرب في السودان، وترى أن العقوبات الأوروبية تحتاج إلى تطبيق فعّال وآليات جديدة لمراقبته، وتدعو الاتحاد الأوروبي إلى دعم منظمات حقوق الإنسان السودانية ووضع خارطة طريق لحماية المدنيين. بالإنجليزية.',
      },
      fr: {
        title: 'Iulia Paskevska : des sanctions n’ont de sens que si elles sont appliquées',
        speaker: 'Iulia Paskevska · Experte en droits de l’homme',
        location: 'Bruxelles',
        summary:
          "Experte ukrainienne des droits de l'homme, Iulia Paskevska estime que le rôle diplomatique et économique croissant de la Russie contribue à prolonger la guerre au Soudan, plaide pour une application effective des sanctions européennes assortie de nouveaux mécanismes de suivi, et appelle l'UE à soutenir les organisations soudanaises de défense des droits de l'homme et une feuille de route pour la protection des civils. En anglais.",
      },
    },
  },
  {
    slug: 'brussels-conference-amina-lutumba-ndoy',
    youtubeId: 'G2rKOzZGlSY',
    uploadDate: '2026-12-08',
    eventDate: '2026-12-04',
    durationSeconds: 233,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-amina-lutumba-ndoy/poster.jpg',
    relatedPostSlug: 'brussels-conference-human-rights-sudan-december-2026',
    i18n: {
      en: {
        title: 'Amina Nsenga Lutumba Ndoy: Justice for Kanabi Women in Sudan',
        speaker: 'Amina Nsenga Lutumba Ndoy · Founder and President, Empowering Women International',
        location: 'Brussels',
        summary:
          'Amina Nsenga Lutumba Ndoy, who presented a working paper on women and single-parent households in the Kanabi communities of Al Jazirah, calls for practical support for women who have lost their homes and papers, rejects discrimination on grounds of religion, colour or ethnicity, and describes Kanabi women as actors of peace. In French.',
      },
      ar: {
        title: 'أمينة نسينغا لوتومبا ندوي: العدالة لنساء الكنابي في السودان',
        speaker: 'أمينة نسينغا لوتومبا ندوي · مؤسِّسة منظمة «إمباورينغ وومن إنترناشونال» ورئيستها',
        location: 'بروكسل',
        summary:
          'تدعو أمينة نسينغا لوتومبا ندوي، التي قدّمت ورقة عمل حول النساء والأسر أحادية الوالد في مجتمعات الكنابي بالجزيرة، إلى دعم عملي للنساء اللواتي فقدن منازلهن ووثائقهن، وترفض التمييز على أساس الدين أو اللون أو العرق، وتصف نساء الكنابي بأنهن فاعلات من أجل السلام. بالفرنسية.',
      },
      fr: {
        title: 'Amina Nsenga Lutumba Ndoy : justice pour les femmes des Kanabi au Soudan',
        speaker: 'Amina Nsenga Lutumba Ndoy · Fondatrice et présidente d’Empowering Women International',
        location: 'Bruxelles',
        summary:
          "Amina Nsenga Lutumba Ndoy, qui a présenté un document de travail sur les femmes et les familles monoparentales des communautés Kanabi d'Al-Jazira, appelle à un soutien concret aux femmes qui ont perdu leur maison et leurs papiers, rejette toute discrimination fondée sur la religion, la couleur ou l'origine ethnique, et décrit les femmes des Kanabi comme des actrices de paix. En français.",
      },
    },
  },
  // Two interviews from the Conference on Human Rights in Sudan, Brussels, 4 December 2026,
  // uploaded 5 December 2026. Both are presented by the News article
  // brussels-conference-sudan-voices-december-2026 (prisma/seed-news-brussels-conference-voices.mjs),
  // whose editorial notes hold the attribution rules: every claim is the speaker's. The second
  // speaker is unnamed; on camera he says "the Islamic Movement" (see the seed for the wording).
  // Posters: the Coalition's own YouTube thumbnails. Shipped unlisted in 1.0.53; listed in 1.0.54 once the article was live.
  {
    slug: 'brussels-conference-paulo-casaca',
    youtubeId: '-SJvfvyiDjI',
    uploadDate: '2026-12-05',
    eventDate: '2026-12-04',
    durationSeconds: 236,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-paulo-casaca/poster.jpg',
    relatedPostSlug: 'brussels-conference-sudan-voices-december-2026',
    i18n: {
      en: {
        title: 'Paulo Casaca: "Act on the Evidence" of Chemical Weapons Use in Sudan',
        speaker: 'Paulo Casaca · Former Member of the European Parliament',
        location: 'Brussels',
        summary:
          'At the Brussels Conference on Sudan, former MEP Paulo Casaca says there is extensive evidence of chemical weapons use in 2024 that has not been acted upon, and urges the European Parliament to demand that UN sanctions, now limited to Darfur, cover the whole of Sudan.',
      },
      ar: {
        title: 'باولو كاساكا: «تحرّكوا بناءً على الأدلة» على استخدام الأسلحة الكيميائية في السودان',
        speaker: 'باولو كاساكا · عضو سابق في البرلمان الأوروبي',
        location: 'بروكسل',
        summary:
          'في مؤتمر بروكسل حول السودان، يقول النائب الأوروبي السابق باولو كاساكا إن هناك أدلة وافرة على استخدام أسلحة كيميائية في عام 2024 لم يُتصرّف بناءً عليها، ويدعو البرلمان الأوروبي إلى المطالبة بتوسيع عقوبات الأمم المتحدة، المقتصرة حاليًا على دارفور، لتشمل السودان بأكمله.',
      },
      fr: {
        title: 'Paulo Casaca : « Agir sur les preuves » de l’utilisation d’armes chimiques au Soudan',
        speaker: 'Paulo Casaca · Ancien député européen',
        location: 'Bruxelles',
        summary:
          "À la Conférence de Bruxelles sur le Soudan, l'ancien député européen Paulo Casaca affirme qu'il existe de nombreuses preuves de l'utilisation d'armes chimiques en 2024, restées sans suite, et exhorte le Parlement européen à exiger que les sanctions de l'ONU, limitées au Darfour, s'étendent à tout le Soudan.",
      },
    },
  },
  {
    slug: 'brussels-conference-sudanese-participant',
    youtubeId: '6eKPBTk-y3M',
    uploadDate: '2026-12-05',
    eventDate: '2026-12-04',
    durationSeconds: 164,
    playlist: 'brussels-conference-2026',
    poster: '/media/brussels-conference-sudanese-participant/poster.jpg',
    relatedPostSlug: 'brussels-conference-sudan-voices-december-2026',
    i18n: {
      en: {
        title: 'A Sudanese Voice from Brussels: Hold the Islamic Movement to Account for Sudan’s War',
        speaker: 'A Sudanese participant · Brussels Conference on Sudan',
        location: 'Brussels',
        summary:
          'A Sudanese participant calls for a serious international stance to stop the war and punish every perpetrator, and says the Islamic Movement, which grew out of Sudan’s Muslim Brotherhood, must answer for crimes he says it committed through the army’s leadership. In Arabic, with English subtitles.',
      },
      ar: {
        title: 'صوت سوداني من بروكسل: يجب محاسبة الحركة الإسلامية على دورها في حرب السودان',
        speaker: 'مشارك سوداني · مؤتمر بروكسل حول السودان',
        location: 'بروكسل',
        summary:
          'مشارك سوداني يدعو إلى موقف دولي جاد لإيقاف الحرب ومعاقبة كل مرتكبي الجرائم، ويقول إن الحركة الإسلامية، التي خرجت من رحم جماعة الإخوان المسلمين في السودان، يجب أن تُحاسَب على جرائم يقول إنها ارتكبتها عبر قيادات الجيش.',
      },
      fr: {
        title:
          'Une voix soudanaise à Bruxelles : le Mouvement islamique doit répondre de la guerre au Soudan',
        speaker: 'Un participant soudanais · Conférence de Bruxelles sur le Soudan',
        location: 'Bruxelles',
        summary:
          "Un participant soudanais appelle à une position internationale sérieuse pour arrêter la guerre et punir tous les responsables, et affirme que le Mouvement islamique, issu des Frères musulmans soudanais, doit répondre des crimes qu'il aurait commis par l'intermédiaire de la direction de l'armée. En arabe, sous-titré en anglais.",
      },
    },
  },
  // The Coalition's statement on the airstrike on civilians in Abu Qalb, Kordofan — Short
  // 6DrASK2S4C0, uploaded 15 November 2026. The statement is the article airstrike-civilians-abu-qalb-kordofan-november-2026
  // (prisma/seed-statement-abu-qalb-airstrike.mjs, PARAS) — change both together. Attribution as
  // the client wrote it ("based on eyewitness testimonies"). Poster: the English cover card on navy.
  // Shipped unlisted in 1.0.44; listed in 1.0.45 once the article was live.
  {
    slug: 'abu-qalb-airstrike-kordofan-2026',
    youtubeId: '6DrASK2S4C0',
    uploadDate: '2026-11-15',
    eventDate: '2026-11-15',
    durationSeconds: 98,
    playlist: 'statements-2026',
    poster: '/media/abu-qalb-airstrike-kordofan-2026/poster.jpg',
    relatedPostSlug: 'airstrike-civilians-abu-qalb-kordofan-november-2026',
    vertical: true,
    i18n: {
      en: {
        title: 'ICHRO Condemns the Airstrike on Civilians in Abu Qalb, Kordofan, Sudan',
        speaker: 'International Coalition of Human Rights Organizations (ICHRO)',
        location: 'Paris',
        summary:
          'Citing eyewitness testimonies, the Coalition condemns the SAF airstrike on unarmed civilians in Abu Qalb, Kordofan, and appeals to the UN Fact-Finding Mission for the Sudan to investigate and establish criminal responsibility.',
        statement: [
          "The International Coalition of Human Rights Organizations (ICHRO) condemns in the strongest terms the massacre committed by the Sudanese Armed Forces (SAF) air force against unarmed civilians in the Abu Qalb area of the Kordofan region, based on eyewitness testimonies confirming the military's responsibility for the airstrike.",
          'Video footage reveals fires, widespread destruction amid residential areas, and harrowing scenes reflecting the gravity of the atrocities suffered by the local population.',
          'The Coalition and its member organizations express profound outrage over the deliberate targeting of civilians in rural villages and demand full accountability for the military leadership, led by Abdel Fattah al-Burhan, as well as a thorough investigation into the role of the Islamic Movement in these violations.',
          'The Coalition issues an urgent appeal to the Independent International Fact-Finding Mission for the Sudan to investigate the Abu Qalb massacre, hear testimonies from survivors and witnesses and establish the criminal responsibility of both the direct perpetrators and those who issued the orders.',
          'The Coalition will submit all available visual documentation and eyewitness accounts to the Mission to support the documentation of the crime, preserve evidence and ensure the prosecution of those responsible.',
          'The Coalition calls upon the United Nations and international human rights bodies to take immediate action to protect civilians, halt attacks on villages and residential areas and guarantee unhindered humanitarian and medical access. The ongoing killing and terrorizing of civilians require decisive measures that go beyond mere expressions of concern; there can be no genuine protection without accountability, and the victims must not be abandoned in the face of such violence.',
        ],
        signOff: 'International Coalition of Human Rights Organizations (ICHRO)',
      },
      ar: {
        title:
          'التحالف الدولي لمنظمات حقوق الإنسان يدين الغارة الجوية على المدنيين في أبو قلب بكردفان، السودان',
        speaker: 'التحالف الدولي لمنظمات حقوق الإنسان',
        location: 'باريس',
        summary:
          'استنادًا إلى شهادات شهود عيان، يدين التحالف الغارة الجوية للقوات المسلحة السودانية على مدنيين عُزّل في أبو قلب بكردفان، ويناشد بعثة تقصي الحقائق بشأن السودان التحقيق وتحديد المسؤولية الجنائية.',
        statement: [
          'يدين التحالف الدولي لمنظمات حقوق الإنسان (ICHRO) بأشد العبارات المجزرة التي ارتكبها سلاح الجو التابع للقوات المسلحة السودانية بحق مدنيين عُزّل في منطقة أبو قلب بإقليم كردفان، استنادًا إلى شهادات شهود عيان تؤكد مسؤولية الجيش عن الغارة الجوية.',
          'ويُظهر مقطع الفيديو حرائق ودمارًا واسعًا وسط المناطق السكنية، ومشاهد مروّعة تعكس فداحة الفظائع التي تعرّض لها السكان المحليون.',
          'ويعرب التحالف والمنظمات الأعضاء فيه عن بالغ غضبهم إزاء الاستهداف المتعمّد للمدنيين في القرى الريفية، ويطالبون بالمساءلة الكاملة للقيادة العسكرية بقيادة عبد الفتاح البرهان، وبتحقيق شامل في دور الحركة الإسلامية في هذه الانتهاكات.',
          'ويوجّه التحالف نداءً عاجلًا إلى البعثة الدولية المستقلة لتقصي الحقائق بشأن السودان للتحقيق في مجزرة أبو قلب، والاستماع إلى شهادات الناجين والشهود، وتحديد المسؤولية الجنائية لكلٍّ من الجناة المباشرين ومن أصدروا الأوامر.',
          'وسيقدّم التحالف إلى البعثة جميع ما يتوفر من توثيق مصوّر وشهادات شهود العيان، دعمًا لتوثيق الجريمة وحفظ الأدلة وضمان ملاحقة المسؤولين عنها.',
          'ويدعو التحالف الأمم المتحدة والهيئات الدولية لحقوق الإنسان إلى اتخاذ إجراءات فورية لحماية المدنيين، ووقف الهجمات على القرى والمناطق السكنية، وضمان وصول المساعدات الإنسانية والطبية دون عوائق. إن استمرار قتل المدنيين وترويعهم يستوجب تدابير حاسمة تتجاوز مجرد التعبير عن القلق؛ فلا حماية حقيقية دون مساءلة، ولا يجوز التخلي عن الضحايا في مواجهة هذا العنف.',
        ],
        signOff: 'التحالف الدولي لمنظمات حقوق الإنسان',
      },
      fr: {
        title: "L'ICHRO condamne la frappe aérienne contre des civils à Abou Qalb, au Kordofan (Soudan)",
        speaker: "Coalition internationale des organisations de défense des droits de l'homme (ICHRO)",
        location: 'Paris',
        summary:
          "Sur la foi de témoignages oculaires, la Coalition condamne la frappe aérienne des FAS contre des civils non armés à Abou Qalb, au Kordofan, et appelle la Mission d'établissement des faits pour le Soudan à enquêter et à établir les responsabilités pénales.",
        statement: [
          "La Coalition internationale des organisations de défense des droits de l'homme (ICHRO) condamne dans les termes les plus fermes le massacre commis par l'armée de l'air des Forces armées soudanaises (FAS) contre des civils non armés dans la zone d'Abou Qalb, dans la région du Kordofan, sur la foi de témoignages oculaires confirmant la responsabilité de l'armée dans la frappe aérienne.",
          "Les images vidéo montrent des incendies, des destructions étendues au milieu des zones d'habitation et des scènes déchirantes qui reflètent la gravité des atrocités subies par la population locale.",
          "La Coalition et ses organisations membres expriment leur profonde indignation face au ciblage délibéré de civils dans des villages ruraux et exigent que la direction militaire, conduite par Abdel Fattah al-Burhan, réponde pleinement de ses actes, ainsi qu'une enquête approfondie sur le rôle du Mouvement islamique dans ces violations.",
          "La Coalition lance un appel urgent à la Mission internationale indépendante d'établissement des faits pour le Soudan afin qu'elle enquête sur le massacre d'Abou Qalb, entende les témoignages des survivants et des témoins et établisse la responsabilité pénale tant des auteurs directs que de ceux qui ont donné les ordres.",
          "La Coalition transmettra à la Mission l'ensemble de la documentation visuelle et des témoignages oculaires disponibles, afin de contribuer à documenter le crime, à préserver les preuves et à garantir la poursuite des responsables.",
          "La Coalition appelle les Nations unies et les organes internationaux de défense des droits de l'homme à agir immédiatement pour protéger les civils, mettre fin aux attaques contre les villages et les zones d'habitation et garantir un accès humanitaire et médical sans entrave. La poursuite des meurtres et de la terreur infligée aux civils exige des mesures décisives qui aillent au-delà de simples expressions de préoccupation ; il ne peut y avoir de protection réelle sans reddition de comptes, et les victimes ne doivent pas être abandonnées face à une telle violence.",
        ],
        signOff: "Coalition internationale des organisations de défense des droits de l'homme (ICHRO)",
      },
    },
  },
  // The Coalition's statement on reported violations against women in Al-Saada Al-Douma (Dar
  // Hamar, Kordofan) after the entry of the SAF-allied Joint Force — Short SzgaCAsPSm8, uploaded
  // 18 November 2026 (UTC). The statement is the article condemnation-violations-women-al-saada-al-douma-kordofan-november-2026
  // (prisma/seed-statement-al-saada-al-douma-women.mjs, PARAS) — change both together. Hedges as
  // recorded in that seed. Poster: the English cover card on navy (portrait), not YouTube's frame.
  // Shipped unlisted in 1.0.42; listed in 1.0.43 once the article was live.
  {
    slug: 'al-saada-al-douma-women-kordofan-2026',
    youtubeId: 'SzgaCAsPSm8',
    uploadDate: '2026-11-18',
    eventDate: '2026-11-17',
    durationSeconds: 49,
    playlist: 'statements-2026',
    poster: '/media/al-saada-al-douma-women-kordofan-2026/poster.jpg',
    relatedPostSlug: 'condemnation-violations-women-al-saada-al-douma-kordofan-november-2026',
    vertical: true,
    i18n: {
      en: {
        title: 'The Coalition Condemns Reported Violations Against Women in Al-Saada Al-Douma, Kordofan',
        speaker: 'International Coalition of Human Rights Organizations (ICHRO)',
        location: 'Brussels',
        summary:
          'The Coalition condemns the reported violations against women in Al-Saada Al-Douma, Dar Hamar, Kordofan, after the entry of the SAF-allied Joint Force, and calls on the UN Human Rights Council and the Fact-Finding Mission to investigate urgently.',
        statement: [
          'The International Coalition of Human Rights Organizations (ICHRO)/NGOs condemns in the strongest and most unequivocal terms the reported violations committed against women in the village of Al-Saada Al-Douma, located in the Dar Hamar area of Kordofan, following the entry of elements belonging to the Joint Force—allied with the Sudanese Armed Forces (SAF)—into the village.',
          'These incidents were accompanied by degrading practices and allegations of harassment, extortion and grave assaults on the dignity of rural women.',
          'The Coalition expresses its profound outrage and condemnation regarding video footage circulating online featuring statements attributed to a member of the Joint Force. In the footage, the fighter calls upon combatants to travel to the village for the purpose of marriage, referring to its women in a derogatory and demeaning manner that reduces women to commodities accessible to combatants under the coercion of arms.',
          'The Coalition underscores that this incident cannot be dismissed as an isolated act of individual misconduct; rather, it necessitates an investigation into the military and media environment that enabled such rhetoric to emerge.',
          'The Coalition notes that these events raise serious concerns regarding the impact of hate speech and incitement propagated by certain pro-SAF propaganda platforms, which contribute to dehumanizing women and local communities and fostering a climate that normalizes and justifies their abuse and exploitation during armed conflict.',
          'The Coalition holds the Joint Force directly accountable for any violations proven to have been committed by its personnel and affirms the imperative of holding the leadership of the Sudanese Armed Forces accountable for its potential responsibility, given the military alliance and operational coordination between the two parties. Allied military formations must not be utilized as a mechanism to evade accountability. Investigations must examine the nature of military orders, the chain of command and the extent to which commanders had knowledge of these practices or failed to prevent them, and hold perpetrators to account.',
          'Targeting rural women for humiliation and moral subjugation, and treating local communities as spoils of war, constitutes an unacceptable assault on human dignity and a grave breach of fundamental principles governing the protection of civilians.',
          'Accordingly, the International Coalition of Human Rights Organizations calls upon the United Nations Human Rights Council and the Independent International Fact-Finding Mission for the Sudan to launch an urgent and independent investigation into this incident. This investigation must encompass the violations committed against the women of Al-Saada Al-Douma, the accountability of the Joint Force and relevant military commanders, and an examination of the role of hate speech and war propaganda in inciting or encouraging such practices.',
          'Furthermore, the Coalition stresses the urgent need to ensure the protection of rural women across Kordofan and Darfur, guarantee the safety and security of victims and witnesses, and hold accountable all individuals found responsible for perpetrating, ordering or concealing these violations.',
          'The dignity of Sudanese women is not a spoil of war, nor may women be reduced to commodities or instrumentalized as weapons to humiliate communities. Any military leadership that permits or condones such practices must be held fully accountable in accordance with international law.',
        ],
        signOff: 'International Coalition of Human Rights Organizations (ICHRO)',
      },
      ar: {
        title: 'التحالف يدين الانتهاكات المُبلَّغ عنها بحق النساء في السعادة الدومة بكردفان',
        speaker: 'التحالف الدولي لمنظمات حقوق الإنسان',
        location: 'بروكسل',
        summary:
          'يدين التحالف الانتهاكات المُبلَّغ عنها بحق النساء في السعادة الدومة بدار حمر في كردفان عقب دخول القوة المشتركة المتحالفة مع القوات المسلحة السودانية، ويدعو مجلس حقوق الإنسان وبعثة تقصي الحقائق إلى تحقيق عاجل.',
        statement: [
          'يدين التحالف الدولي لمنظمات حقوق الإنسان (ICHRO)/المنظمات غير الحكومية بأشد العبارات وأكثرها وضوحًا الانتهاكات المُبلَّغ عنها التي ارتُكبت بحق النساء في قرية السعادة الدومة، الواقعة في منطقة دار حمر بكردفان، عقب دخول عناصر تابعة للقوة المشتركة — المتحالفة مع القوات المسلحة السودانية — إلى القرية.',
          'وقد رافقت هذه الأحداث ممارسات مهينة وادعاءات بالتحرش والابتزاز والاعتداءات الجسيمة على كرامة النساء الريفيات.',
          'ويعرب التحالف عن بالغ استنكاره وإدانته لمقطع فيديو متداول على الإنترنت يتضمن تصريحات منسوبة إلى أحد عناصر القوة المشتركة. وفي المقطع، يدعو المقاتل المقاتلين إلى التوجه إلى القرية بغرض الزواج، متحدثًا عن نسائها بأسلوب مهين ومحقّر يختزل النساء إلى سلع متاحة للمقاتلين تحت إكراه السلاح.',
          'ويؤكد التحالف أن هذه الواقعة لا يمكن اعتبارها تصرفًا فرديًا معزولًا، بل تستوجب التحقيق في البيئة العسكرية والإعلامية التي سمحت بظهور مثل هذا الخطاب.',
          'ويشير التحالف إلى أن هذه الأحداث تثير مخاوف جدية بشأن أثر خطاب الكراهية والتحريض الذي تروّجه بعض المنصات الدعائية الموالية للقوات المسلحة السودانية، والتي تسهم في نزع الإنسانية عن النساء والمجتمعات المحلية، وفي تهيئة مناخ يطبّع الاعتداء عليهم واستغلالهم خلال النزاع المسلح ويبرّرهما.',
          'ويحمّل التحالف القوة المشتركة المسؤولية المباشرة عن أي انتهاكات يثبت ارتكابها من قبل أفرادها، ويؤكد ضرورة مساءلة قيادة القوات المسلحة السودانية عن مسؤوليتها المحتملة، بالنظر إلى التحالف العسكري والتنسيق العملياتي بين الطرفين. ولا يجوز استخدام التشكيلات العسكرية المتحالفة وسيلةً للإفلات من المساءلة. ويجب أن تتناول التحقيقات طبيعة الأوامر العسكرية، وتسلسل القيادة، ومدى علم القادة بهذه الممارسات أو تقصيرهم في منعها، وأن تحاسب الجناة.',
          'إن استهداف النساء الريفيات بالإذلال والإخضاع المعنوي، ومعاملة المجتمعات المحلية بوصفها غنائم حرب، يشكّل اعتداءً غير مقبول على الكرامة الإنسانية وانتهاكًا جسيمًا للمبادئ الأساسية التي تحكم حماية المدنيين.',
          'وبناءً على ذلك، يدعو التحالف الدولي لمنظمات حقوق الإنسان مجلس حقوق الإنسان التابع للأمم المتحدة والبعثة الدولية المستقلة لتقصي الحقائق بشأن السودان إلى فتح تحقيق عاجل ومستقل في هذه الواقعة. ويجب أن يشمل هذا التحقيق الانتهاكات المرتكبة بحق نساء السعادة الدومة، ومساءلة القوة المشتركة والقادة العسكريين المعنيين، وفحص دور خطاب الكراهية والدعاية الحربية في التحريض على مثل هذه الممارسات أو تشجيعها.',
          'كما يشدّد التحالف على الحاجة الملحّة إلى ضمان حماية النساء الريفيات في كردفان ودارفور، وكفالة سلامة الضحايا والشهود وأمنهم، ومحاسبة كل من يثبت مسؤوليته عن ارتكاب هذه الانتهاكات أو الأمر بها أو التستر عليها.',
          'إن كرامة المرأة السودانية ليست غنيمة حرب، ولا يجوز اختزال النساء إلى سلع أو توظيفهن سلاحًا لإذلال المجتمعات. وكل قيادة عسكرية تسمح بمثل هذه الممارسات أو تتغاضى عنها يجب أن تُساءل مساءلة كاملة وفقًا للقانون الدولي.',
        ],
        signOff: 'التحالف الدولي لمنظمات حقوق الإنسان',
      },
      fr: {
        title:
          'La Coalition condamne les violations signalées contre des femmes à Al-Saada Al-Douma, au Kordofan',
        speaker: 'Coalition internationale des organisations de défense des droits de l’homme (ICHRO)',
        location: 'Bruxelles',
        summary:
          "La Coalition condamne les violations signalées contre des femmes à Al-Saada Al-Douma, à Dar Hamar (Kordofan), après l'entrée de la Force conjointe alliée aux FAS, et appelle le Conseil des droits de l'homme et la Mission d'établissement des faits à enquêter d'urgence.",
        statement: [
          "La Coalition internationale des organisations de défense des droits de l'homme (ICHRO)/ONG condamne dans les termes les plus fermes et les plus clairs les violations signalées commises contre des femmes dans le village d'Al-Saada Al-Douma, situé dans la région de Dar Hamar, au Kordofan, à la suite de l'entrée dans le village d'éléments de la Force conjointe, alliée aux Forces armées soudanaises (FAS).",
          "Ces incidents se sont accompagnés de pratiques dégradantes et d'allégations de harcèlement, d'extorsion et de graves atteintes à la dignité des femmes rurales.",
          "La Coalition exprime sa profonde indignation et sa condamnation au sujet d'une vidéo circulant en ligne contenant des propos attribués à un membre de la Force conjointe. Dans cette vidéo, le combattant appelle des combattants à se rendre au village en vue de se marier, en parlant de ses femmes de manière dégradante et humiliante, réduisant les femmes à des marchandises accessibles aux combattants sous la contrainte des armes.",
          "La Coalition souligne que cet incident ne saurait être considéré comme un acte isolé de mauvaise conduite individuelle ; il exige au contraire une enquête sur l'environnement militaire et médiatique qui a permis l'émergence d'un tel discours.",
          "La Coalition relève que ces événements suscitent de graves préoccupations quant à l'impact du discours de haine et de l'incitation propagés par certaines plateformes de propagande favorables aux FAS, qui contribuent à déshumaniser les femmes et les communautés locales et à créer un climat qui banalise et justifie les abus et l'exploitation dont elles font l'objet pendant le conflit armé.",
          "La Coalition tient la Force conjointe directement responsable de toute violation dont la commission par ses membres serait établie et affirme la nécessité de demander des comptes à la direction des Forces armées soudanaises pour sa responsabilité potentielle, compte tenu de l'alliance militaire et de la coordination opérationnelle entre les deux parties. Les formations militaires alliées ne doivent pas servir de moyen d'échapper à la reddition de comptes. Les enquêtes doivent examiner la nature des ordres militaires, la chaîne de commandement et la mesure dans laquelle les commandants avaient connaissance de ces pratiques ou ont manqué de les prévenir, et faire répondre les auteurs de leurs actes.",
          'Prendre pour cible des femmes rurales afin de les humilier et de les soumettre moralement, et traiter les communautés locales comme un butin de guerre, constitue une atteinte inacceptable à la dignité humaine et une violation grave des principes fondamentaux régissant la protection des civils.',
          "En conséquence, la Coalition internationale des organisations de défense des droits de l'homme appelle le Conseil des droits de l'homme des Nations Unies et la Mission internationale indépendante d'établissement des faits pour le Soudan à ouvrir une enquête urgente et indépendante sur cet incident. Cette enquête doit porter sur les violations commises contre les femmes d'Al-Saada Al-Douma, sur la responsabilité de la Force conjointe et des commandants militaires concernés, et examiner le rôle du discours de haine et de la propagande de guerre dans l'incitation à de telles pratiques ou leur encouragement.",
          "En outre, la Coalition souligne l'urgence d'assurer la protection des femmes rurales dans tout le Kordofan et le Darfour, de garantir la sûreté et la sécurité des victimes et des témoins, et de demander des comptes à toutes les personnes reconnues responsables d'avoir commis, ordonné ou dissimulé ces violations.",
          "La dignité des femmes soudanaises n'est pas un butin de guerre, et les femmes ne sauraient être réduites à des marchandises ni instrumentalisées comme des armes pour humilier des communautés. Tout commandement militaire qui permet ou tolère de telles pratiques doit en répondre pleinement conformément au droit international.",
        ],
        signOff: 'Coalition internationale des organisations de défense des droits de l’homme (ICHRO)',
      },
    },
  },
  // A Mail Talks (Daily Mail) report, shared by the Coalition on 5 November 2026 (uploaded
  // 01:09 UTC), that gold from Sudan is helping fund the Sudanese military and Russia's war in
  // Ukraine. Third-party footage, credited; every finding is attributed to the Daily Mail and
  // marked unverified ("according to the report", "has not independently verified", "if
  // confirmed"), in all three languages. Portrait Short: the poster is the 9:16 centre strip
  // of YouTube's pillarboxed thumbnail. The statement is the article
  // statement-sudan-gold-financing-war-november-2026 — change both together. Shipped unlisted
  // (1.0.30) and listed in 1.0.31, once that article was live: the detail page always links to it.
  //  - UNLISTED again on 9 November 2026 at the client's request ("only via YouTube"): the video
  //    stays on the channel, not on the site. The article is back to draft (UNPUBLISH=1).
  {
    slug: 'sudan-gold-russia-war-ukraine-2026',
    youtubeId: 'AbYsmnHQPgA',
    uploadDate: '2026-11-05',
    eventDate: '2026-11-05',
    durationSeconds: 82,
    playlist: 'statements-2026',
    poster: '/media/sudan-gold-russia-war-ukraine-2026/poster.jpg',
    relatedPostSlug: 'statement-sudan-gold-financing-war-november-2026',
    vertical: true,
    published: false,
    i18n: {
      en: {
        title: 'How Sudan’s Gold Is Reported to Fund the Sudanese Military and Russia’s War in Ukraine',
        speaker: 'Mail Talks (Daily Mail)',
        location: 'Geneva',
        summary:
          'A report by Mail Talks (Daily Mail) says gold from Sudan is helping fund the Sudanese military and Russia’s war in Ukraine: around 70 tonnes produced in 2025, of which only about 14 were officially recorded. The Coalition has not independently verified the findings, and calls for transparency on Sudan’s gold revenues and an independent investigation into the trade. Video: Mail Talks (Daily Mail).',
        statement: [
          'The International Coalition of Human Rights Organizations (ICHRO) has taken note of a report by Mail Talks (Daily Mail) on the trade in Sudan’s gold. According to the report, Sudan produced around 70 tonnes of gold in 2025, of which only around 14 tonnes were officially recorded, and gold from Sudan is helping to fund the Sudanese military and Russia’s war in Ukraine.',
          'The Coalition has not independently verified these findings or figures. If confirmed, a gap of this scale would mean that most of the country’s gold leaves through unofficial channels, beyond any public oversight, while Sudan’s civilians endure one of the gravest humanitarian crises in the world.',
          'Revenues from natural resources must serve the people of Sudan. When they are diverted to finance armed conflict, at home or abroad, they prolong wars in which civilians pay the highest price.',
          {
            lead: 'The Coalition calls for:',
            items: [
              'an independent investigation into the reported channels through which Sudan’s gold is exported, and into any role of this trade in financing armed conflict in Sudan and in Ukraine;',
              'full transparency from the Sudanese authorities on gold production, exports and the use of the revenues;',
              'rigorous due diligence by refiners, traders and importing states, so that gold financing armed conflict does not enter international markets;',
              'accountability for any violations of international law, including applicable sanctions, by any party involved.',
            ],
          },
          'The Coalition urges the United Nations, the African Union and the European Union to examine these reports, and reaffirms that the wealth of Sudan belongs to its people, not to the war.',
        ],
        signOff: 'International Coalition of Human Rights Organizations (ICHRO)',
      },
      ar: {
        title: 'كيف يُقال إن ذهب السودان يموّل الجيش السوداني والحرب الروسية في أوكرانيا',
        speaker: 'Mail Talks (ديلي ميل)',
        location: 'جنيف',
        summary:
          'يفيد تقرير لمنصة Mail Talks التابعة لصحيفة ديلي ميل بأن الذهب السوداني يُسهم في تمويل الجيش السوداني والحرب الروسية في أوكرانيا، إذ أُنتج نحو 70 طنًا في عام 2025 لم يُسجَّل منها رسميًا سوى نحو 14 طنًا. ولم يتحقق التحالف بشكل مستقل من هذه النتائج، ويطالب بالشفافية بشأن عائدات الذهب السوداني وبتحقيق مستقل في هذه التجارة. الفيديو: Mail Talks (ديلي ميل).',
        statement: [
          'اطّلع التحالف الدولي لمنظمات حقوق الإنسان على تقرير نشرته منصة Mail Talks التابعة لصحيفة ديلي ميل بشأن تجارة الذهب السوداني. ووفق التقرير، أنتج السودان نحو 70 طنًا من الذهب في عام 2025، لم يُسجَّل منها رسميًا سوى نحو 14 طنًا، ويُسهم الذهب السوداني في تمويل الجيش السوداني والحرب الروسية في أوكرانيا.',
          'ولم يتحقق التحالف بشكل مستقل من هذه النتائج أو الأرقام. وإذا ثبتت، فإن فجوة بهذا الحجم تعني أن معظم ذهب البلاد يغادرها عبر قنوات غير رسمية بعيدًا عن أي رقابة عامة، في وقت يعاني فيه المدنيون في السودان واحدة من أشد الأزمات الإنسانية في العالم.',
          'إن عائدات الموارد الطبيعية يجب أن تخدم شعب السودان، وحين تُحوَّل إلى تمويل النزاعات المسلحة، في الداخل أو في الخارج، فإنها تُطيل أمد حروب يدفع المدنيون ثمنها الأكبر.',
          {
            lead: 'ويطالب التحالف بما يلي:',
            items: [
              'إجراء تحقيق مستقل في القنوات المُبلَّغ عنها لتصدير الذهب السوداني، وفي أي دور لهذه التجارة في تمويل النزاع المسلح في السودان وفي أوكرانيا؛',
              'الشفافية الكاملة من جانب السلطات السودانية بشأن إنتاج الذهب وصادراته وأوجه إنفاق عائداته؛',
              'بذل العناية الواجبة الصارمة من جانب المصافي والتجار والدول المستوردة، حتى لا يدخل الذهب الذي يموّل النزاعات المسلحة إلى الأسواق الدولية؛',
              'محاسبة أي طرف متورط في انتهاكات للقانون الدولي، بما في ذلك العقوبات المعمول بها.',
            ],
          },
          'ويحثّ التحالف الأمم المتحدة والاتحاد الأفريقي والاتحاد الأوروبي على النظر في هذه التقارير، ويؤكد أن ثروات السودان ملك لشعبه، لا للحرب.',
        ],
        signOff: 'التحالف الدولي لمنظمات حقوق الإنسان',
      },
      fr: {
        title: 'Comment l’or soudanais financerait l’armée soudanaise et la guerre de la Russie en Ukraine',
        speaker: 'Mail Talks (Daily Mail)',
        location: 'Genève',
        summary:
          'Selon un reportage de Mail Talks (Daily Mail), l’or soudanais contribue à financer l’armée soudanaise et la guerre de la Russie en Ukraine : environ 70 tonnes produites en 2025, dont 14 seulement enregistrées officiellement. La Coalition n’a pas vérifié ces conclusions de manière indépendante et demande la transparence sur les revenus de l’or soudanais ainsi qu’une enquête indépendante sur ce commerce. Vidéo : Mail Talks (Daily Mail).',
        statement: [
          'La Coalition internationale des organisations de défense des droits de l’homme (ICHRO) a pris connaissance d’un reportage de Mail Talks (Daily Mail) sur le commerce de l’or soudanais. Selon ce reportage, le Soudan a produit environ 70 tonnes d’or en 2025, dont seulement 14 tonnes environ ont été officiellement enregistrées, et l’or soudanais contribue à financer l’armée soudanaise ainsi que la guerre de la Russie en Ukraine.',
          'La Coalition n’a pas vérifié ces conclusions ni ces chiffres de manière indépendante. S’il était confirmé, un écart de cette ampleur signifierait que la majeure partie de l’or du pays le quitte par des circuits non officiels, hors de tout contrôle public, alors que les civils soudanais subissent l’une des crises humanitaires les plus graves au monde.',
          'Les revenus des ressources naturelles doivent servir le peuple soudanais. Lorsqu’ils sont détournés pour financer des conflits armés, sur le territoire national ou à l’étranger, ils prolongent des guerres dont les civils paient le prix le plus lourd.',
          {
            lead: 'La Coalition demande :',
            items: [
              'une enquête indépendante sur les filières signalées d’exportation de l’or soudanais et sur tout rôle de ce commerce dans le financement des conflits armés au Soudan et en Ukraine ;',
              'une transparence totale des autorités soudanaises sur la production d’or, les exportations et l’utilisation des revenus ;',
              'un devoir de diligence rigoureux de la part des affineurs, des négociants et des États importateurs, afin que l’or qui finance des conflits armés n’entre pas sur les marchés internationaux ;',
              'l’établissement des responsabilités pour toute violation du droit international, y compris des sanctions applicables, par toute partie impliquée.',
            ],
          },
          'La Coalition exhorte les Nations unies, l’Union africaine et l’Union européenne à examiner ces informations, et réaffirme que les richesses du Soudan appartiennent à son peuple, et non à la guerre.',
        ],
        signOff: 'Coalition internationale des organisations de défense des droits de l’homme (ICHRO)',
      },
    },
  },
  // Footage received by the Coalition that appears to show a Sudanese Armed Forces soldier
  // fighting alongside Russian forces in Ukraine. Uploaded 4 November 2026; the filming date and
  // place are unknown and unverified, so eventDate is the upload date. The source is portrait
  // (360×640) but over three minutes, so YouTube files it as a video, not a Short, and generates
  // only a letterboxed 4:3 hqdefault: the poster is that frame's sharp 9:16 centre strip,
  // upscaled to 720px wide so the variant pipeline produces a srcset.
  //  - HEDGES, load-bearing — keep them in any edit: "appears to show", "identified as",
  //    "according to the information received", "has not independently verified". Carried into
  //    AR (يبدو أنه يُظهر / يُعرَّف بأنه / وفق المعلومات الواردة / لم يتحقق التحالف بشكل مستقل) and FR
  //    (semble montrer / présenté comme / selon les informations reçues / n’a pas vérifié de
  //    manière indépendante). The Hajanah (Camel Corps) unit in El Obeid is named only as reported.
  //  - The statement was drafted from the Coalition's YouTube description. The third and closing
  //    paragraphs and the four demands are added text, approved by the client on 4 November 2026.
  //    Geneva dateline at the client's choice.
  //  - Shipped unlisted (1.0.26) and listed in 1.0.27, once the related article was live: the
  //    detail page always links to it.
  //  - The dated update paragraph (5 November 2026) reports a message attributed to the man,
  //    unverified, including his claim that Sudanese Embassy staff in Moscow helped recruit him.
  //    It mirrors the article's update; see the seed's header for what was left out and why.
  {
    slug: 'sudanese-soldier-russian-forces-ukraine-2026',
    youtubeId: 'tAwyoJdM6c0',
    uploadDate: '2026-11-04',
    eventDate: '2026-11-04',
    durationSeconds: 414,
    playlist: 'statements-2026',
    poster: '/media/sudanese-soldier-russian-forces-ukraine-2026/poster.jpg',
    relatedPostSlug: 'statement-sudanese-soldier-russian-forces-ukraine-november-2026',
    vertical: true,
    i18n: {
      en: {
        title:
          'ICHRO Calls for an Independent Investigation into the Reported Recruitment of Sudanese Fighters into the War in Ukraine',
        speaker: 'International Coalition of Human Rights Organizations (ICHRO)',
        location: 'Geneva',
        summary:
          'A video received by the International Coalition of Human Rights Organizations (ICHRO) appears to show a man identified as a soldier of the Sudanese Armed Forces fighting alongside Russian military forces in Ukraine. The Coalition has not independently verified the identity of the person shown, his unit, or the date and place of filming, and calls for an independent investigation into the reported recruitment of Sudanese fighters into the war in Ukraine. Footage received by the Coalition.',
        statement: [
          'The International Coalition of Human Rights Organizations (ICHRO) has received a video that appears to show a man in military uniform, identified as a soldier of the Sudanese Armed Forces affiliated with the Hajanah (Camel Corps) unit in El Obeid, fighting alongside Russian military forces in Ukraine.',
          'According to the information received by the Coalition, these operations target civilians in Ukraine. The Coalition has not independently verified the identity of the person shown, his unit, or the date and place of filming.',
          'If confirmed, the involvement of Sudanese soldiers in a foreign armed conflict would raise serious concerns under international humanitarian law and international human rights law. It is all the more grave while Sudan’s own civilians endure a devastating war.',
          {
            lead: 'The Coalition calls for:',
            items: [
              'an independent investigation into the reported recruitment and deployment of Sudanese fighters to the war in Ukraine, including the channels and parties involved;',
              'full transparency from the Sudanese authorities on whether any members of their armed forces are serving in a foreign conflict;',
              'accountability for any violations committed against civilians, whoever the perpetrators;',
              'protection for any Sudanese nationals who may have been recruited through deception or coercion.',
            ],
          },
          'The Coalition urges the United Nations, the African Union and the European Union to examine these reports without delay. Civilians, in Ukraine and in Sudan alike, must never be targeted.',
          'Update, 5 November 2026. Following publication, the Coalition received a message attributed to the man shown in the video. In it, he states that he belongs to the Hajanah unit in El Obeid and that he was recruited into the Russian armed forces with the assistance of staff at the Embassy of Sudan in Moscow. The Coalition has not verified this message or its claims. The Coalition calls for the independent investigation to examine any role that Sudanese diplomatic personnel may have played in the recruitment of Sudanese nationals into foreign armed forces.',
        ],
        signOff: 'International Coalition of Human Rights Organizations (ICHRO)',
      },
      ar: {
        title:
          'التحالف الدولي لمنظمات حقوق الإنسان يطالب بتحقيق مستقل في التقارير عن تجنيد مقاتلين سودانيين في الحرب في أوكرانيا',
        speaker: 'التحالف الدولي لمنظمات حقوق الإنسان',
        location: 'جنيف',
        summary:
          'تلقّى التحالف الدولي لمنظمات حقوق الإنسان مقطع فيديو يبدو أنه يُظهر رجلًا يُعرَّف بأنه جندي في القوات المسلحة السودانية يقاتل إلى جانب القوات العسكرية الروسية في أوكرانيا. ولم يتحقق التحالف بشكل مستقل من هوية الشخص الظاهر في المقطع أو وحدته أو تاريخ التصوير ومكانه، ويطالب بإجراء تحقيق مستقل في التقارير عن تجنيد مقاتلين سودانيين في الحرب في أوكرانيا. لقطات وردت إلى التحالف.',
        statement: [
          'تلقّى التحالف الدولي لمنظمات حقوق الإنسان مقطع فيديو يبدو أنه يُظهر رجلًا بزي عسكري، يُعرَّف بأنه جندي في القوات المسلحة السودانية تابع لوحدة الهجانة في مدينة الأبيض، يقاتل إلى جانب القوات العسكرية الروسية في أوكرانيا.',
          'ووفق المعلومات الواردة إلى التحالف، تستهدف هذه العمليات مدنيين في أوكرانيا. ولم يتحقق التحالف بشكل مستقل من هوية الشخص الظاهر في المقطع، أو من وحدته، أو من تاريخ التصوير ومكانه.',
          'وإذا ثبتت مشاركة جنود سودانيين في نزاع مسلح خارجي، فإن ذلك يثير مخاوف جدية بموجب القانون الدولي الإنساني والقانون الدولي لحقوق الإنسان، ويزداد الأمر خطورة في وقت يعاني فيه المدنيون في السودان ويلات حرب مدمّرة.',
          {
            lead: 'ويطالب التحالف بما يلي:',
            items: [
              'إجراء تحقيق مستقل في التقارير عن تجنيد مقاتلين سودانيين ونشرهم في الحرب في أوكرانيا، بما في ذلك القنوات والأطراف المتورطة؛',
              'الشفافية الكاملة من جانب السلطات السودانية بشأن ما إذا كان أيٌّ من أفراد قواتها المسلحة يقاتل في نزاع خارجي؛',
              'محاسبة مرتكبي أي انتهاكات بحق المدنيين، أيًّا كانوا؛',
              'حماية أي مواطنين سودانيين ربما جرى تجنيدهم عن طريق الخداع أو الإكراه.',
            ],
          },
          'ويحثّ التحالف الأمم المتحدة والاتحاد الأفريقي والاتحاد الأوروبي على النظر في هذه التقارير دون تأخير. ويجب ألّا يكون المدنيون هدفًا أبدًا، في أوكرانيا كما في السودان.',
          'تحديث، 5 نوفمبر 2026. بعد النشر، تلقّى التحالف رسالة منسوبة إلى الرجل الظاهر في المقطع، يذكر فيها أنه ينتمي إلى وحدة الهجانة في مدينة الأبيض، وأنه جُنِّد في القوات المسلحة الروسية بمساعدة موظفين في سفارة السودان في موسكو. ولم يتحقق التحالف من هذه الرسالة أو مما ورد فيها. ويطالب التحالف بأن يشمل التحقيق المستقل أي دور قد يكون اضطلع به موظفون دبلوماسيون سودانيون في تجنيد مواطنين سودانيين في قوات مسلحة أجنبية.',
        ],
        signOff: 'التحالف الدولي لمنظمات حقوق الإنسان',
      },
      fr: {
        title:
          'L’ICHRO demande une enquête indépendante sur le recrutement signalé de combattants soudanais dans la guerre en Ukraine',
        speaker: 'Coalition internationale des organisations de défense des droits de l’homme (ICHRO)',
        location: 'Genève',
        summary:
          'La Coalition internationale des organisations de défense des droits de l’homme (ICHRO) a reçu une vidéo qui semble montrer un homme présenté comme un soldat des Forces armées soudanaises combattant aux côtés des forces militaires russes en Ukraine. La Coalition n’a pas vérifié de manière indépendante l’identité de la personne filmée, son unité, ni la date et le lieu du tournage, et demande une enquête indépendante sur le recrutement signalé de combattants soudanais dans la guerre en Ukraine. Images reçues par la Coalition.',
        statement: [
          'La Coalition internationale des organisations de défense des droits de l’homme (ICHRO) a reçu une vidéo qui semble montrer un homme en uniforme militaire, présenté comme un soldat des Forces armées soudanaises rattaché à l’unité Hajanah (corps des méharistes) d’El-Obeid, combattant aux côtés des forces militaires russes en Ukraine.',
          'Selon les informations reçues par la Coalition, ces opérations visent des civils en Ukraine. La Coalition n’a pas vérifié de manière indépendante l’identité de la personne filmée, son unité, ni la date et le lieu du tournage.',
          'Si elle était confirmée, la participation de soldats soudanais à un conflit armé étranger soulèverait de graves préoccupations au regard du droit international humanitaire et du droit international des droits de l’homme. Elle serait d’autant plus grave que les civils soudanais subissent eux-mêmes une guerre dévastatrice.',
          {
            lead: 'La Coalition demande :',
            items: [
              'une enquête indépendante sur le recrutement et le déploiement signalés de combattants soudanais dans la guerre en Ukraine, y compris sur les filières et les parties impliquées ;',
              'une transparence totale des autorités soudanaises sur la présence éventuelle de membres de leurs forces armées dans un conflit étranger ;',
              'l’établissement des responsabilités pour toute violation commise contre des civils, quels qu’en soient les auteurs ;',
              'la protection de tout ressortissant soudanais qui aurait pu être recruté par la tromperie ou la contrainte.',
            ],
          },
          'La Coalition exhorte les Nations unies, l’Union africaine et l’Union européenne à examiner ces informations sans délai. Les civils, en Ukraine comme au Soudan, ne doivent jamais être pris pour cible.',
          'Mise à jour, 5 novembre 2026. Après la publication, la Coalition a reçu un message attribué à l’homme filmé. Il y affirme appartenir à l’unité Hajanah d’El-Obeid et avoir été recruté dans les forces armées russes avec l’aide de membres du personnel de l’ambassade du Soudan à Moscou. La Coalition n’a pas vérifié ce message ni ses affirmations. Elle demande que l’enquête indépendante examine le rôle que des membres du personnel diplomatique soudanais auraient pu jouer dans le recrutement de ressortissants soudanais au sein de forces armées étrangères.',
        ],
        signOff: 'Coalition internationale des organisations de défense des droits de l’homme (ICHRO)',
      },
    },
  },
  // Andy Vermaut's appeal on the North Wadi airstrike, a Short uploaded 14 October 2026. The
  // recording date is not stated, so eventDate is the upload date. His title here is the one
  // the client supplied for this video (member of the Coalition, Ambassador of the European
  // Climate Pact); the Geneva-panel entries below keep the affiliation he gave there. The
  // client's note says "Egyptian army" and the copy follows it in all three languages (the
  // statement article says "air force"), attributed to the Coalition. Arabic name آندي فيرمو, as on the
  // Geneva entries. No location: the client gave none.
  {
    slug: 'andy-vermaut-north-wadi-petition-2026',
    youtubeId: 'IIo3d_Cz5Y4',
    uploadDate: '2026-10-14',
    eventDate: '2026-10-14',
    durationSeconds: 175,
    playlist: 'statements-2026',
    poster: '/media/andy-vermaut-north-wadi-petition-2026/poster.jpg',
    relatedPostSlug: 'condemnation-airstrike-miners-north-wadi-october-2026',
    vertical: true,
    i18n: {
      en: {
        title: 'Andy Vermaut Calls for Justice for the Sudanese Miners Killed in North Wadi',
        speaker:
          'Andy Vermaut · Member, International Coalition of Human Rights Organizations; Ambassador of the European Climate Pact',
        summary:
          'Andy Vermaut speaks on the airstrike of 10 October 2026 that killed Sudanese miners in the North Wadi region, which the Coalition attributes to the Egyptian army. He calls on human rights organisations, African organisations in particular, to sign the Coalition’s joint petition for truth, justice and accountability for the civilian victims and their families.',
      },
      ar: {
        title: 'آندي فيرمو يطالب بالعدالة للمعدّنين السودانيين الذين قُتلوا في وادي الشمال',
        speaker: 'آندي فيرمو · عضو التحالف الدولي لمنظمات حقوق الإنسان، وسفير الميثاق الأوروبي للمناخ',
        summary:
          'يتحدث آندي فيرمو عن الغارة الجوية التي استهدفت المعدّنين السودانيين في منطقة وادي الشمال في 10 أكتوبر 2026، والتي يحمّل التحالف الجيش المصري مسؤوليتها. ويدعو منظمات حقوق الإنسان، ولا سيما المنظمات الأفريقية، إلى التوقيع على العريضة المشتركة للتحالف من أجل الحقيقة والعدالة والمساءلة للضحايا المدنيين وأسرهم.',
      },
      fr: {
        title: 'Andy Vermaut demande justice pour les mineurs soudanais tués à North Wadi',
        speaker:
          'Andy Vermaut · membre de la Coalition internationale des organisations de défense des droits de l’homme ; ambassadeur du Pacte européen pour le climat',
        summary:
          'Andy Vermaut revient sur la frappe aérienne du 10 octobre 2026 qui a tué des mineurs soudanais dans la région de North Wadi, et que la Coalition attribue à l’armée égyptienne. Il appelle les organisations de défense des droits humains, en particulier africaines, à signer la pétition commune de la Coalition pour la vérité, la justice et l’établissement des responsabilités en faveur des victimes civiles et de leurs familles.',
      },
    },
  },
  // Statement of condemnation, Brussels, 12 October 2026: the airstrike of 10 October on
  // Sudanese miners in the North Wadi region. A Short, so `vertical`. The filming date is not
  // known, so eventDate is the statement's date rather than the strike's. The attribution to
  // the Egyptian air force is the Coalition's own, worded as such, and was approved for
  // publication by the client on 14 October 2026. The poster is YouTube's portrait `oar2`
  // frame (the standard thumbnails for a Short are letterboxed 4:3), upscaled to 720px wide
  // so the variant pipeline produces a srcset.
  {
    slug: 'sudan-miners-airstrike-north-wadi-2026',
    youtubeId: 'nOMTA-D4szk',
    uploadDate: '2026-10-14',
    eventDate: '2026-10-12',
    durationSeconds: 104,
    playlist: 'statements-2026',
    poster: '/media/sudan-miners-airstrike-north-wadi-2026/poster.jpg',
    relatedPostSlug: 'condemnation-airstrike-miners-north-wadi-october-2026',
    vertical: true,
    i18n: {
      en: {
        title: 'ICHRO Condemns the Airstrike on Sudanese Miners in North Wadi',
        speaker: 'International Coalition of Human Rights Organizations (ICHRO)',
        location: 'Brussels',
        summary:
          'The International Coalition of Human Rights Organizations (ICHRO) condemns the airstrike of 10 October 2026 on Sudanese miners in the North Wadi region, which according to information received by the Coalition killed more than one hundred civilians. The Coalition attributes the attack to the Egyptian air force and calls for an urgent, independent international investigation, accountability and justice for the victims’ families. Footage received by the Coalition.',
        statement: [
          'The International Coalition of Human Rights Organizations (ICHRO) strongly condemns the airstrike that targeted Sudanese miners in the North Wadi region on 10 October 2026.',
          'According to information received by the Coalition, more than one hundred civilians were killed. They were working to earn a living. They leave behind bereaved families, and many of the injured are in urgent need of medical care.',
          'The Coalition attributes the attack to the Egyptian air force, which struck the site inside Sudanese territory. Targeting civilians is a grave violation of international humanitarian law. Allegations of mining or smuggling can never justify bombarding civilians or stripping them of the protection the law guarantees.',
          {
            lead: 'The Coalition calls for:',
            items: [
              'an urgent, independent international investigation to establish responsibility, document the casualties and preserve evidence;',
              'accountability for those responsible, and justice for the victims’ families;',
              'protection for witnesses, and unimpeded access for investigators and relief teams;',
              'prompt medical treatment for the injured.',
            ],
          },
          'The Coalition urges the United Nations, the African Union, the European Union and international human rights organisations to act without delay: to condemn the targeting of civilians, to press for an end to these attacks and to guarantee that they are not repeated. It invites human rights organisations to join a joint petition for truth, justice and accountability, and to carry the voices of the victims’ families to the international community.',
          'The killing of civilians can never be justified, nor treated as a passing news item. The victims and their families have a right to truth and redress, and the international community must act.',
        ],
        signOff: 'International Coalition of Human Rights Organizations (ICHRO)',
      },
      ar: {
        title:
          'التحالف الدولي لمنظمات حقوق الإنسان يدين الغارة الجوية على المعدّنين السودانيين في منطقة وادي الشمال',
        speaker: 'التحالف الدولي لمنظمات حقوق الإنسان',
        location: 'بروكسل',
        summary:
          'يدين التحالف الدولي لمنظمات حقوق الإنسان الغارة الجوية التي استهدفت المعدّنين السودانيين في منطقة وادي الشمال في 10 أكتوبر 2026، والتي أودت، وفق المعلومات الواردة إلى التحالف، بحياة أكثر من مئة مدني. ويحمّل التحالف سلاح الجو المصري مسؤولية الهجوم، ويطالب بتحقيق دولي مستقل وعاجل، وبالمساءلة وإنصاف أسر الضحايا. لقطات وردت إلى التحالف.',
        statement: [
          'يدين التحالف الدولي لمنظمات حقوق الإنسان بشدة الغارة الجوية التي استهدفت المعدّنين السودانيين في منطقة وادي الشمال في 10 أكتوبر 2026.',
          'ووفق المعلومات الواردة إلى التحالف، تجاوز عدد القتلى مئة مدني كانوا يعملون لكسب أرزاقهم، وخلّفوا وراءهم أسرًا مكلومة وجرحى في حاجة ماسّة إلى الرعاية الطبية.',
          'ويحمّل التحالف سلاح الجو المصري مسؤولية الهجوم، إذ قصف الموقع داخل الأراضي السودانية. إن استهداف المدنيين انتهاك جسيم لقواعد القانون الدولي الإنساني، ولا يمكن لادعاءات التعدين أو التهريب أن تبرّر قصف المدنيين أو حرمانهم من الحماية التي يكفلها القانون.',
          {
            lead: 'ويطالب التحالف بما يلي:',
            items: [
              'إجراء تحقيق دولي مستقل وعاجل لتحديد المسؤوليات وتوثيق أعداد الضحايا وحفظ الأدلة؛',
              'محاسبة المسؤولين وتحقيق العدالة لأسر الضحايا؛',
              'حماية الشهود، وتيسير وصول فرق التحقيق والإغاثة دون عوائق؛',
              'تقديم العلاج الطبي العاجل للجرحى.',
            ],
          },
          'ويحثّ التحالف الأمم المتحدة والاتحاد الأفريقي والاتحاد الأوروبي والمنظمات الدولية لحقوق الإنسان على التحرك الفوري لإدانة استهداف المدنيين، والضغط لوقف هذه الهجمات، وضمان عدم تكرارها. كما يدعو منظمات حقوق الإنسان إلى الانضمام إلى عريضة مشتركة تطالب بالحقيقة والعدالة والمساءلة، وإلى إيصال أصوات أسر الضحايا إلى المجتمع الدولي.',
          'إن قتل المدنيين لا يمكن تبريره، ولا التعامل معه كخبر عابر. للضحايا وأسرهم الحق في الحقيقة والإنصاف، وعلى المجتمع الدولي أن يتحرك.',
        ],
        signOff: 'التحالف الدولي لمنظمات حقوق الإنسان',
      },
      fr: {
        title:
          'L’ICHRO condamne la frappe aérienne contre des mineurs soudanais dans la région de North Wadi',
        speaker: 'Coalition internationale des organisations de défense des droits de l’homme (ICHRO)',
        location: 'Bruxelles',
        summary:
          'La Coalition internationale des organisations de défense des droits de l’homme (ICHRO) condamne la frappe aérienne du 10 octobre 2026 contre des mineurs soudanais dans la région de North Wadi, qui, selon les informations reçues par la Coalition, a tué plus de cent civils. La Coalition attribue l’attaque à l’armée de l’air égyptienne et demande une enquête internationale indépendante et urgente, l’établissement des responsabilités et la justice pour les familles des victimes. Images reçues par la Coalition.',
        statement: [
          'La Coalition internationale des organisations de défense des droits de l’homme (ICHRO) condamne fermement la frappe aérienne qui a visé des mineurs soudanais dans la région de North Wadi le 10 octobre 2026.',
          'Selon les informations reçues par la Coalition, plus de cent civils ont été tués. Ils travaillaient pour gagner leur vie. Ils laissent derrière eux des familles endeuillées, et de nombreux blessés ont un besoin urgent de soins médicaux.',
          'La Coalition attribue l’attaque à l’armée de l’air égyptienne, qui a frappé le site en territoire soudanais. Prendre des civils pour cible constitue une violation grave du droit international humanitaire. Des allégations d’activité minière ou de contrebande ne sauraient en aucun cas justifier le bombardement de civils ni les priver de la protection que leur garantit le droit.',
          {
            lead: 'La Coalition demande :',
            items: [
              'une enquête internationale indépendante et urgente pour établir les responsabilités, recenser les victimes et préserver les preuves ;',
              'que les responsables rendent des comptes, et que justice soit rendue aux familles des victimes ;',
              'la protection des témoins et un accès sans entrave pour les équipes d’enquête et de secours ;',
              'une prise en charge médicale rapide des blessés.',
            ],
          },
          'La Coalition exhorte les Nations unies, l’Union africaine, l’Union européenne et les organisations internationales de défense des droits humains à agir sans délai : condamner les attaques contre les civils, obtenir leur arrêt et garantir qu’elles ne se reproduiront pas. Elle invite les organisations de défense des droits humains à se joindre à une pétition commune pour la vérité, la justice et l’établissement des responsabilités, et à porter la voix des familles des victimes auprès de la communauté internationale.',
          'Le meurtre de civils ne peut être ni justifié ni traité comme un simple fait divers. Les victimes et leurs familles ont droit à la vérité et à réparation, et la communauté internationale doit agir.',
        ],
        signOff: 'Coalition internationale des organisations de défense des droits de l’homme (ICHRO)',
      },
    },
  },
  {
    slug: 'panel-final-statements-geneva-2026',
    youtubeId: 'KzzbAruFHWk',
    uploadDate: '2026-08-30',
    eventDate: '2026-08-25',
    durationSeconds: 292,
    playlist: 'geneva-panel-2026',
    poster: '/media/panel-final-statements-geneva-2026/poster.jpg',
    relatedPostSlug: 'civil-society-panel-women-sudan-geneva-august-2026',
    published: false,
    i18n: {
      en: {
        title: 'Final Statements: Justice, War Crimes and Women in Sudan',
        speaker: 'Closing remarks · Club Suisse de la Presse, Geneva',
        location: 'Geneva',
        summary:
          'Closing remarks and debate from the international civil society panel on women’s condition and violence in wartime, with concluding statements by Manel Msalmi, Abdelrahim Grein, Dr Mohamed Ali, Andy Vermaut and Elisabeth Saba. The speakers called for immediate international intervention, protection of journalists and civilians, ICC prosecution without immunity, and an urgent ceasefire.',
      },
      ar: {
        title: 'البيانات الختامية: العدالة وجرائم الحرب والنساء في السودان',
        speaker: 'الكلمات الختامية · النادي السويسري للصحافة، جنيف',
        location: 'جنيف',
        summary:
          'الملاحظات الختامية والنقاش في ندوة المجتمع المدني الدولية حول أوضاع النساء والعنف في زمن الحرب، مع كلمات ختامية لمنال مسلمي وعبد الرحيم قرين والدكتور محمد علي وآندي فيرمو وإليزابيث سابا. دعا المتحدثون إلى تدخل دولي فوري، وحماية الصحفيين والمدنيين، وملاحقة الجناة أمام المحكمة الجنائية الدولية دون حصانة، ووقف عاجل لإطلاق النار.',
      },
      fr: {
        title: 'Déclarations finales : justice, crimes de guerre et femmes au Soudan',
        speaker: 'Remarques de clôture · Club Suisse de la Presse, Genève',
        location: 'Genève',
        summary:
          'Remarques de clôture et débat du panel international de la société civile sur la condition des femmes et les violences en temps de guerre, avec les déclarations finales de Manel Msalmi, Abdelrahim Grein, du Dr Mohamed Ali, d’Andy Vermaut et d’Elisabeth Saba. Les intervenants ont appelé à une intervention internationale immédiate, à la protection des journalistes et des civils, à des poursuites devant la CPI sans immunité et à un cessez-le-feu urgent.',
      },
    },
  },
  {
    slug: 'abdelrahim-grein-icc-accountability-geneva-2026',
    youtubeId: 'dPDFlbBOr-I',
    uploadDate: '2026-08-29',
    eventDate: '2026-08-25',
    durationSeconds: 856,
    playlist: 'geneva-panel-2026',
    poster: '/media/abdelrahim-grein-icc-accountability-geneva-2026/poster.jpg',
    relatedPostSlug: 'civil-society-panel-women-sudan-geneva-august-2026',
    published: false,
    i18n: {
      en: {
        title: 'Violations Against Women and ICC Accountability in Sudan',
        speaker: 'Abdelrahim Grein · International Coalition of Human Rights Organizations',
        location: 'Geneva',
        summary:
          'Evidence of systematic human rights abuses in Sudan, with a call for an independent OPCW investigation, an ICC referral without immunity, the protection of civilians, and the direct inclusion of Sudanese women in every peace process.',
      },
      ar: {
        title: 'الانتهاكات ضد النساء والمساءلة أمام المحكمة الجنائية الدولية في السودان',
        speaker: 'عبد الرحيم قرين · التحالف الدولي لمنظمات حقوق الإنسان',
        location: 'جنيف',
        summary:
          'عرض لأدلة على انتهاكات منهجية لحقوق الإنسان في السودان، مع الدعوة إلى تحقيق مستقل تجريه منظمة حظر الأسلحة الكيميائية، وإحالة إلى المحكمة الجنائية الدولية دون حصانة، وحماية المدنيين، وإشراك النساء السودانيات إشراكًا مباشرًا في كل مسارات السلام.',
      },
      fr: {
        title: 'Violations contre les femmes et responsabilité devant la CPI au Soudan',
        speaker:
          'Abdelrahim Grein · Coalition internationale des organisations de défense des droits de l’homme',
        location: 'Genève',
        summary:
          'Présentation de preuves de violations systématiques des droits humains au Soudan, avec un appel à une enquête indépendante de l’OIAC, à une saisine de la CPI sans immunité, à la protection des civils et à l’inclusion directe des femmes soudanaises dans tous les processus de paix.',
      },
    },
  },
  {
    slug: 'hiba-elwassilla-women-families-geneva-2026',
    youtubeId: '3WrVShqYa9Q',
    uploadDate: '2026-08-29',
    eventDate: '2026-08-25',
    durationSeconds: 589,
    playlist: 'geneva-panel-2026',
    poster: '/media/hiba-elwassilla-women-families-geneva-2026/poster.jpg',
    relatedPostSlug: 'civil-society-panel-women-sudan-geneva-august-2026',
    published: false,
    i18n: {
      en: {
        title: 'The Impact of the Sudan Conflict on Women and Families',
        speaker: 'Hiba Elwassilla · International Coalition of Human Rights Organizations',
        location: 'Geneva',
        summary:
          'The disproportionate toll of the conflict on Sudanese women and children — gender-based violence, the loss of healthcare and education, and widespread displacement — with a call for immediate international action and accountability before the ICC.',
      },
      ar: {
        title: 'أثر النزاع في السودان على النساء والأسر',
        speaker: 'هبة الوصيلة · التحالف الدولي لمنظمات حقوق الإنسان',
        location: 'جنيف',
        summary:
          'الأثر غير المتناسب للنزاع على النساء والأطفال في السودان — من العنف القائم على النوع الاجتماعي، وفقدان الرعاية الصحية والتعليم، والنزوح الواسع — مع الدعوة إلى تحرك دولي فوري ومساءلة أمام المحكمة الجنائية الدولية.',
      },
      fr: {
        title: 'L’impact du conflit soudanais sur les femmes et les familles',
        speaker:
          'Hiba Elwassilla · Coalition internationale des organisations de défense des droits de l’homme',
        location: 'Genève',
        summary:
          'Le poids disproportionné du conflit sur les femmes et les enfants soudanais — violences fondées sur le genre, perte de l’accès aux soins et à l’éducation, déplacements massifs — avec un appel à une action internationale immédiate et à une responsabilité devant la CPI.',
      },
    },
  },
  {
    slug: 'andy-vermaut-icc-referral-geneva-2026',
    youtubeId: 'wORgNBFvnIs',
    uploadDate: '2026-08-29',
    eventDate: '2026-08-25',
    durationSeconds: 817,
    playlist: 'geneva-panel-2026',
    poster: '/media/andy-vermaut-icc-referral-geneva-2026/poster.jpg',
    relatedPostSlug: 'civil-society-panel-women-sudan-geneva-august-2026',
    published: false,
    i18n: {
      en: {
        title: 'Justice, ICC Referral and the Sudan Conflict',
        speaker: 'Andy Vermaut · Post Versa and EADM',
        location: 'Geneva',
        summary:
          'Systematic violations against civilians and women in Sudan, and the case for accountability through an ICC referral, an independent OPCW investigation, and the protection of essential infrastructure.',
      },
      ar: {
        title: 'العدالة والإحالة إلى المحكمة الجنائية الدولية والنزاع في السودان',
        speaker: 'آندي فيرمو · بوست فيرسا والرابطة الأوروبية للدفاع عن الأقليات',
        location: 'جنيف',
        summary:
          'الانتهاكات المنهجية ضد المدنيين والنساء في السودان، والحجة لصالح المساءلة عبر الإحالة إلى المحكمة الجنائية الدولية، وتحقيق مستقل تجريه منظمة حظر الأسلحة الكيميائية، وحماية البنية التحتية الأساسية.',
      },
      fr: {
        title: 'Justice, saisine de la CPI et conflit soudanais',
        speaker: 'Andy Vermaut · Post Versa et EADM',
        location: 'Genève',
        summary:
          'Les violations systématiques contre les civils et les femmes au Soudan, et les arguments en faveur d’une responsabilité par la saisine de la CPI, une enquête indépendante de l’OIAC et la protection des infrastructures essentielles.',
      },
    },
  },
  {
    slug: 'ramon-rahangmetan-gender-based-violence-geneva-2026',
    youtubeId: 's6zmoXIVuhI',
    uploadDate: '2026-08-29',
    eventDate: '2026-08-25',
    durationSeconds: 668,
    playlist: 'geneva-panel-2026',
    poster: '/media/ramon-rahangmetan-gender-based-violence-geneva-2026/poster.jpg',
    relatedPostSlug: 'civil-society-panel-women-sudan-geneva-august-2026',
    published: false,
    i18n: {
      en: {
        title: 'Gender-Based Violence and Justice in Sudan',
        speaker: 'Ramon Rahangmetan · Circle of Sustainable Europe',
        location: 'Geneva',
        summary:
          'Severe human rights violations against women in Sudan, and a call for accountability through an ICC referral, an independent OPCW investigation, and the active inclusion of women in all peace processes.',
      },
      ar: {
        title: 'العنف القائم على النوع الاجتماعي والعدالة في السودان',
        speaker: 'رامون راهانغميتان · دائرة أوروبا المستدامة',
        location: 'جنيف',
        summary:
          'انتهاكات جسيمة لحقوق الإنسان بحق النساء في السودان، ودعوة إلى المساءلة عبر الإحالة إلى المحكمة الجنائية الدولية، وتحقيق مستقل تجريه منظمة حظر الأسلحة الكيميائية، والإشراك الفاعل للنساء في جميع مسارات السلام.',
      },
      fr: {
        title: 'Violences fondées sur le genre et justice au Soudan',
        speaker: 'Ramon Rahangmetan · Circle of Sustainable Europe',
        location: 'Genève',
        summary:
          'De graves violations des droits humains à l’encontre des femmes au Soudan, et un appel à la responsabilité par la saisine de la CPI, une enquête indépendante de l’OIAC et l’inclusion active des femmes dans tous les processus de paix.',
      },
    },
  },
  {
    slug: 'mohamed-ali-violations-civilian-protection-geneva-2026',
    youtubeId: 'rqObnyqW52g',
    uploadDate: '2026-08-31',
    eventDate: '2026-08-25',
    durationSeconds: 801,
    playlist: 'geneva-panel-2026',
    poster: '/media/mohamed-ali-violations-civilian-protection-geneva-2026/poster.jpg',
    relatedPostSlug: 'civil-society-panel-women-sudan-geneva-august-2026',
    published: false,
    i18n: {
      en: {
        title: 'Human Rights Violations and Civilian Protection in Sudan',
        speaker: 'Dr. Mohamed Ali · International Coalition of Human Rights Organizations',
        location: 'Geneva',
        summary:
          'Key findings on human rights violations and the humanitarian deterioration in Sudan, with a call for an urgent ceasefire, the protection of civilians, and international accountability.',
      },
      ar: {
        title: 'انتهاكات حقوق الإنسان وحماية المدنيين في السودان',
        speaker: 'الدكتور محمد علي · التحالف الدولي لمنظمات حقوق الإنسان',
        location: 'جنيف',
        summary:
          'أبرز النتائج المتعلقة بانتهاكات حقوق الإنسان والتدهور الإنساني في السودان، مع الدعوة إلى وقف فوري لإطلاق النار، وحماية المدنيين، والمساءلة الدولية.',
      },
      fr: {
        title: 'Violations des droits humains et protection des civils au Soudan',
        speaker:
          'Dr Mohamed Ali · Coalition internationale des organisations de défense des droits de l’homme',
        location: 'Genève',
        summary:
          'Les principaux constats sur les violations des droits humains et la dégradation humanitaire au Soudan, avec un appel à un cessez-le-feu immédiat, à la protection des civils et à la responsabilité internationale.',
      },
    },
  },
  // ---- Advocacy, 2025 ----
  // Deliberately NOT included from the channel: "Participation of the Peace in the joint
  // meeting…" (MkOllAEEwOo). Its description carries #UAE_supports_Sudan,
  // #UAE_welcomes_US_President and praise for a foundation "in the heart of the Emirates".
  // That is state-aligned political messaging, and publishing it here would undercut the
  // impartial-accountability position every other page on this site argues for. Decision
  // taken with the owner, 30 August 2026 — revisit only as a deliberate editorial choice.
  {
    slug: 'icj-stand-sudanese-civil-society-hague-2025',
    youtubeId: '5l9T6mcwwTk',
    uploadDate: '2025-07-25',
    eventDate: '2025-05-04',
    durationSeconds: 118,
    playlist: 'advocacy-2025',
    poster: '/media/icj-stand-sudanese-civil-society-hague-2025/poster.jpg',
    published: false,
    i18n: {
      en: {
        title: 'Outside the ICJ: Sudanese Civil Society Demands Justice',
        speaker: 'Delegation led by Abdelrahim Grein · Peace Palace, The Hague',
        location: 'The Hague',
        // "The delegation called for" — an attributed demand, not a statement of fact,
        // matching the hedging discipline the press statements already use.
        summary:
          'A Sudanese civil society delegation, led by Abdelrahim Grein Sadam, delivered a statement at the gates of the International Court of Justice on 4 May 2025. The delegation called for the Islamic Movement to be designated a terrorist organisation, for those responsible for atrocities in Sudan to be held accountable, and for concrete humanitarian, legal and diplomatic action to protect civilians.',
      },
      ar: {
        title: 'أمام محكمة العدل الدولية: المجتمع المدني السوداني يطالب بالعدالة',
        speaker: 'وفد بقيادة عبد الرحيم قرين · قصر السلام، لاهاي',
        location: 'لاهاي',
        summary:
          'وفد من المجتمع المدني السوداني، بقيادة عبد الرحيم قرين صدام، يدلي ببيان أمام بوابات محكمة العدل الدولية في 4 مايو 2025. دعا الوفد إلى تصنيف الحركة الإسلامية منظمةً إرهابية، ومحاسبة المسؤولين عن الفظائع في السودان، واتخاذ إجراءات إنسانية وقانونية ودبلوماسية ملموسة لحماية المدنيين.',
      },
      fr: {
        title: 'Devant la CIJ : la société civile soudanaise réclame justice',
        speaker: 'Délégation menée par Abdelrahim Grein · Palais de la Paix, La Haye',
        location: 'La Haye',
        summary:
          'Une délégation de la société civile soudanaise, menée par Abdelrahim Grein Sadam, a lu une déclaration devant les grilles de la Cour internationale de justice le 4 mai 2025. La délégation a demandé que le Mouvement islamique soit désigné organisation terroriste, que les responsables des atrocités au Soudan répondent de leurs actes, et que des mesures humanitaires, juridiques et diplomatiques concrètes protègent les civils.',
      },
    },
  },
  {
    slug: 'abdelrahim-grein-human-rights-2025',
    youtubeId: '51E407P1cNA',
    uploadDate: '2025-07-19',
    // No filming date is stated anywhere; the upload date is the only fact we have.
    eventDate: '2025-07-19',
    durationSeconds: 100,
    playlist: 'advocacy-2025',
    poster: '/media/abdelrahim-grein-human-rights-2025/poster.jpg',
    published: false,
    i18n: {
      en: {
        title: 'The Work of ICHRO: Justice, Education and Dignity',
        speaker: 'Abdelrahim Grein Sadam · Founder, International Coalition of Human Rights Organizations',
        summary:
          'A short profile of the human rights work of Abdelrahim Grein Sadam, founder of the International Coalition of Human Rights Organizations — from advocacy for justice in Sudan to the defence of vulnerable communities, and a call for peace, education and dignity.',
      },
      ar: {
        title: 'عمل التحالف الدولي لمنظمات حقوق الإنسان: العدالة والتعليم والكرامة',
        speaker: 'عبد الرحيم قرين صدام · مؤسس التحالف الدولي لمنظمات حقوق الإنسان',
        summary:
          'لمحة قصيرة عن العمل الحقوقي لعبد الرحيم قرين صدام، مؤسس التحالف الدولي لمنظمات حقوق الإنسان — من المناصرة من أجل العدالة في السودان إلى الدفاع عن المجتمعات الضعيفة، ودعوة إلى السلام والتعليم والكرامة.',
      },
      fr: {
        title: 'Le travail de l’ICHRO : justice, éducation et dignité',
        speaker:
          'Abdelrahim Grein Sadam · fondateur de la Coalition internationale des organisations de défense des droits de l’homme',
        summary:
          'Un court portrait du travail d’Abdelrahim Grein Sadam, fondateur de la Coalition internationale des organisations de défense des droits de l’homme — de la défense de la justice au Soudan à la protection des communautés vulnérables, et un appel à la paix, à l’éducation et à la dignité.',
      },
    },
  },
];

/** Newest first, by the date the reader cares about (when it was recorded). */
function byDateDesc(a: Video, b: Video): number {
  return b.eventDate.localeCompare(a.eventDate) || b.uploadDate.localeCompare(a.uploadDate);
}

/** Every LISTED video, newest first, optionally narrowed to one playlist.
 *  `lang` is required so no call site can forget which language it is rendering. */
export function getVideos(lang: Locale, playlist?: PlaylistId | 'All'): Video[] {
  void lang; // copy is selected per-video by the caller; the parameter keeps that explicit
  const all = [...PUBLISHED_VIDEOS].sort(byDateDesc);
  return !playlist || playlist === 'All' ? all : all.filter((v) => v.playlist === playlist);
}

/** One LISTED video by its (locale-independent) slug, or undefined. An unpublished slug
 *  resolves to undefined, which the /media/[slug] routes turn into a real 404. */
export function getVideo(slug: string | undefined): Video | undefined {
  if (!slug) return undefined;
  return PUBLISHED_VIDEOS.find((v) => v.slug === slug);
}

/** The copy for a locale. Typed as total, so this can never return undefined. */
export function copyFor(video: Video, lang: Locale): VideoCopy {
  return video.i18n[lang];
}

/** The WHOLE registry, listed or not. This is what videos.test.ts validates: an unlisted
 *  video is still checked, so it is still correct on the day it comes back. Nothing
 *  reader-facing should use this — see PUBLISHED_VIDEOS. */
export const ALL_VIDEOS: readonly Video[] = VIDEOS;

/** What the site actually shows: the registry minus anything marked `published: false`.
 *  The listings, the detail routes and the sitemap all go through this. */
export const PUBLISHED_VIDEOS: readonly Video[] = VIDEOS.filter((v) => v.published !== false);
