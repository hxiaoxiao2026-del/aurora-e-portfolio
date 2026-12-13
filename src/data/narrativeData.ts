export interface BilingualText {
  zh: string;
  en: string;
}

export interface NarrativeTier {
  index: string;
  audience: BilingualText;
  headline: BilingualText;
  tactics: BilingualText;
  channels: BilingualText;
}

export interface NarrativeScenario {
  id: 'imaging' | 'optical';
  tag: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  tiers: NarrativeTier[];
}

export interface GlobalSynergyPillar {
  index: string;
  code: string;
  title: BilingualText;
  detail: BilingualText;
}

export const narrativeSectionMeta = {
  number: '04',
  eyebrow: {
    zh: '影像科技力三端转译',
    en: '3-Audience Imaging Translation',
  },
  titleLead: {
    zh: '同一套光学与算法能力，',
    en: 'One optical & algorithmic core, ',
  },
  titleAccent: {
    zh: '精准转译大众、行业与专业人群',
    en: 'calibrated for public, industry, and pros',
  },
  subtitle: {
    zh: '拒绝枯燥的参数堆砌：把传感器、大光圈、双摄广角与暗光算法转译为大众秒懂的场景情绪、行业公关的高端审美背书，以及专业极客可交叉校验的无修饰原片铁证。',
    en: 'Beyond spec sheets: translating sensors, dual-lens optics, and night algorithms into emotional consumer clarity, artistic PR stature, and unedited raw-footage proof for discerning reviewers.',
  },
} as const;

export const narrativeScenarios: NarrativeScenario[] = [
  {
    id: 'imaging',
    tag: {
      zh: '策略思考 · 影像终端营销方略',
      en: 'Strategic Thinking · Imaging Terminal Playbook',
    },
    title: {
      zh: '旗舰影像终端全生命周期营销方略思考',
      en: 'Full-Lifecycle Marketing Strategy for Flagship Imaging Terminals',
    },
    subtitle: {
      zh: '基于过往智能光学硬件操盘经验沉淀：围绕影像终端的产品科技力表达，构建从核心主线、大事件引爆到持续期口碑（NPS）沉淀的三端分层沟通方略。',
      en: 'Distilled from past smart-optical hardware campaigns: a three-tier communication playbook for flagship imaging terminals spanning core messaging, tentpole launches, and sustained NPS growth.',
    },
    tiers: [
      {
        index: '01',
        audience: {
          zh: '大众与影像爱好者',
          en: 'Mass & Everyday Creators',
        },
        headline: {
          zh: '「把光学硬件与计算摄影藏进自然光影里，让每一次随手定格都充满情绪与氛围感。」',
          en: '“Hiding optical hardware and computational photography inside natural light—turning every shutter press into effortless atmosphere.”',
        },
        tactics: {
          zh: '跳出参数堆砌，以真实生活高光与人文故事作为情感入口；发布后通过人像、暗光、长焦等持续期轻话题与用户真实样张共创，把产品科技力转化为大众可感知的日常审美与自发口碑（NPS）。',
          en: 'Moves beyond spec sheets by anchoring on human stories and everyday light; post-launch, deploys sustain-phase micro-topics (portrait, low-light, telephoto) and user co-creation to turn tech prowess into organic NPS advocacy.',
        },
        channels: {
          zh: '核心触点：人文影像短片 · 社媒持续期小话题 · 城市影像快闪与用户共创',
          en: 'Touchpoints: Human-interest films · Sustain social topics · Urban photo pop-ups',
        },
      },
      {
        index: '02',
        audience: {
          zh: '行业、公关与渠道伙伴',
          en: 'Industry, PR & Channels',
        },
        headline: {
          zh: '「以专业艺术审美定义移动影像高度，用全生命周期大事件势能拉升高端心智溢价。」',
          en: '“Defining mobile imaging stature through artistic taste and full-lifecycle tentpole momentum.”',
        },
        tactics: {
          zh: '以高定影像审美与权威艺术圈层合作建立高端心智锚点，拉通国际影展、大师影像巡展与多端口统一公关主线；统筹预热、发布、续销全周期节奏及海内外渠道标准化物料包，保障全链路高一致性落地。',
          en: 'Establishes premium stature through high-taste visual curation, master artist partnerships, and unified executive PR—orchestrating pre-launch, launch, and sustain cadences alongside standardized global channel GTM kits.',
        },
        channels: {
          zh: '核心触点：国际影像大展与大师联名 · 高端公关主线 · 全球渠道 GTM 物料包',
          en: 'Touchpoints: Global photo exhibitions · Executive PR · Global GTM kits',
        },
      },
      {
        index: '03',
        audience: {
          zh: '专业摄影师与硬核极客',
          en: 'Pro Photographers & Enthusiasts',
        },
        headline: {
          zh: '「大底光学 × 潜望长焦 × 色彩科学：极端光比与全链路无修饰原片直出验证。」',
          en: '“Large-format optics × periscope telephoto × color science—verified via unedited extreme-lighting comparisons.”',
        },
        tactics: {
          zh: '以技术真实为不可逾越的底线，围绕极端夜景、舞台长焦、自然肤色还原等高难度场景建立同条件无修饰原片对照体系，联动摄影师实战共创与海内外权威垂媒深度拆解，夯实硬核科技力信任。',
          en: 'Holds technical truth as a non-negotiable baseline—pairing extreme night, stage telephoto, and natural skin-tone unedited RAW benchmarks with pro workshops and independent global tech reviews to earn deep credibility.',
        },
        channels: {
          zh: '核心触点：官方实拍影像库 · 海内外垂媒深测 · 摄影师实战工作坊与技术拆解',
          en: 'Touchpoints: Real-footage hub · Global tech reviews · Pro workshops & teardowns',
        },
      },
    ],
  },
  {
    id: 'optical',
    tag: {
      zh: '已验证实战 · 车载 × 安防 × 宠物可视影像',
      en: 'Proven in Market · Auto × Security × Pet Optics',
    },
    title: {
      zh: '多场景光学硬件实战矩阵（车载暗光 × 小米安防双摄 × 宠物可视摄像头）',
      en: 'Multi-Category Optical Hardware Matrix (Automotive × Security × Visual Pet Cams)',
    },
    subtitle: {
      zh: '横跨行车记录仪暗光夜视、小米门铃/摄像机双摄安防与米家宠物可视摄像头三大光学终端，经 6,000 万+ PV 影像战役、93.37 交付评分与 +269.85% 详情转化反复验证。',
      en: 'Field-proven across automotive night optics, Xiaomi dual-cam security, and Mijia visual pet cameras—validated by 60M+ event PV, 93.37 QA score, and +269.85% JD conversion lift.',
    },
    tiers: [
      {
        index: '01',
        audience: {
          zh: '大众消费者（场景情绪翻译）',
          en: 'Mass Consumers (Emotional Clarity)',
        },
        headline: {
          zh: '「夜间拍清车牌、门外死角一眼看清、出差也能随时看见毛孩子安心干饭。」',
          en: '“Crisp night plates on the road, blind-spot clarity at the door, and warm pet moments away from home.”',
        },
        tactics: {
          zh: '按光学场景定制情绪语言：车载以《云南色彩之旅》《南疆行》升维沿途光影记忆；安防把 5MP 双摄/180° 广角译为全天候护家安心；宠物可视摄像头把暗光监控译为异地陪伴温情，驱动自然口碑与京东转化 +269.85%。',
          en: 'Tailors visual emotion per optical arena: journey artistry for automotive, round-the-clock door security for Xiaomi dual-cams, and warm companionship for visual pet feeders—fueling organic NPS and +269.85% JD conversion.',
        },
        channels: {
          zh: '核心触点：人文影像短片 · 电商可视化详情页 · 抖音/微博/小红书 · 线下快闪',
          en: 'Touchpoints: Human films · Visualized PDPs · Social storytelling · Offline pop-ups',
        },
      },
      {
        index: '02',
        audience: {
          zh: '行业、公关与全球渠道',
          en: 'Industry, PR & Global Channels',
        },
        headline: {
          zh: '「以专业艺术审美定义光学硬件天花板，让双品牌五品类在 10+ 供应商手里输出同一种视觉语言。」',
          en: '“Defining optical hardware ceilings with art-grade taste—one unified visual language across 10+ studios.”',
        },
        tactics: {
          zh: '联合陈荣辉与影像上海艺博会建立专业背书，携程 2 万元置换 320 家门店广告机撬动线下势能；小米生态链「拾柴」五道审核一次过审（93.37 分），输出国内与 Global 高一致性物料包。',
          en: 'Pairs Chen Ronghui & Photofairs curation with Trip.com 320-store O2O reach, first-pass 5-gate Xiaomi Shichai approval (93.37 QA), and synchronized China/Global launch kits.',
        },
        channels: {
          zh: '核心触点：Photofairs 展陈 · 行业公关 · 小米生态与 Global 渠道资产包',
          en: 'Touchpoints: Photofairs · Trade PR · Xiaomi & Global channel asset kits',
        },
      },
      {
        index: '03',
        audience: {
          zh: '极客与专业影像人群',
          en: 'Enthusiasts & Pro Reviewers',
        },
        headline: {
          zh: '「Sony IMX678 + STARVIS 2 × 双摄夜视：全链路无修饰原片直出与透明规格边界。」',
          en: '“Sony IMX678 + STARVIS 2 × Dual-Cam Night Vision—verified via unedited raw frames and honest spec boundaries.”',
        },
        tactics: {
          zh: '6,000km 实测 + 13 项暗光/逆光/高速同场景无修原片对照 + PCWorld 海外专业评测交叉验证，并严守「能演示 vs 能承诺」的合规边界，打造行业首个 4K 实拍内容平台沉淀硬核信任。',
          en: '6,000 km road tests, 13 unedited benchmarks, independent PCWorld audits, transparent spec boundaries, and the industry’s first 4K real-footage hub.',
        },
        channels: {
          zh: '核心触点：4K 实拍影像平台 · 垂媒深度评测 · PCWorld 海外权威媒体',
          en: 'Touchpoints: 4K real-footage hub · Tech media teardowns · PCWorld',
        },
      },
    ],
  },
];

export const globalSynergyPillars: GlobalSynergyPillar[] = [
  {
    index: '01',
    code: 'GLOBAL MASTER',
    title: {
      zh: '全球统一主张与技术真实红线',
      en: 'Unified Global Master & Technical Truth',
    },
    detail: {
      zh: '拉通产品、研发、法务与公关视角，输出国内与海外一致的传播主线与合规证据链，守住科技力表达真实底线。',
      en: 'Aligns product, R&D, legal, and PR around one verifiable master narrative across domestic and global markets.',
    },
  },
  {
    index: '02',
    code: 'MULTI-REGION',
    title: {
      zh: '时区、语言与文化本地化协同',
      en: 'Multi-Region Timezone & Cultural Localization',
    },
    detail: {
      zh: '统筹中英双语详情页、海外评测验证与区域视觉适配，确保 Global 同步发布节点精准对齐且不失品牌调性。',
      en: 'Synchronizes bilingual PDPs, overseas review verification, and regional visual adaptation without diluting brand taste.',
    },
  },
  {
    index: '03',
    code: 'O2O TOUCHPOINTS',
    title: {
      zh: '线上线下与 PR / GTM 整合编排',
      en: 'Online-to-Offline & Multi-Touchpoint Orchestration',
    },
    detail: {
      zh: '贯通新品大事件、艺博会/快闪线下体验、持续期小话题与官网/社媒/电商多端口承接，避免传播与转化断层。',
      en: 'Connects tentpole launches, offline exhibitions/pop-ups, sustain-phase social beats, and owned/retail conversion hubs.',
    },
  },
  {
    index: '04',
    code: 'ATTRIBUTION',
    title: {
      zh: '分市场评估与可复用资产沉淀',
      en: 'Market Attribution & Reusable Playbook Assets',
    },
    detail: {
      zh: '建立上市后二次审计、漏斗诊断与口碑/NPS 追踪机制，将单次战役经验固化为跨系列可复制 SOP 与品牌资产。',
      en: 'Turns post-launch audits, funnel diagnostics, and word-of-mouth signals into repeatable SOPs across product generations.',
    },
  },
];
