import { Language } from '../i18n/LanguageContext';
import {
  A810_LAUNCH_STAGE_URL,
  AI_WORKFLOW_ITEMS,
  CANDIDATE_PROFILE,
  CAREER_TIMELINE,
  CASE_01_COVER_URL,
  CASE_CATEGORIES,
  CaseCategory,
  CaseStudy,
  CLOUD_AI_BENCHMARKS,
  CLOUD_AI_JUDGMENTS,
  CloudAiBenchmarkEvent,
  CloudAiPlaybookJudgment,
  CURATED_POSTERS,
  EDUCATION_HONOR,
  ExperienceItem,
  FLAGSHIP_CASES,
  GROWTH_STAGES,
  JD_DIMENSIONS,
  JdDimension,
  MEDIA_MONITORING_SYSTEM,
  MediaMonitoringSystem,
  PORTFOLIO_B_ASSETS,
  PORTFOLIO_ROOT,
  REVIEW_DIAGNOSIS_ROWS,
  SCREENING_FILMS,
  ScreeningFilm,
  SELECTED_BRANDS,
  SelectedBrandItem,
  THREE_AUDIENCE_TRANSLATIONS,
  TRANSFER_BRIDGES,
  AudienceTranslation,
  VisualPosterItem,
  WEBSITE_EXHIBITS,
  YUNNAN_4K_COVER_URL,
} from './portfolioData';

export const CANDIDATE_PROFILE_EN: typeof CANDIDATE_PROFILE = {
  ...CANDIDATE_PROFILE,
  name: 'Aurora Huang',
  englishName: '黄友情',
  location: 'Shanghai, China (Open to Shanghai / Beijing)',
  kicker: 'Senior Brand Marketing Lead · Brand Events / Crossover IP / S-Tier GTM',
  roleBadge: 'Xiaomi Ecosystem Marketing Lead × 4A Creative Strategist',
  educationShort: 'Nanchang University (211) · B.A. Advertising · GPA 3.6/4.0',
  headline: '4A Creative Craft & S-Tier PM Mastery for High-Impact Brand Events',
  subheadline:
    '8+ years across 4A agencies (celebrity TVCs & B2B industrial/medical storytelling) and 11 S-tier product launches in the Xiaomi ecosystem—specializing in annual brand events, crossover IPs, barter leverage, and AI-native live prototyping.',
};

export const JD_DIMENSIONS_EN: JdDimension[] = [
  {
    id: 'annual-events',
    number: '01',
    tabLabel: 'Annual Strategy',
    jdTitle: 'Annual Pulse Brand Events & 3-Tier Strategic Governance',
    auroraCapability:
      'Led annual brand positioning architecture and a 12-chapter marketing blueprint—orchestrating 4 quarterly flagship pulses, 17 tiered campaign nodes, and unified CIS review gates.',
    keyProofs: [
      {
        lead: '4 Quarterly Flagship Events',
        detail:
          'Owned launch events, photography seasons, fan festivals, and winter mobility campaigns across all touchpoints to build sustained brand peaks.',
      },
      {
        lead: '17 Tiered Campaign Nodes',
        detail:
          'Structured annual calendar across S/A/daily tiers, synchronizing multi-line PR and owned social media matrices.',
      },
      {
        lead: 'Annual Brand Audit & CIS Standard',
        detail:
          'Unified brand positioning, core messaging, agency briefs, and 10 signature brand markers across marketing, design, and e-commerce.',
      },
    ],
    evidenceLinks: [
      {
        label: 'View Marketing Strategy Deck',
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/`,
      },
    ],
    relatedCaseId: 'annual-brand-strategy',
  },
  {
    id: 'cross-industry-ip',
    number: '02',
    tabLabel: 'Events & OOH',
    jdTitle: 'Flagship Launches, OOH Site Strategy & Crossover IPs',
    auroraCapability:
      'End-to-end execution across flagship launches, art/sports crossovers, and domestic/overseas OOH placement—turning hardware specs into high-taste cultural events.',
    featureImage: {
      url: A810_LAUNCH_STAGE_URL,
      caption:
        '70mai A810 Flagship Launch — Optical Calibration Studio LED Stage (May 2023)',
    },
    keyProofs: [
      {
        lead: '70mai A810 Flagship Launch',
        detail:
          'May 2023 debut of Sony STARVIS 2 IMX678 and MCSS color tech inside an optical-calibration studio stage, propelling 618 pre-sales to category leadership.',
      },
      {
        lead: 'OOH Site Strategy · Audience-Journey Targeting',
        detail:
          'Avoided blanket outdoor buys in Shanghai; mapped car-buyer journeys to target 3 DMV branches, Wuzhong/Hunan/Huqingping 4S clusters, 3 auto-parts markets, and used-car hubs—extending globally to SEA/EU highway billboards, transit wraps, and auto shows.',
      },
      {
        lead: 'A810 Art Crossover · 60M+ PV',
        detail:
          'Partnered with documentary photographer Chen Ronghui for a 6,000km Southern Xinjiang film, connecting with National Geographic and PHOTOFAIRS Shanghai.',
      },
      {
        lead: '15s Celebrity TVCs & Yunnan Color Film',
        detail:
          'Directed SF Intra-city × Su Bingtian and Deye × Hai Qing TVCs, plus M800 × DGtle "Yunnan Color Journey" (4M+ PV).',
      },
    ],
    evidenceLinks: [
      {
        label: 'View Joint Promotion Dossier',
        url: `${PORTFOLIO_ROOT}/projects/joint-promotion/`,
      },
      {
        label: 'Watch TVC & Film Reel',
        url: `${PORTFOLIO_ROOT}/projects/video-tvc/`,
      },
    ],
    relatedCaseId: 'a810-cross-industry',
  },
  {
    id: 'brand-merch-ip',
    number: '03',
    tabLabel: 'Brand IP & Merch',
    jdTitle: '0-to-1 Brand IP Incubation & Merch Ecosystem',
    auroraCapability:
      'Built the 70mai brand mascot "MaiX" (Interstellar Bear) from scratch—spanning character guidelines, 3D animation, pop-up merch, and physical production QC.',
    keyProofs: [
      {
        lead: 'Standardized 2D / 3D Asset Library',
        detail:
          'Defined MaiX lore, derivative 3D model specs, and supervised the official brand launch animation.',
      },
      {
        lead: '3-Phase Pop-Up & Merch Playbook',
        detail:
          'Character debut → offline pop-ups & utility-driven merch giveaways → community rituals & product-launch sequels.',
      },
      {
        lead: 'Physical Craft & Sampling QC',
        detail:
          'Applied S-tier hardware packaging sampling standards to guarantee screen-to-merch material fidelity.',
      },
    ],
    evidenceLinks: [
      {
        label: 'View MaiX IP Playbook',
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/`,
      },
    ],
    relatedCaseId: 'maix-ip-merch',
  },
  {
    id: 'visual-ooh-transfer',
    number: '04',
    tabLabel: 'Visual & OOH Craft',
    jdTitle: 'Large-Format Taste, OOH Standards & B2B/B2C Craft',
    auroraCapability:
      '4A production rigor across 1,000+ commercial visuals—spanning 3-second OOH hooks, multi-ratio billboard QC, celebrity films, and Siemens/Zoomlion B2B storytelling.',
    keyProofs: [
      {
        lead: '"3-Second Hook → Billboard" Adaptation & QC',
        detail:
          'Owned A810 outdoor multi-ratio adaptation and on-site sign-off across Shanghai bus shelters/plates, SEA/EU arterial billboards, and transit wraps.',
      },
      {
        lead: '70mai Official Website & 4K Hub',
        detail:
          'Led 0-to-1 China website rebuild and pioneered the industry’s first unedited 4K real-footage proof hub.',
      },
      {
        lead: '17 Curated Films · 103 Commercial Posters',
        detail:
          '7 HD flagship films and large-format posters viewable inline to benchmark creative and typographic rigor.',
      },
    ],
    evidenceLinks: [
      {
        label: 'Browse 103 Commercial Posters',
        url: `${PORTFOLIO_ROOT}/projects/ecommerce-collection/`,
      },
      {
        label: 'View 70mai 4K Brand Website',
        url: `${PORTFOLIO_ROOT}/projects/brand-website/`,
      },
    ],
    relatedCaseId: 'agency-tvc-visual',
  },
  {
    id: 'pm-risk-control',
    number: '05',
    tabLabel: 'S-Tier PM & Risk',
    jdTitle: 'High-Concurrency Lead PM & Vendor Risk Control',
    auroraCapability:
      'Delivered 11 Xiaomi-ecosystem S-tier launches with zero delays—managing up to RMB 3M+ single-SKU budgets, 10+ creative/media vendors, and emergency vendor-swap protocols.',
    keyProofs: [
      {
        lead: 'BW500 Global Dual-Track · Vendor Swap',
        detail:
          'Stepped in mid-flight across 4 concurrent SKUs, escalated directly to Xiaomi leads to swap in a Tier-1 vendor, and passed CN/Global sign-off on time.',
      },
      {
        lead: 'Doorbell 4 / 4 Pro · 1.3× Budget Sprint',
        detail:
          'Pulled launch forward by 1 month via modular 3D asset reuse, delivering dual flagships at 1.3× single-SKU cost—both ranking #1 in category.',
      },
      {
        lead: 'Mijia Pet Duo · Lunar New Year Hold',
        detail:
          '3-month sprint across factory shutdowns; built a 4-factor pricing model and drove water+feeder bundle attachment.',
      },
    ],
    evidenceLinks: [
      {
        label: 'View 12 GTM Launch Dossiers',
        url: `${PORTFOLIO_ROOT}/projects/product-planning/`,
      },
    ],
    relatedCaseId: 'xiaomi-s-level-pm',
  },
  {
    id: 'review-and-ai',
    number: '06',
    tabLabel: 'Metrics & AI Lab',
    jdTitle: 'Review-Driven Growth, Meltwater & Vibe Coding',
    auroraCapability:
      'Closed the 3-layer attribution loop (media monitoring × performance recap × conversion lift), paired with daily LLM & Vibe Coding rapid prototyping.',
    keyProofs: [
      {
        lead: 'A810 Pro First-Month Conversion Surge',
        detail:
          '6-dimension audit turned into page overhaul: JD.com CVR +269.85%, Tmall CVR +115.63% (bounce rate -18.20%).',
      },
      {
        lead: 'Media Monitoring & Performance Media Loop',
        detail:
          'Deployed Meltwater monthly SOV/sentiment tracking; led SMZDM Apr–Jul performance campaigns & recaps (RMB 522K annual media buy).',
      },
      {
        lead: 'Vibe Coding Interactive Prototypes',
        detail:
          'Use ChatGPT, Gemini, and Codex daily to ship live interactive prototypes (Feeder 2 blind-spot lab & BW500 risk simulator) in days.',
      },
    ],
    evidenceLinks: [
      {
        label: 'View A810 6-Dimension Audit',
        url: `${PORTFOLIO_ROOT}/projects/product-planning/`,
      },
      {
        label: 'View Strategy Review & Risk Playbook',
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/`,
      },
    ],
    relatedCaseId: 'a810-cross-industry',
  },
];

export const CASE_CATEGORIES_EN: { id: CaseCategory; label: string }[] = [
  { id: 'all', label: 'All Campaigns' },
  { id: 'events', label: 'Events & Crossovers' },
  { id: 'ip', label: 'Brand IP & Merch' },
  { id: 'pm', label: 'S-Tier Global PM' },
  { id: 'visual', label: 'TVC & B2B Visuals' },
];

export const FLAGSHIP_CASES_EN: CaseStudy[] = [
  {
    id: 'a810-cross-industry',
    number: '01',
    category: 'events',
    categoryLabel: 'Crossover Imaging Event · Art Credibility & Conversion Audit',
    featured: true,
    title: '70mai A810 × Chen Ronghui & M800 "Yunnan Color Journey"',
    subtitle:
      'Elevated hardware specs into a shareable road-cinema movement and doubled next-gen flagship conversion through a 6-dimension audit.',
    roleAndPeriod: 'Lead Campaign & GTM Strategist · 70mai',
    jdTags: [
      'A810 Flagship Launch',
      '60M+ PV Crossover Event',
      'Global OOH Alignment',
      'A810 Pro CVR +269.85%',
    ],
    heroMetric: '60M+ PV · +269.85%',
    heroMetricNote:
      '60M+ PV from A810 photography crossover (+ 4M+ PV from M800 Yunnan Journey); audit overhaul drove +269.85% JD CVR & +115.63% Tmall CVR on A810 Pro.',
    coverImage: CASE_01_COVER_URL,
    coverFit: 'cover',
    videoPreview: {
      title: '70mai M800 "Yunnan Color Journey" 1080p HD Film',
      mp4Url: `${PORTFOLIO_ROOT}/projects/product-planning/m800-footage/yunnan-1080p.mp4`,
      bilibiliEmbedUrl:
        'https://player.bilibili.com/player.html?bvid=BV1Lz421X7rk&aid=1351151510&cid=1454454524&page=1&high_quality=1&danmaku=0&autoplay=1',
      posterUrl: YUNNAN_4K_COVER_URL,
      durationNote: 'Bilibili 1080p HD Stream',
    },
    galleryImages: [
      {
        url: A810_LAUNCH_STAGE_URL,
        caption:
          '70mai A810 4K Flagship Launch — Optical Calibration Studio LED Stage (May 2023)',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/4-cover-1120.webp`,
        caption:
          '70mai A810 × Documentary Photographer Chen Ronghui Crossover Attitude Film',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/joint-promotion/a810-photography.preview.webp`,
        caption:
          'A810 Photography Crossover & ZOL 6,000km Southern Xinjiang Road Test Blueprint',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/joint-promotion/photo-fair-poster.preview.webp`,
        caption:
          'PHOTOFAIRS Shanghai & National Geographic Cultural Exhibition Tie-In',
        fit: 'contain',
      },
      {
        url: YUNNAN_4K_COVER_URL,
        caption:
          'M800 × DGtle "Yunnan Color Journey" 4K Feature Campaign (4M+ PV)',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_B_ASSETS}/gtm-a810-funnel.webp`,
        caption:
          'A810 6-Dimension Launch Audit: Funnel Friction, PCWorld Alignment & Fixes',
        fit: 'contain',
      },
    ],
    challenge:
      'Flagship dashcam launches were trapped in repetitive chip-spec wars with low social shareability; meanwhile, e-commerce compression degraded 4K night footage, and overseas reviews flagged dual-cam spec expectation gaps.',
    strategyAndActions: [
      'A810 Flagship Launch & Global OOH Tone: Debuted Sony STARVIS 2 IMX678 and MCSS algorithms in May 2023 inside a high-craft optical-calibration LED studio, aligning large-format OOH billboards and transit wraps across SEA and Europe.',
      'Cultural Emotion & Art Credibility: Reframed dashcams as road-cinema tools with photographer Chen Ronghui, PHOTOFAIRS Shanghai, National Geographic, ZOL’s 6,000km Xinjiang drive, and M800 × DGtle’s Yunnan Color Journey.',
      'Demo-vs-Promise Conversion Loop: Audited website, PDP, and PCWorld reviews to fix 4 conversion bottlenecks—embedding unedited comparison clips and transparent spec boundaries into A810 Pro’s redesign.',
    ],
    pmAndRiskControl:
      'Owned end-to-end media co-creation, long-distance shoot logistics, film supervision, and PDP handoff; strictly separated leading indicators (sample plays, PDP dwell) from lagging outcomes (net conversion, return rate).',
    verifiedResults: [
      '60M+ PV from A810 joint launch & photography crossover, plus 4M+ PV from M800 × DGtle "Yunnan Color Journey"',
      'A810 Pro first-month PDP lift (vs. M800): Tmall CVR 2.76% (+115.63%), bounce rate 49.16% (-18.20%); JD.com CVR 5.03% (+269.85%)',
      'Codified a repeatable "Core Tech Anchor + Unedited Proof + Spec Transparency" campaign formula',
    ],
    externalLinks: [
      {
        label: 'View Joint Promotion Dossier',
        url: `${PORTFOLIO_ROOT}/projects/joint-promotion/`,
      },
      {
        label: 'View A810 GTM & Audit',
        url: `${PORTFOLIO_ROOT}/projects/product-planning/`,
      },
    ],
  },
  {
    id: 'annual-brand-strategy',
    number: '02',
    category: 'events',
    categoryLabel: '12-Chapter Masterplan · 4 Quarterly Brand Pulses',
    title: '70mai Annual Brand Strategy, CIS System & 4 Flagship Events',
    subtitle:
      'Aligned consumer, channel, and ecosystem positioning with 17 tiered campaign nodes, Meltwater tracking, and media recaps.',
    roleAndPeriod: 'Marketing Planning Lead · 70mai',
    jdTags: [
      '12-Chapter Masterplan',
      '4 Quarterly Pulses',
      'CIS & 10 Brand Markers',
      'Meltwater & Media Governance',
    ],
    heroMetric: '4 Pulses · 17 Nodes',
    heroMetricNote:
      '3-tier annual resource allocation across 17 campaign nodes, unified CIS review gates, and Meltwater monthly SOV tracking.',
    coverImage: `${PORTFOLIO_ROOT}/projects/marketing-strategy/brand-events.preview.webp`,
    coverFit: 'cover',
    galleryImages: [
      {
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/brand-events.preview.webp`,
        caption:
          'Annual 4 Quarterly Brand Events (Launch / Photo Season / Fan Fest / Winter Mobility)',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/brand-positioning.preview.webp`,
        caption: 'Consumer / Channel / Ecosystem 3-Layer Brand Positioning Architecture',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/workflow.preview.webp`,
        caption:
          'Unified Cross-Team Brief Template, Review Gates & 10 Brand Markers',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/strategy-review.preview.webp`,
        caption:
          'Monthly Reviews, Channel Transition Safeguards & Content Capacity Playbook',
        fit: 'contain',
      },
    ],
    challenge:
      'As an ecosystem hardware maker scaled into an independent tech brand, consumer, channel, and ecosystem narratives risked fragmenting while multi-line launches strained visual consistency.',
    strategyAndActions: [
      'Annual Brand Audit & CIS Governance: Authored a 12-chapter strategic masterplan unifying brand positioning, core messaging, CIS review gates, and 10 signature brand markers.',
      'Pulse Events & Performance Media Rhythm: Anchored brand peaks with 4 quarterly events and 17 tiered e-commerce nodes, paired with SMZDM Apr–Jul performance buys & recaps (RMB 522K annual media spend).',
      'Meltwater Tracking & Risk Controls: Implemented Meltwater online media monitoring for monthly SOV/sentiment reviews alongside channel-transition and content-capacity contingencies.',
    ],
    pmAndRiskControl:
      'Standardized cross-functional brief templates and sign-off gates across marketing, design, e-commerce, and external agencies—shifting the team from ad-hoc execution to brand asset governance.',
    verifiedResults: [
      'Established the annual brand audit and 12-chapter blueprint as the master benchmark for campaigns, agency briefs, and QA',
      'Delivered 52 core decks, 1,000+ visual assets, 16+ brand films, and an ongoing Meltwater + performance media review loop',
    ],
    externalLinks: [
      {
        label: 'View Full Marketing Strategy',
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/`,
      },
    ],
  },
  {
    id: 'maix-ip-merch',
    number: '03',
    category: 'ip',
    categoryLabel: '0-to-1 Brand IP · Merch & Offline Pop-Ups',
    title: 'MaiX Brand Mascot Incubation, 3D Animation & Merch System',
    subtitle:
      'Humanized a hardware-tech brand with an interstellar bear IP across 3D films, pop-ups, utility merch, and community culture.',
    roleAndPeriod: 'Brand IP Lead · 70mai',
    jdTags: [
      '0-to-1 Brand IP',
      '3D Brand Animation',
      'Pop-Ups & Merch',
      'Physical Production QC',
    ],
    heroMetric: '0 → 1 IP System',
    heroMetricNote:
      'Full-stack character lore, 2D/3D guidelines, launch animation, and 3-stage pop-up/merch/community rollout.',
    coverImage: `${PORTFOLIO_ROOT}/projects/ip-marketing/video-poster.webp`,
    coverFit: 'cover',
    videoPreview: {
      title: 'MaiX Interstellar Bear Official 3D Brand Film',
      mp4Url: `${PORTFOLIO_ROOT}/projects/ip-marketing/maix.mp4`,
      posterUrl: `${PORTFOLIO_ROOT}/projects/ip-marketing/video-poster.webp`,
      durationNote: 'Inline HD IP Animation',
    },
    galleryImages: [
      {
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/video-poster.webp`,
        caption: 'MaiX Interstellar Bear 3D Brand Animation Key Visual',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/character-story.preview.webp`,
        caption: 'MaiX Character Design & World-Building Guidelines',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/dashcam-edition.preview.webp`,
        caption: 'IP × Hardware Packaging & Bespoke Merch Applications',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/animation-still.preview.webp`,
        caption: 'MaiX Animation Rendering & Storyboard Craft',
        fit: 'cover',
      },
    ],
    challenge:
      'Hard-tech brands often lack emotional warmth and physical memory touchpoints outside product launch windows, making organic social sharing costly.',
    strategyAndActions: [
      'Iconic Character & Asset Standards: Created the witty interstellar bear "MaiX", governing 2D line art, 3D derivative rigs, and an official launch animation.',
      '3-Phase Rollout Architecture: ① Debut for instant recall → ② Offline pop-ups, practical branded merch, and co-branding → ③ Community rituals and launch sequels.',
      'Enterprise-Ready Merch Playbook: Built an end-to-end "Insight → Design → Sampling QC → Gifting" workflow adaptable to executive conference swag.',
    ],
    pmAndRiskControl:
      'Managed illustrators, 3D studios, animators, and factory sampling—applying hardware packaging rigor so physical merch matched digital renders.',
    verifiedResults: [
      'Delivered an end-to-end corporate IP system from lore and 3D standards to animation and 3-stage merch operations',
      'Codified a reusable physical merch QC & gifting playbook for high-value customer touchpoints',
    ],
    externalLinks: [
      {
        label: 'View MaiX IP Case Study',
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/`,
      },
    ],
  },
  {
    id: 'xiaomi-s-level-pm',
    number: '04',
    category: 'pm',
    categoryLabel: 'S-Tier Global Launches · Deadline & Vendor Risk Control',
    title: 'Xiaomi Smart Doorbell 4 Pro Sprint & BW500 Global Dual-Track',
    subtitle:
      'Shipped dual flagships 1 month early on 1.3× budget and executed an emergency Tier-1 vendor swap to save a global launch.',
    roleAndPeriod: 'Lead GTM PM · 70mai (Xiaomi Ecosystem)',
    jdTags: [
      'W1–W8 Milestone PM',
      'Emergency Vendor Swap',
      '1.3× Budget Dual-SKU',
      '4-Factor Pricing Model',
    ],
    heroMetric: '11 S-Tier · #1 Rank',
    heroMetricNote:
      'Multiple #1 category bestsellers; includes 1-month pulled-in dual launch and China/Global synchronized delivery.',
    coverImage: `${PORTFOLIO_B_ASSETS}/xiaomi-doorbell-4pro-cover.webp`,
    coverFit: 'cover',
    galleryImages: [
      {
        url: `${PORTFOLIO_B_ASSETS}/xiaomi-doorbell-4pro-cover.webp`,
        caption: 'Xiaomi Smart Doorbell 4 Pro Dual-Cam Launch Key Visual (1.3× Budget)',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_B_ASSETS}/gtm-doorbell-workflow.webp`,
        caption: 'Doorbell 4 Series W1–W8 Cross-Team Launch Milestone Tracker',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_B_ASSETS}/gtm-bw500-scene.webp`,
        caption: 'Xiaomi Outdoor Camera BW500 Approved Global Key Visual Post-Swap',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/poster-showcase/mijia-feeder-2-01.webp`,
        caption: 'Mijia Smart Pet Feeder 2 Visual Edition: Overhead 0-Blind-Spot Hook',
        fit: 'cover',
      },
    ],
    challenge:
      'S-tier launches test composure under sudden shocks: Doorbell 4/4 Pro moved up 1 month on 1.3× budget; BW500 hit a 3D vendor quality block amid 4 concurrent SKUs; Mijia Pet Duo spanned Lunar New Year shutdowns.',
    strategyAndActions: [
      'Doorbell 4 / 4 Pro (Modular Reuse): Split 5-second value hooks ("entry view" vs. "full door + parcel ground coverage") and reused modular 3D scenes to ship dual PDPs, animations, packaging, and KOL kits at 1.3× cost.',
      'BW500 Global Dual-Track (Vendor Swap): Owned CN crowdfunding and Global asset kits; escalated directly to Xiaomi leads to replace a failing 3D vendor and clear S-tier review on schedule.',
      'Mijia Pet Duo (4-Factor Pricing & Differentiation): Built a BOM × platform fee × RMB 149 rival × margin pricing model; broke price wars with "zero-blind-spot overhead bowl view" and water+feeder bundles.',
    ],
    pmAndRiskControl:
      'Acted as Single Point of Responsibility (DRI) across R&D, Xiaomi product leads, PR, and 10+ external agencies—codifying dual-SKU reuse and vendor circuit-breaker protocols.',
    verifiedResults: [
      'Zero-delay delivery across 11 Xiaomi / Mijia / 70mai S-tier launches, with multiple SKUs holding #1 category rank',
      'Delivered Doorbell 4 & 4 Pro 1 month ahead of original schedule within 1.3× single-SKU budget',
    ],
    externalLinks: [
      {
        label: 'View 12 GTM Product Decks',
        url: `${PORTFOLIO_ROOT}/projects/product-planning/`,
      },
      {
        label: 'View 3D E-Commerce PDPs',
        url: `${PORTFOLIO_ROOT}/projects/product-details/`,
      },
    ],
  },
  {
    id: 'agency-tvc-visual',
    number: '05',
    category: 'visual',
    categoryLabel: 'B2B Industrial & Medical × 4A Celebrity TVC × 4K Web',
    title: 'SF (Su Bingtian), Siemens/Zoomlion B2B Films & 70mai 4K Hub',
    subtitle:
      'Bridging precision B2B industrial trust, 15s national sports TVCs, marathon sponsorship, and a 4K official web hub.',
    sportsNote:
      'Sports Event Tie-In: 70mai × Shanghai Half Marathon — official vehicle partner for the medical emergency cycling team, integrating on-site branding and social storytelling.',
    roleAndPeriod: '4A Creative Strategist & Brand Visual Lead · Shundong × 70mai',
    jdTags: [
      'Su Bingtian 15s TVC',
      'Shanghai Half Marathon',
      'Siemens / Zoomlion B2B',
      '70mai 4K Web Rebuild',
    ],
    heroMetric: '30+ Pitches · 17 Films · 103 Posters',
    heroMetricNote:
      'Combines B2B engineering visualization rigor, 15s mass-market hooks, marathon sponsorship, and 4K digital hub architecture.',
    coverImage: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/sf-sprint-cover-1120.webp`,
    coverFit: 'cover',
    videoPreview: {
      title: 'SF Intra-City × Su Bingtian 15s Sports Crossover TVC',
      mp4Url: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/sf-sprint.mp4`,
      posterUrl: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/sf-sprint-cover-1120.webp`,
      durationNote: 'Inline 1080p Full HD',
    },
    galleryImages: [
      {
        url: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/sf-sprint-cover-1120.webp`,
        caption: 'SF Intra-City × Su Bingtian 15s Sports Crossover TVC',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/deye-haiqing-cover-1120.webp`,
        caption: 'Deye Home Appliances × Hai Qing Brand TVC (Pitch-to-Production)',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/brand-website/images/homepage.preview.webp`,
        caption: '70mai China Official Website 0-to-1 Architecture Rebuild',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/brand-website/images/x200-and-4k-gallery.preview.webp`,
        caption: 'Industry-First 4K Unedited Dashcam Footage Proof Hub',
        fit: 'cover',
      },
    ],
    challenge:
      'Whether visualizing medical ultrasound optics, heavy machinery, or 15-second sports spots, creatives must earn technical authority from decision-makers while delivering instant visual magnetism.',
    strategyAndActions: [
      'National Sports & Celebrity Leverage: Crafted high-recall 15s speed metaphors for SF Intra-City (Su Bingtian) and Deye (Hai Qing); extended into live sports via 70mai × Shanghai Half Marathon medical cycling team sponsorship.',
      'B2B Technical Visualization: Scripted and supervised films for Siemens Ultrasound, Zoomlion, COSCO Shipping, and Vanke Auto Town—translating industrial reliability into crisp 3D storyboards.',
      'Official 4K Hub & Poster Benchmark: Rebuilt 70mai’s official website and pioneered a 4K unedited footage library while directing 103 commercial posters.',
    ],
    pmAndRiskControl:
      'Dual agency-and-brand-side fluency enables crisp creative briefs, sharp agency/director selection, and uncompromising budget, timeline, and aesthetic QA.',
    verifiedResults: [
      'Led or co-led 30+ 4A pitches, 17 curated brand films, and 103 commercial visual posters',
      'Delivered 70mai × Shanghai Half Marathon medical cycling team sponsorship for authentic sports-scenario integration',
      'Established the 70mai 4K web hub as a long-term media, channel, and launch authority portal',
    ],
    externalLinks: [
      {
        label: 'Watch All 17 Curated Films',
        url: `${PORTFOLIO_ROOT}/projects/video-tvc/`,
      },
      {
        label: 'Browse 103 Commercial Posters',
        url: `${PORTFOLIO_ROOT}/projects/ecommerce-collection/`,
      },
      {
        label: 'View 70mai 4K Website',
        url: `${PORTFOLIO_ROOT}/projects/brand-website/`,
      },
    ],
  },
  {
    id: 'ctrip-member-day',
    number: '06',
    category: 'events',
    categoryLabel: 'Platform Crossover · Rights Packaging & Barter',
    title: 'Ctrip Member Day · Chief Co-Brand Partner',
    subtitle:
      'Traded RMB 20K in products for 320 offline store screens and full-app brand rights.',
    roleAndPeriod: 'Brand Partnership & Barter Lead · 70mai',
    jdTags: [
      'Ctrip Super-A Event',
      'RMB 20K Product Barter',
      '320 Store Screens',
      'Omni-Channel Rights',
    ],
    heroMetric: '320 Stores · RMB 20K Barter',
    heroMetricNote:
      '320 Offline Store Screens · RMB 20K Product Barter · 5+ Owned Media Posts',
    compactMetrics: [
      '320 Offline Store Screens',
      'RMB 20K Product Barter',
      '5+ Owned Media Posts',
    ],
    galleryImages: [],
    fourPartStory: {
      background:
        'Ctrip Member Day is its Super-A flagship event—and its sole O2O campaign node—typically requiring cash media buys for brand entry.',
      difficulty:
        'We had product inventory but zero cash media budget; meanwhile, the platform wanted co-marketing partners who amplify reach, not passive ad buyers.',
      breakthrough:
        'Shifted from ad buying to value exchange: bartered RMB 20K in products for "Chief Co-Brand Partner" status—unlocking 2-day APP naming, APP/PC banners, a co-branded hub, 5+ social posts, and 320 store ad screens (120 Beijing + 200 Shanghai).',
      result:
        'Secured full-funnel online and offline exposure at zero cash media spend, validating a repeatable product-for-media barter model for future platform tie-ins.',
    },
    challenge:
      'Ctrip’s Super-A O2O Member Day required cash buys, while our budget was strictly product inventory.',
    strategyAndActions: [
      'Value-Exchange Pitch: Reframed talks around joint amplification to secure Chief Co-Brand Partner status with RMB 20K in products.',
      'Full-Funnel Digital Package: Locked 2-day APP naming, APP/PC banners, dedicated brand hub, and 5+ owned social posts.',
      'High-Density Offline Touchpoints: Secured 320 offline retail store digital screens across Beijing (120) and Shanghai (200).',
    ],
    pmAndRiskControl:
      'Mapped deliverable checklists and launch timing directly with platform ops to maximize exposure leverage with zero cash outlay.',
    verifiedResults: [
      'Exchanged RMB 20K in products (zero media cash) for full-app rights, 320 Beijing/Shanghai store screens, and 5+ social posts',
      'Established a repeatable product-barter benchmark for tier-1 platform partnerships',
    ],
    externalLinks: [],
  },
];

export const SCREENING_FILMS_EN: ScreeningFilm[] = [
  {
    ...SCREENING_FILMS[0],
    category: 'Co-Created Media Documentary',
    brand: '70mai × DGtle',
    title: '70mai M800 "Yunnan Color Journey" 1080p HD Film',
    role: 'Creative Strategy · Media Co-Production Lead',
    summary:
      'Replaced spec slides with real Yunnan terrain color cinematography, driving 4M+ PV with DGtle.',
    resolutionSpec: 'Bilibili 1080p HD',
    hdExternalLabel: 'Watch 1080p on Bilibili',
  },
  {
    ...SCREENING_FILMS[1],
    category: 'Sports Celebrity TVC',
    brand: 'SF Intra-City × Su Bingtian',
    title: 'SF Intra-City × Su Bingtian 15s Brand TVC',
    role: '4A Creative Strategy · Script · Shoot Coordination',
    summary:
      'Translated delivery speed through Asian sprint record holder Su Bingtian in a punchy 15-second cut.',
    resolutionSpec: '1080p Full HD',
  },
  {
    ...SCREENING_FILMS[2],
    category: 'Flagship Scenario TVC',
    brand: '70mai A810 Plus',
    title: 'A810 Plus Night Parking Security Film',
    role: 'Pain-Point Scripting · Night Footage Supervision',
    summary:
      'Targeted dark-lot scratch anxiety with unmistakable 1080p license-plate clarity.',
    resolutionSpec: '1080p Full HD',
  },
  {
    ...SCREENING_FILMS[3],
    category: 'Hard-Tech VFX Film',
    brand: '70mai X800',
    title: 'X800 Super 4K Optics & Structure Film',
    role: 'Tech Translation · VFX Supervision',
    summary:
      'Turned sensor and high-framerate specs into cinematic light-and-shadow immersion.',
    resolutionSpec: 'HD High-Bitrate Master',
  },
  {
    ...SCREENING_FILMS[4],
    category: 'Brand IP 3D Animation',
    brand: '70mai · MaiX',
    title: 'MaiX Interstellar Bear Official Brand Film',
    role: 'IP Concept · Animation Supervision',
    summary:
      'Anchored brand warmth across launches, pop-ups, merch, and community engagement.',
    resolutionSpec: 'HD Official Master',
  },
  {
    ...SCREENING_FILMS[5],
    category: 'Art Master Crossover Film',
    brand: '70mai × Chen Ronghui',
    title: '70mai A810 × Chen Ronghui Imaging Manifesto',
    role: 'Artist Partnership · Content Supervision',
    summary:
      'Elevated dashcam imagery with a documentary master, powering 60M+ PV across the A810 campaign.',
    resolutionSpec: '720p HD Master',
  },
  {
    ...SCREENING_FILMS[6],
    category: 'National Celebrity TVC',
    brand: 'Deye × Hai Qing',
    title: 'Deye Home Appliances × Hai Qing Brand TVC',
    role: '4A Pitch · Scripting · Production Support',
    summary:
      'Addressed home humidity pain points through Hai Qing’s warmth, from pitch win to final master.',
    resolutionSpec: '720p HD Master',
  },
];

export const CURATED_POSTERS_EN: VisualPosterItem[] = [
  {
    ...CURATED_POSTERS[0],
    series: 'Xiaomi Smart Security · S-Tier',
    title: 'Xiaomi Smart Doorbell 4 Pro Dual-Cam Key Visual',
    note: 'Dual launch on 1.3× budget · instant clarity on door + parcel ground coverage.',
  },
  {
    ...CURATED_POSTERS[1],
    series: '70mai 4K Imaging Flagship',
    title: '70mai A810 · Sony IMX678 Low-Light Poster',
    note: 'High-contrast optical lighting translating sensor leadership into billboard impact.',
  },
  {
    ...CURATED_POSTERS[2],
    series: '70mai Super 4K Flagship',
    title: '70mai X800 · Dark Industrial Precision Key Visual',
    note: 'Restrained dark metallic lighting built for keynote backdrops and OOH screens.',
  },
  {
    ...CURATED_POSTERS[3],
    series: '70mai Color Campaign',
    title: '70mai M800 · 4K Color & Detail Key Visual',
    note: 'Paired with "Yunnan Color Journey" to anchor natural color fidelity.',
  },
  {
    ...CURATED_POSTERS[4],
    series: 'Mijia Smart Living · Visual Hook',
    title: 'Mijia Pet Feeder 2 Visual Edition Key Visual',
    note: 'Zero-blind-spot overhead bowl view driving multi-SKU pet bundle conversion.',
  },
  {
    ...CURATED_POSTERS[5],
    series: 'Mijia Smart Living · Lifestyle',
    title: 'Mijia Smart Pet Fountain 2 Lifestyle Poster',
    note: 'Clean domestic light cutting through price wars on Xiaohongshu and Douyin.',
  },
];

export const WEBSITE_EXHIBITS_EN: typeof WEBSITE_EXHIBITS = [
  {
    ...WEBSITE_EXHIBITS[0],
    tag: '0-to-1 Official Hub Rebuild',
    title: '70mai China Official Homepage & Content Matrix',
    description:
      'Owned IA rebuild, brand narrative, launch calendar sync, and dev QA to establish a unified authority hub for media, channels, and users.',
  },
  {
    ...WEBSITE_EXHIBITS[1],
    tag: 'Industry-First Proof Platform',
    title: 'X200 Feature Page & Industry’s First 4K Unedited Footage Hub',
    description:
      'Organized raw night, backlight, and highway clips so journalists and enthusiasts verify optical clarity in 3 seconds.',
  },
  {
    ...WEBSITE_EXHIBITS[2],
    tag: 'Event × Product Integration',
    title: 'M800 Launch Hub × "Yunnan Color Journey"',
    description:
      'Merged crossover cinematography directly into the product story, elevating flagship desirability and conversion.',
  },
];

export const THREE_AUDIENCE_TRANSLATIONS_EN: AudienceTranslation[] = [
  {
    id: 'public',
    audience: 'Mass Public · Emotional Reach',
    scenarioFocus: 'Transit Screens · Art/Sports Crossovers · Brand IP',
    coreQuestion: 'Why does this matter to my life, and why would I share it?',
    strategy:
      'Strip away jargon and lead with visceral hooks: turn 4K sensors into "Yunnan Color Journey" cinema, Su Bingtian’s 15s speed metaphor, and MaiX merch.',
    proofCarrier: 'Human Stories · 15s Celebrity TVCs · Brand IP & Utility Merch',
    channels: 'Transit OOH · Douyin / Xiaohongshu · Art Media · Pop-Ups',
    sampleLine:
      '"Not just recording incidents—preserving every frame of color along the road."',
  },
  {
    id: 'enterprise',
    audience: 'Enterprise & Channels · Brand Premium',
    scenarioFocus: 'Industry Summits · Exhibitions · Executive Gifting',
    coreQuestion: 'Why should top partners and executives trust this brand long-term?',
    strategy:
      'Build authority via precision and prestige: PHOTOFAIRS & CIS governance at 70mai; Siemens Ultrasound, Zoomlion, and COSCO B2B films in 4A.',
    proofCarrier: 'Art/Industry Endorsement · CIS Standards · B2B Films · Custom Merch',
    channels: 'Summits · Business & Tech Press · Official Hub · Executive Touchpoints',
    sampleLine:
      '"Raising the category ceiling with industrial rigor—turning engineering into lasting brand equity."',
  },
  {
    id: 'developer',
    audience: 'Tech Enthusiasts & Media · Hard Proof',
    scenarioFocus: 'Spec Verification · Vertical Tech Press · Builder Communities',
    coreQuestion: 'Where is the real capability ceiling under unedited conditions?',
    strategy:
      'Respect the "Demo vs. Promise" boundary: launched a 4K unedited proof hub and aligned dual-cam specs transparently against PCWorld reviews.',
    proofCarrier: '6,000km Raw Clips · 4K Verification Hub · Tiered KPI Audits',
    channels: 'Vertical Tech Media · Builder Communities · Official Spec Pages',
    sampleLine:
      '"Never spend credibility on cherry-picked demos—prove reliable performance on one screen."',
  },
];

export const REVIEW_DIAGNOSIS_ROWS_EN: typeof REVIEW_DIAGNOSIS_ROWS = [
  {
    issue: 'Proof Verification Friction',
    demoState: '6,000km raw clips hosted on external cloud links',
    gapFound: 'High-intent shoppers couldn’t verify night clarity within 5 seconds',
    actionTaken: 'Embedded crisp short clips beside claims with labeled shoot conditions',
  },
  {
    issue: 'Dual-Cam Expectation Gap',
    demoState: 'Broad "4K Ultra-HD Dual Recording" headline',
    gapFound: 'PCWorld flagged mismatch between 4K front + 1080p rear expectations',
    actionTaken: 'Added side-by-side front/rear footage with transparent spec labels to cut returns',
  },
  {
    issue: 'SKU & Price Confusion',
    demoState: 'RMB 848 launch vs. RMB 699 pre-sale shown separately',
    gapFound: 'Unclear bundle add-ons and total checkout price caused pre-cart drop-off',
    actionTaken: 'Unified "Scenario + Add-ons + Transparent Total" comparison cards',
  },
];

export const MEDIA_MONITORING_SYSTEM_EN: MediaMonitoringSystem = {
  kicker: 'MEDIA MONITORING · MELTWATER',
  title: 'SOV & Sentiment Monitoring System',
  summary:
    'Procured and deployed Meltwater online media monitoring to shift from "publish and forget" to traceable attribution—delivering monthly SOV trends, sentiment ratios, and pickup paths into every recap and next-round brief.',
  metricsLabel: 'Tracked Dimensions',
  metrics: [
    'Share of Voice (Clips & Pickups)',
    'Sentiment (Pos / Neu / Neg)',
    'Media Tier (Tier-1 / Vertical / Social)',
    'Search Index',
  ],
};

export const AI_WORKFLOW_ITEMS_EN: typeof AI_WORKFLOW_ITEMS = [
  {
    step: '01',
    tool: 'Claude · ChatGPT · Gemini',
    role: 'Strategy Synthesis & Stress-Testing',
    detail:
      'Rapid report synthesis, angle ideation, review-comment clustering, and multi-variant claim stress-testing.',
  },
  {
    step: '02',
    tool: 'AI Image / Video · Prompt Craft',
    role: 'OOH & Merch Visual Pre-Viz',
    detail:
      'Generate billboard moodboards, merch mockups, and TVC keyframes pre-shoot to slash alignment loss.',
  },
  {
    step: '03',
    tool: 'Cursor · Codex · Vibe Coding',
    role: 'Day-Level Live Prototypes',
    detail:
      'Turn interactive campaign ideas directly into clickable web prototypes for zero-lag alignment with digital & dev teams.',
  },
];

export const TRANSFER_BRIDGES_EN: typeof TRANSFER_BRIDGES = [
  {
    fromLabel: 'Proven Track Record',
    fromTitle: 'Shanghai Journey-Based OOH × Ctrip 320 Stores × Global Billboards',
    toLabel: 'Direct Transfer To',
    toTitle: 'Business Hub Mega-Screens & High-Frequency OOH Optimization',
    rationale:
      'Combines buyer-journey outdoor site selection (DMV/4S/auto hubs), zero-cash retail screen barter, and global billboard QC—built to optimize 3-second visual hooks and placement ROI.',
  },
  {
    fromLabel: 'Proven Track Record',
    fromTitle: 'B2B Medical/Industrial Films × Meltwater SOV × Cloud/AI Teardown',
    toLabel: 'Direct Transfer To',
    toTitle: 'Cloud & GenAI Brand Events & 3-Audience Translation',
    rationale:
      'Blends industrial B2B trust with mass emotional storytelling, backed by Meltwater attribution and hands-on AI fluency to translate complex cloud & AI value rapidly.',
  },
];

export const CLOUD_AI_BENCHMARKS_EN: CloudAiBenchmarkEvent[] = [
  {
    id: 'volcengine-force',
    index: '01',
    name: 'FORCE Conference',
    org: 'Volcengine',
    cadence: 'Spring / Winter Dual Pulse',
    positioning: 'API Price-Performance Disruptor × C-End Hit Halo for B2B',
    structure:
      'Main keynote sets model & pricing tone; tracks cover Agent/verticals; interactive AI expo outside.',
    trustEngine:
      'Doubao’s 100M+ consumer halo + top global smartphone OEM endorsements rapidly establish "capable & affordable" trust.',
    blindSpot:
      'Frequent price hooks risk a "low-cost traffic tool" image; enterprise security and full-stack depth need higher-tier elevation.',
    takeaway:
      'Dual-pulse cadence + consumer-hit familiarity is the fastest combo to penetrate both mass and developer minds.',
  },
  {
    id: 'alibaba-apsara',
    index: '02',
    name: 'Apsara Conference',
    org: 'Alibaba Cloud',
    cadence: 'Annual Mega-Campus · Yunqi Town',
    positioning: 'Full-Stack AI Infra Backbone × Industrial Digital Landmark',
    structure:
      'Bottom-up stack arc (compute → Qwen open-source → Agent → industry) + massive tech carnival & music fest.',
    trustEngine:
      'National-scale compute + Qwen open-source ecosystem + massive exhibitor base anchor C-suite & government confidence.',
    blindSpot:
      'Sprawling tracks and halls dilute single-hook recall—outsiders and non-tech buyers struggle to remember one signature moment.',
    takeaway:
      'When building ecosystem scale, carve out one 3-second flagship visual anchor so breadth never blurs recall.',
  },
  {
    id: 'aws-reinvent',
    index: '03',
    name: 'AWS re:Invent',
    org: 'Amazon Web Services',
    cadence: '5-Day City Takeover · Las Vegas',
    positioning: 'Global Cloud Engineering Standard × 60K+ Builders Gathering',
    structure:
      'Architecture keynotes + thousands of Hands-on Labs & Chalk Talks + citywide hotel & transit branding.',
    trustEngine:
      'Puts custom silicon (Trainium), Bedrock, and global compliance into live labs so builders prove it in code themselves.',
    blindSpot:
      'Dense engineering jargon naturally limits mass cultural resonance and emotional warmth with non-tech CXOs.',
    takeaway:
      'Builder trust is earned strictly through hands-on verifiable utility—never packaging alone.',
  },
  {
    id: 'openai-devday',
    index: '04',
    name: 'OpenAI DevDay',
    org: 'OpenAI',
    cadence: '1–2 Day Minimalist Single Stage',
    positioning: 'AGI Frontier Definer × Product-as-Marketing Minimalism',
    structure:
      'Zero bloated industry tracks or sponsor booths—focused purely on Keynote + Uncut Live Demos + Builder Workshops.',
    trustEngine:
      'Unscripted voice/Agent/coding live demos shatter expectations, turning 60-second clips into global organic distribution.',
    blindSpot:
      'Relies heavily on generational tech lead; enterprise private deployment and compliance cycles require deeper proof than demos alone.',
    takeaway:
      'Skip 10 average announcements—bet on one screenshot-worthy live demo moment people share organically.',
  },
];

export const CLOUD_AI_JUDGMENTS_EN: CloudAiPlaybookJudgment[] = [
  {
    index: '01',
    tag: 'Cultural Hook',
    headline: 'Reframe Spec Keynotes into 3-Second Shareable Scenario Events',
    industryPain:
      'Benchmarks, API price cuts, and jargon blur together—outsiders don’t get it, insiders forget it.',
    myPlaybook:
      'Bet on one tangible business or cultural scenario backed by a 15s visual hook, minimalist hub mega-screen headlines, and a 60s recordable live demo.',
    provenAnchor:
      'Proven via: A810 optical launch · M800 Yunnan 4M+ PV · SF 15s visual hook',
  },
  {
    index: '02',
    tag: 'Dual-Track Trust',
    headline: 'Separate C-Suite Authority from Builder Proof—Guard the Promise Line',
    industryPain:
      'Mixing CXOs and builders in one agenda dilutes both, while over-polished demos erode credibility.',
    myPlaybook:
      'Track A speaks security, compliance, and ROI to executives; Track B hands builders sandboxes & live prototypes—enforcing a strict "Demo vs. Promise" pre-launch audit.',
    provenAnchor:
      'Proven via: Siemens/Zoomlion B2B films · A810 spec audit · Vibe Coding prototypes',
  },
  {
    index: '03',
    tag: 'Compounding Tail',
    headline: 'Beat Post-Event Drop-Off via Pulses, Craft Merch & 2-Layer KPIs',
    industryPain:
      'One-off mega-events fade in a week, cheap swag gets tossed, and pipeline impact goes unmeasured.',
    myPlaybook:
      'Run "2 Annual Pulses + Quarterly Vertical Salons", put high-craft IP merch on daily desks, and close the loop with leading engagement × lagging conversion + Meltwater SOV.',
    provenAnchor:
      'Proven via: 70mai 4 pulses · Meltwater SOV · Ctrip barter · A810 Pro CVR lift',
  },
];

export const GROWTH_STAGES_EN: typeof GROWTH_STAGES = [
  { period: '2018 — 2019', stage: 'Frontop · 3D Film & Visual Storytelling Base' },
  { period: '2019 — 2020', stage: 'Shundong 4A · Celebrity TVCs & B2B Pitches' },
  { period: '2020 — 2026', stage: '70mai (Xiaomi Eco) · 5.5-Yr Full-Funnel Lead' },
  { period: '2026.06 — Present', stage: 'Independent Brand Advisor · AI-Native Practice' },
];

export const EDUCATION_HONOR_EN: typeof EDUCATION_HONOR = {
  school: 'Nanchang University (Project 211)',
  period: '2014.09 — 2018.06',
  degree: 'B.A. in Advertising (Communications)',
  gpa: 'GPA 3.6 / 4.0 (Top 10%)',
  awards: '16 Academic Honors & Scholarships (6 National) · Outstanding Graduate 2018',
  courses: 'IMC · Advertising & Media Strategy · Film Aesthetics · Visual Design · Copywriting',
};

export const CAREER_TIMELINE_EN: ExperienceItem[] = [
  {
    id: 'independent-advisor',
    period: '2026.06 — Present',
    duration: 'Ongoing',
    company: 'Independent Brand Advisor (AI-Native Marketing)',
    tag: 'Strategy & Prototypes',
    role: 'Brand Event Strategy · Visual Pre-Viz',
    kpiBadge: '4 Cloud/AI Event Teardowns · Day-Level AI Prototypes',
    summary:
      'Conducting independent brand event teardowns, visual pre-visualization, and AI-native workflow prototyping across strategy, creative, and pitch delivery.',
    highlightTiles: [
      {
        title: 'Cloud & AI Benchmark Teardowns',
        detail:
          'Deconstructed Volcengine FORCE, Alibaba Apsara, AWS re:Invent, and OpenAI DevDay into actionable event playbooks.',
      },
      {
        title: 'AI-Native Strategy & Live Prototypes',
        detail:
          'Combined ChatGPT, Gemini, and Codex to ship interactive web prototypes in days, compressing cross-team alignment cycles.',
      },
    ],
    brands: ['Independent Brand Research', 'AI-Native Marketing Workflows'],
  },
  {
    id: '70mai',
    period: '2020.11 — 2026.05',
    duration: '5.5 Yrs',
    company: '70mai Digital Technology (Xiaomi Ecosystem)',
    tag: 'Consumer Tech Brand',
    role: 'Marketing Planning Lead',
    kpiBadge: '11 S-Tier SKUs · RMB 3M+ Single-SKU Budget · 10+ Vendors',
    summary:
      'Led annual brand strategy, crossover imaging events, brand IP, 4K website, media monitoring, and 11 S-tier launches across Xiaomi, Mijia, and 70mai.',
    highlightTiles: [
      {
        title: 'Crossovers · Barter · Sports Events',
        detail:
          'Led A810 × Chen Ronghui (60M+ PV), M800 Yunnan Journey (4M+ PV), Ctrip RMB 20K-for-320-stores barter, and Shanghai Half Marathon tie-in.',
      },
      {
        title: 'Annual Brand Audit & CIS System',
        detail:
          'Unified brand positioning and 12-chapter blueprint across 4 quarterly pulses, 17 nodes, and Shanghai/global OOH site strategies.',
      },
      {
        title: 'S-Tier Global PM & Vendor Control',
        detail:
          'Managed up to RMB 3M+ single-SKU budgets and 10+ vendors; executed BW500 vendor swap and Doorbell 4/4 Pro 1.3× budget early sprint.',
      },
      {
        title: 'Conversion Audit · Meltwater · IP & 4K Web',
        detail:
          'Deployed Meltwater SOV tracking & SMZDM media recaps (RMB 522K annual buy); lifted A810 Pro JD CVR +269.85%; built MaiX IP & 4K web hub.',
      },
    ],
    brands: ['70mai', 'Xiaomi', 'Mijia'],
  },
  {
    id: 'shundong',
    period: '2019.09 — 2020.11',
    duration: '1.2 Yrs',
    company: 'Shundong International Media',
    tag: '4A Agency',
    role: 'Creative Strategist',
    kpiBadge: '30+ Cross-Industry Pitches & TVC Masters',
    summary:
      'Served national FMCG, celebrity crossover, and precision medical/industrial B2B accounts from competitive pitch decks to on-set film execution.',
    highlightTiles: [
      {
        title: 'National Celebrity Crossover TVCs',
        detail:
          'Co-created SF Intra-City (Su Bingtian 15s), Deye (Hai Qing), and Unilever Lux campaigns from pitch win to final cut.',
      },
      {
        title: 'B2B Medical & Industrial Storytelling',
        detail:
          'Crafted high-trust B2B films for Siemens Ultrasound, Zoomlion, and COSCO Shipping.',
      },
    ],
    brands: [
      'SF Intra-City',
      'Unilever',
      'Siemens',
      'Zoomlion',
      'Deye',
      'COSCO',
      'Tailg',
      'Rinnai',
    ],
  },
  {
    id: 'frontop',
    period: '2018.03 — 2019.07',
    duration: '1.4 Yrs',
    company: 'Frontop Digital Creative (SZSE Listed)',
    tag: 'Digital Film & 3D',
    role: 'Film Strategist',
    kpiBadge: 'Flagship Industrial & Cultural Digital Films',
    summary:
      'Owned concept ideation, storyboards, and C-level client pitches for large-scale industrial parks, cultural tourism, and real-estate digital films.',
    highlightTiles: [
      {
        title: 'Enterprise & Landmark Accounts',
        detail:
          'Delivered films for Vanke Hangzhou Auto Town, CSCEC, Country Garden, OCT, and CTS.',
      },
      {
        title: '3D VFX & Live-Action Craft Base',
        detail:
          'Independently wrote scripts and storyboards, partnering with directors on 3D VFX, VO, and final QA.',
      },
    ],
    brands: ['Vanke', 'CSCEC', 'Country Garden', 'OCT', 'CTS'],
  },
];

export const SELECTED_BRANDS_EN: SelectedBrandItem[] = [
  {
    ...SELECTED_BRANDS[0],
    name: 'Xiaomi',
    sectorLabel: 'Consumer Tech Ecosystem',
    roleNote: 'S-Tier Ecosystem GTM',
  },
  {
    ...SELECTED_BRANDS[1],
    name: '70mai',
    sectorLabel: 'Consumer Tech Ecosystem',
    roleNote: 'Annual Events · IP · 4K Web',
  },
  {
    ...SELECTED_BRANDS[2],
    name: 'SIEMENS',
    sectorLabel: 'Precision Medical · B2B',
    roleNote: 'Ultrasound Product Film',
  },
  {
    ...SELECTED_BRANDS[3],
    name: 'Unilever',
    sectorLabel: 'Global FMCG',
    roleNote: 'Lux / OMO 4A Creative',
  },
  {
    ...SELECTED_BRANDS[4],
    name: 'SF Intra-City',
    sectorLabel: 'Logistics · Sports Crossover',
    roleNote: 'Su Bingtian 15s Sports TVC',
  },
  {
    ...SELECTED_BRANDS[5],
    name: 'COSCO Shipping',
    sectorLabel: 'Global Maritime · B2B',
    roleNote: 'Enterprise Brand Narrative',
  },
  {
    ...SELECTED_BRANDS[6],
    name: 'Deye',
    sectorLabel: 'Home Appliances',
    roleNote: 'Hai Qing Brand TVC Pitch',
  },
  {
    ...SELECTED_BRANDS[7],
    name: 'ZOOMLION',
    sectorLabel: 'Heavy Machinery · B2B',
    roleNote: 'Industrial Flagship Film',
  },
  {
    ...SELECTED_BRANDS[8],
    name: 'Rinnai',
    sectorLabel: 'Kitchen Appliances',
    roleNote: '4A Campaign Pitch',
  },
  {
    ...SELECTED_BRANDS[9],
    name: 'Frontop',
    sectorLabel: 'Digital Creative & 3D',
    roleNote: 'Enterprise Digital Films',
  },
];

export function getPortfolioContent(lang: Language) {
  if (lang === 'en') {
    return {
      candidateProfile: CANDIDATE_PROFILE_EN,
      jdDimensions: JD_DIMENSIONS_EN,
      caseCategories: CASE_CATEGORIES_EN,
      flagshipCases: FLAGSHIP_CASES_EN,
      screeningFilms: SCREENING_FILMS_EN,
      curatedPosters: CURATED_POSTERS_EN,
      websiteExhibits: WEBSITE_EXHIBITS_EN,
      threeAudienceTranslations: THREE_AUDIENCE_TRANSLATIONS_EN,
      reviewDiagnosisRows: REVIEW_DIAGNOSIS_ROWS_EN,
      mediaMonitoringSystem: MEDIA_MONITORING_SYSTEM_EN,
      aiWorkflowItems: AI_WORKFLOW_ITEMS_EN,
      transferBridges: TRANSFER_BRIDGES_EN,
      cloudAiBenchmarks: CLOUD_AI_BENCHMARKS_EN,
      cloudAiJudgments: CLOUD_AI_JUDGMENTS_EN,
      growthStages: GROWTH_STAGES_EN,
      educationHonor: EDUCATION_HONOR_EN,
      careerTimeline: CAREER_TIMELINE_EN,
      selectedBrands: SELECTED_BRANDS_EN,
    };
  }

  return {
    candidateProfile: CANDIDATE_PROFILE,
    jdDimensions: JD_DIMENSIONS,
    caseCategories: CASE_CATEGORIES,
    flagshipCases: FLAGSHIP_CASES,
    screeningFilms: SCREENING_FILMS,
    curatedPosters: CURATED_POSTERS,
    websiteExhibits: WEBSITE_EXHIBITS,
    threeAudienceTranslations: THREE_AUDIENCE_TRANSLATIONS,
    reviewDiagnosisRows: REVIEW_DIAGNOSIS_ROWS,
    mediaMonitoringSystem: MEDIA_MONITORING_SYSTEM,
    aiWorkflowItems: AI_WORKFLOW_ITEMS,
    transferBridges: TRANSFER_BRIDGES,
    cloudAiBenchmarks: CLOUD_AI_BENCHMARKS,
    cloudAiJudgments: CLOUD_AI_JUDGMENTS,
    growthStages: GROWTH_STAGES,
    educationHonor: EDUCATION_HONOR,
    careerTimeline: CAREER_TIMELINE,
    selectedBrands: SELECTED_BRANDS,
  };
}
