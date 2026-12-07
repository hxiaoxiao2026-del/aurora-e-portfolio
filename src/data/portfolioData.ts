export const PORTFOLIO_ROOT = 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora';
export const PORTFOLIO_WORKS_URL = `${PORTFOLIO_ROOT}/#projects`;
export const PORTFOLIO_B_ASSETS = 'https://hxiaoxiao2026-del.github.io/aurora-B-portfolio/assets/portfolio';
export const PORTFOLIO_C_ROOT = 'https://hxiaoxiao2026-del.github.io/aurora-C-portfolio';
export const YUNNAN_4K_COVER_URL = `${import.meta.env.BASE_URL}assets/aistudio/image_94429f23.png`;
export const CASE_01_COVER_URL = `${import.meta.env.BASE_URL}assets/aistudio/image_0313dbc4.png`;
export const A810_LAUNCH_STAGE_URL = `${import.meta.env.BASE_URL}assets/aistudio/image_deca4bd6.png`;

export const CANDIDATE_PROFILE = {
  name: '黄友情',
  englishName: 'Aurora',
  location: '中国 · 上海（支持上海 / 北京机会）',
  kicker: '资深品牌营销专家 · 品牌事件 / 跨界 IP / S 级战役全链路操盘',
  roleBadge: '小米生态链市场策划主管 × 4A 广告创意策划',
  phone: '15870621206',
  email: '2464686132@qq.com',
  educationShort: '南昌大学（211）· 广告学学士 · GPA 3.6/4.0',
  portraitUrl: `${PORTFOLIO_ROOT}/images/aurora-portrait.jpg`,
  headline: '以 4A 创意审美与 S 级 PM 掌控力，操盘高声量品牌事件',
  subheadline:
    '8 年+ 品牌营销与内容创意实战，横跨 4A 广告（明星 TVC 与 To B 精密医疗/重工专业叙事）与小米生态链 11 款 S 级产品全案操盘。专注年度脉冲式品牌事件、体育与艺术跨界 IP 故事线、品牌文创周边体系与数据复盘增长，并深度实践生成式 AI 与 Vibe Coding 交互原型交付。',
};

export interface ProofMetric {
  value: string;
  label: string;
  note: string;
}

export const HERO_METRICS: ProofMetric[] = [
  {
    value: '6,000万+',
    label: '跨界影像事件代表 PV',
    note: 'A810 摄影跨界 6,000万+ PV · M800《云南色彩之旅》400万+ PV',
  },
  {
    value: '11款',
    label: 'S 级新品与全球双线上市',
    note: '多款常居品类热卖榜第一，输出 52 份核心策划案与 1,000+ 物料',
  },
  {
    value: '+269.85%',
    label: '复盘方法论落地转化实测',
    note: 'A810 诊断沉淀至 A810 Pro 首月改版：京东转化 +269.85%、天猫 +115.63%',
  },
  {
    value: '30+ / 17支',
    label: '4A 提案与精选品牌成片',
    note: '含苏炳添、海清跨界 TVC 及西门子超声、中联重科等 To B 专业影片',
  },
];

export interface JdProofItem {
  lead: string;
  detail: string;
}

export interface JdDimension {
  id: string;
  number: string;
  tabLabel: string;
  jdTitle: string;
  auroraCapability: string;
  featureImage?: {
    url: string;
    caption: string;
  };
  keyProofs: JdProofItem[];
  calibrationNote?: string;
  evidenceLinks: { label: string; url: string }[];
  relatedCaseId: string;
}

export const JD_DIMENSIONS: JdDimension[] = [
  {
    id: 'annual-events',
    number: '01',
    tabLabel: '年度事件统筹',
    jdTitle: '年度脉冲式品牌事件与三端战略统筹',
    auroraCapability:
      '统筹年度品牌梳理与 12 章节品牌战略总纲，构建「4 大季度脉冲事件 + 17 场三级配资节点」日历与 CIS 统一审校闸口。',
    keyProofs: [
      {
        lead: '4 大季度旗舰事件',
        detail: '统筹发布会、摄影季、粉丝季与冬季出行全触点落地，拉高全年品牌声量峰值。',
      },
      {
        lead: '17 场三级资源配资',
        detail: '按重要/次要/日常分级铺排全年节点，协同多业务线 PR 与自媒体矩阵。',
      },
      {
        lead: '年度品牌梳理与 CIS 基准',
        detail: '统一品牌定位、核心话语与传播口径，建立市场/设计/电商统一 Brief 与十大品牌印记审校基准。',
      },
    ],
    evidenceLinks: [
      {
        label: '查看「市场传播策略」原案',
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/`,
      },
    ],
    relatedCaseId: 'annual-brand-strategy',
  },
  {
    id: 'cross-industry-ip',
    number: '02',
    tabLabel: '大事件与跨界',
    jdTitle: '旗舰发布会、户外点位策略与跨界 IP 事件',
    auroraCapability:
      '打通旗舰发布会、艺术/体育跨界与海内外户外点位全链路，把硬核硬件实力转化为高审美、高破圈的品牌大事件。',
    featureImage: {
      url: A810_LAUNCH_STAGE_URL,
      caption:
        '70mai A810「影像至上，索见不凡」旗舰发布会光学标定影棚舞台实景（2023.05）',
    },
    keyProofs: [
      {
        lead: 'A810「影像至上，索见不凡」旗舰发布会',
        detail:
          '2023.05 行业首发索尼 STARVIS 2 IMX678 与自研 MCSS 色彩算法，以光学标定巨幕影棚实景打破参数堆砌，助推 618 预售登顶品类前列。',
      },
      {
        lead: '户外点位策略 · 按人群动线选点',
        detail:
          '上海候车亭 + 车牌广告不做全域铺量，按“谁会买车”反推动线：车管所 3 个分所、吴中路/沪南路/沪青平 4S 店集群、三大汽配城与旧机动车交易市场定向投放；海外延伸至东南亚/欧洲核心干道大牌、公交车身与车展展陈。',
      },
      {
        lead: 'A810 艺术跨界 · 6,000万+ PV',
        detail:
          '联手摄影大师陈荣辉与《南疆行》6,000km 实测，对接国家地理与影像上海艺博会。',
      },
      {
        lead: '明星 15s 跨界 TVC & 云南色彩专题',
        detail:
          '操盘顺丰同城 × 苏炳添、德业 × 海清品牌 TVC，及 M800 × 数字尾巴《云南色彩之旅》（400万+ PV）。',
      },
    ],
    evidenceLinks: [
      {
        label: '查看「联合宣发」全案',
        url: `${PORTFOLIO_ROOT}/projects/joint-promotion/`,
      },
      {
        label: '查看「影视 TVC 展映」',
        url: `${PORTFOLIO_ROOT}/projects/video-tvc/`,
      },
    ],
    relatedCaseId: 'a810-cross-industry',
  },
  {
    id: 'brand-merch-ip',
    number: '03',
    tabLabel: '品牌文创周边',
    jdTitle: '企业 IP 0-to-1 孵化与文创周边体系',
    auroraCapability:
      '从 0 到 1 打造企业 IP「MaiX 迈克斯」星际小熊，打通角色规范、品牌动画、快闪周边与硬件实体品控全链路。',
    keyProofs: [
      {
        lead: '标准化 2D / 3D 资产库',
        detail: '完成 MaiX 角色世界观、衍生模型规范与品牌主题动画短片监制。',
      },
      {
        lead: '三阶段快闪与周边运营',
        detail: '角色亮相造势 → 线下快闪与实用周边破圈 → 社群文化与新品续篇沉淀。',
      },
      {
        lead: '实体工艺与打样验收',
        detail: '叠加智能门铃等 S 级包材打样经验，严控屏幕形象到实物的材质质感。',
      },
    ],
    evidenceLinks: [
      {
        label: '查看「MaiX IP 营销」全案',
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/`,
      },
    ],
    relatedCaseId: 'maix-ip-merch',
  },
  {
    id: 'visual-ooh-transfer',
    number: '04',
    tabLabel: '视觉与高频触点',
    jdTitle: '大画幅审美、海外 OOH 与 To B/C 叙事',
    auroraCapability:
      '4A 影视工业底座 + 1,000+ 商业视觉把关，覆盖大屏「3 秒钩子」适配验收、明星大片与西门子/中联重科 To B 影片。',
    keyProofs: [
      {
        lead: '「3 秒钩子 → 大屏」适配与验收标准',
        detail:
          '负责 A810 户外大屏多比例画面适配与上刊验收，协同上海候车亭/车牌及东南亚/欧洲干道大牌、公交车身统一大画幅视觉标准。',
      },
      {
        lead: '70mai 官网与 4K 平台首创',
        detail: '主导品牌国内官网重构并首创 4K 实拍影像平台，把关全平台视觉底线。',
      },
      {
        lead: '17 支品牌片 · 103 张商业海报',
        detail: '站内直接展映 7 支高清代表片与大画幅海报，一眼检验创意与排版水准。',
      },
    ],
    evidenceLinks: [
      {
        label: '查看「103 张平面海报库」',
        url: `${PORTFOLIO_ROOT}/projects/ecommerce-collection/`,
      },
      {
        label: '查看「70mai 4K 品牌官网」',
        url: `${PORTFOLIO_ROOT}/projects/brand-website/`,
      },
    ],
    relatedCaseId: 'agency-tvc-visual',
  },
  {
    id: 'pm-risk-control',
    number: '05',
    tabLabel: 'PM 统筹与风控',
    jdTitle: '高压并发下的主 PM 排期与供应商风控',
    auroraCapability:
      '主导 11 款小米生态链 S 级新品零延误上市，单 SKU 最高操盘预算 300万+，统筹 10+ 家创意/制作/媒体供应商与熔断替换预案。',
    keyProofs: [
      {
        lead: 'BW500 全球双线 · 熔断换商',
        detail: '中途接盘 4 品并发，直连小米项目组切换战略一级供应商，海内外按期验收。',
      },
      {
        lead: '门铃 4 / 4 Pro · 1.3× 预算抢跑',
        detail: '上市提前 1 个月红线下重构排期与 3D 复用，双品稳居品类热卖榜前列。',
      },
      {
        lead: '米家宠物双品 · 跨春节守线',
        detail: '3 个月跨停工期冲刺，建 4 维定价算账模型并拉通水粮全家桶联购。',
      },
    ],
    evidenceLinks: [
      {
        label: '查看「GTM 产品策划」12 款案卷',
        url: `${PORTFOLIO_ROOT}/projects/product-planning/`,
      },
    ],
    relatedCaseId: 'xiaomi-s-level-pm',
  },
  {
    id: 'review-and-ai',
    number: '06',
    tabLabel: '复盘闭环与 AI',
    jdTitle: '量化复盘、舆情监测与 Vibe Coding 活原型',
    auroraCapability:
      '打通「声量监测 × 效果复盘 × 转化实测」三层归因闭环，并日常混用大模型与 Vibe Coding 天级交付策略交互原型。',
    keyProofs: [
      {
        lead: 'A810 Pro 首月转化翻倍实测',
        detail: '六维复盘落地改版：京东转化 +269.85%、天猫转化 +115.63%（跳出率 -18.20%）。',
      },
      {
        lead: '声量监测与效果投放闭环',
        detail: '落地 Meltwater 在线媒体监测月度复盘；主导什么值得买 4–7 月投放结案（年度媒体采买 52.2 万）。',
      },
      {
        lead: 'Vibe Coding 可交互活原型',
        detail: '日常混用 ChatGPT / Gemini / Codex，将喂食器 2 盲区对比与 BW500 解危推演天级落地为活原型。',
      },
    ],
    evidenceLinks: [
      {
        label: '查看「A810 策略与六维复盘」',
        url: `${PORTFOLIO_ROOT}/projects/product-planning/`,
      },
      {
        label: '查看「策略复盘与风控机制」',
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/`,
      },
    ],
    relatedCaseId: 'a810-cross-industry',
  },
];

export type CaseCategory = 'all' | 'events' | 'ip' | 'pm' | 'visual';

export interface CaseGalleryImage {
  url: string;
  caption: string;
  fit?: 'cover' | 'contain';
}

export interface CaseFourPartStory {
  background: string;
  difficulty: string;
  breakthrough: string;
  result: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  category: Exclude<CaseCategory, 'all'>;
  categoryLabel: string;
  featured?: boolean;
  title: string;
  subtitle: string;
  sportsNote?: string;
  roleAndPeriod: string;
  jdTags: string[];
  heroMetric: string;
  heroMetricNote: string;
  compactMetrics?: string[];
  coverImage?: string;
  coverFit?: 'cover' | 'contain';
  videoPreview?: {
    title: string;
    mp4Url: string;
    bilibiliEmbedUrl?: string;
    posterUrl: string;
    durationNote: string;
  };
  galleryImages: CaseGalleryImage[];
  fourPartStory?: CaseFourPartStory;
  challenge: string;
  strategyAndActions: string[];
  pmAndRiskControl: string;
  verifiedResults: string[];
  externalLinks: { label: string; url: string }[];
}

export const CASE_CATEGORIES: { id: CaseCategory; label: string }[] = [
  { id: 'all', label: '全部核心战役' },
  { id: 'events', label: '品牌事件与跨界' },
  { id: 'ip', label: '品牌 IP 与文创' },
  { id: 'pm', label: 'S 级全球 PM 操盘' },
  { id: 'visual', label: 'TVC 与 To B 视觉' },
];

export const FLAGSHIP_CASES: CaseStudy[] = [
  {
    id: 'a810-cross-industry',
    number: '01',
    category: 'events',
    categoryLabel: '跨界影像大事件 · 艺术背书与六维复盘',
    featured: true,
    title: '70mai A810 × 陈荣辉 ×《南疆行》& M800《云南色彩之旅》',
    subtitle: '把硬件参数做成大众爱转发的公路影像美学事件，并以六维复盘拉动迭代旗舰转化翻倍',
    roleAndPeriod: '联合宣发与 GTM 核心主策划 · 七十迈',
    jdTags: ['A810 旗舰发布会', '6,000万+ PV 跨界事件', '海外 OOH 视觉协同', 'A810 Pro 转化 +269.85%'],
    heroMetric: '6,000万+ PV · +269.85%',
    heroMetricNote:
      'A810 摄影跨界 6,000万+ PV（另有 M800《云南色彩之旅》400万+ PV）；复盘落地 A810 Pro 首月京东转化 +269.85%、天猫 +115.63%',
    coverImage: CASE_01_COVER_URL,
    coverFit: 'cover',
    videoPreview: {
      title: '70mai M800《云南色彩之旅》1080p HD 原片',
      mp4Url: `${PORTFOLIO_ROOT}/projects/product-planning/m800-footage/yunnan-1080p.mp4`,
      bilibiliEmbedUrl:
        'https://player.bilibili.com/player.html?bvid=BV1Lz421X7rk&aid=1351151510&cid=1454454524&page=1&high_quality=1&danmaku=0&autoplay=1',
      posterUrl: YUNNAN_4K_COVER_URL,
      durationNote: 'B站 1080p 高清原片直出',
    },
    galleryImages: [
      {
        url: A810_LAUNCH_STAGE_URL,
        caption: '70mai A810「影像至上，索见不凡」4K 旗舰发布会光学标定巨幕影棚实景（2023.05）',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/4-cover-1120.webp`,
        caption: '70mai A810 × 纪实摄影大师陈荣辉跨界态度短片主画面',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/joint-promotion/a810-photography.preview.webp`,
        caption: 'A810 摄影跨界事件与中关村在线《南疆行》6,000 公里长途实测原案',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/joint-promotion/photo-fair-poster.preview.webp`,
        caption: '影像上海艺术博览会（PHOTOFAIRS Shanghai）与国家地理展陈资源对接',
        fit: 'contain',
      },
      {
        url: YUNNAN_4K_COVER_URL,
        caption: 'M800 × 数字尾巴《云南色彩之旅》4K 实拍专题事件（产出 400 万+ PV）',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_B_ASSETS}/gtm-a810-funnel.webp`,
        caption: 'A810 六维上市交叉复盘：漏斗转化、海外 PCWorld 评测对齐与优化项沉淀',
        fit: 'contain',
      },
    ],
    challenge:
      '旗舰车载影像长期陷入“堆芯片参数”的同质化行活，用户无感且不愿转发；同时 4K 实拍画质极易在电商详情页被压缩失真，海外评测亦指出前后双录画质预期差与价格口径混杂问题。',
    strategyAndActions: [
      'A810 旗舰发布会与全球视觉定调：2023.05 围绕「影像至上，索见不凡」主题首发索尼 STARVIS 2 IMX678 与自研 MCSS 算法，以光学标定巨幕影棚实景拉满科技质感，并协同东南亚/欧洲等海外核心市场户外大牌与交通媒体统一大画幅视觉。',
      '社会情绪与高阶艺术破圈：切入“公路人文大片”天然社交情绪，联手摄影大师陈荣辉定调艺术审美，对接影像上海艺术博览会与国家地理；联合中关村在线完成 6,000km《南疆行》实测，并延续至 M800 × 数字尾巴《云南色彩之旅》。',
      '能演示 vs 能承诺复盘反哺：逐条核对官网、详情页与海外 PCWorld 评测定位 4 处转化摩擦，将“用户语言 + 首屏嵌入式对比 + 透明参数承诺”落地 A810 Pro 改版，以首月成交跃升验证策略闭环。',
    ],
    pmAndRiskControl:
      '从 0–100 统筹媒体共创、长途实测拍摄、摄影师访谈片监制与电商转化承接；在复盘体系中严格分离先行指标（样片有效播放/商详访问）与滞后指标（净销量/毛利/退货率），避免虚荣指标自嗨。',
    verifiedResults: [
      'A810 联合宣发及摄影合作产出 6,000 万+ PV，M800 × 数字尾巴《云南色彩之旅》产出 400 万+ PV',
      '复盘方法论直接落地 A810 Pro 详情页改版首月（对比 M800）：天猫转化率 2.76%（+115.63%）、跳出率 49.16%（-18.20%）；京东转化率 5.03%（+269.85%）',
      '固化“核心技术词 + 同场景无修实拍 + 透明边界承诺”可复用事件打法',
    ],
    externalLinks: [
      {
        label: '查看原作品集「联合宣发」深度案卷',
        url: `${PORTFOLIO_ROOT}/projects/joint-promotion/`,
      },
      {
        label: '查看「A810 GTM 与六维复盘」',
        url: `${PORTFOLIO_ROOT}/projects/product-planning/`,
      },
    ],
  },
  {
    id: 'annual-brand-strategy',
    number: '02',
    category: 'events',
    categoryLabel: '12 章节战略总纲 · 全年 4 大脉冲式大事件',
    title: '七十迈年度品牌整合传播战略、CIS 体系与四大季度事件',
    subtitle: '同步定义消费、渠道、生态三端认知，建立 17 场三级配资节点与月度/半年度风控闭环',
    roleAndPeriod: '市场策划主管 · 七十迈',
    jdTags: ['12 章节战略总纲', '四大脉冲式事件', 'CIS 与十大品牌印记', '组织协同风控'],
    heroMetric: '4大事件 · 17节点',
    heroMetricNote: '重要/次要/日常三级配资覆盖全年 17 场营销节点，沉淀统一审校 SOP 与品牌十大印记',
    coverImage: `${PORTFOLIO_ROOT}/projects/marketing-strategy/brand-events.preview.webp`,
    coverFit: 'cover',
    galleryImages: [
      {
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/brand-events.preview.webp`,
        caption: '全年四大脉冲式大事件（发布会/摄影季/粉丝季/冬季趣味出行）与长线运营规划',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/brand-positioning.preview.webp`,
        caption: '消费端 / 行业渠道 / 生态体系三层品牌定位与价值拆解原稿',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/workflow.preview.webp`,
        caption: '市场、设计与电商三方统一 Brief 模板、审校节点与十大品牌印记',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/strategy-review.preview.webp`,
        caption: '月度复盘、半年度品牌调研及渠道过渡/高频产能风控预案',
        fit: 'contain',
      },
    ],
    challenge:
      '生态链企业向独立技术品牌演进过程中，消费端、行业渠道与生态端易产生认知割裂，且车载、储能与智能生活多业务线并进带来内容产能瓶颈与视觉风格失控风险。',
    strategyAndActions: [
      '年度品牌梳理与 CIS 治理：输出 12 章节战略总纲，统一品牌定位、核心话语与传播口径；界定消费端、渠道端与生态端三层定位，建立 CIS 校验节点并沉淀“品牌十大印记”。',
      '脉冲式大事件 + 矩阵长线运营：以四大季度旗舰品牌事件拉高全年声量峰值，按重要/次要/日常三级配资模型铺排 17 场节点，并统筹什么值得买 4–7 月等垂媒投放与结案复盘（年度媒体采买 52.2 万）。',
      '舆情监测与风控闭环：采购并落地 Meltwater 在线媒体监测平台建立声量/舆情月度复盘，同步将渠道过渡期风险与高频产能预案写入总纲，保障策略可跟踪、可归因。',
    ],
    pmAndRiskControl:
      '建立跨部门统一 Brief 模板与审校闸口，统筹全平台 BGC 内容准确性与品牌一致性，推动团队从“单点救火执行”升级为“体系化品牌资产运营”。',
    verifiedResults: [
      '落地年度品牌梳理与 12 章节战略母本，成为多产品线战役、代理 Brief 与物料审校统一基准',
      '累计输出 52 份核心策划案、1,000+ 份视觉物料、16+ 条品牌影片，并跑通 Meltwater 月度声量监测与效果投放复盘机制',
    ],
    externalLinks: [
      {
        label: '查看原作品集「市场传播策略」全案',
        url: `${PORTFOLIO_ROOT}/projects/marketing-strategy/`,
      },
    ],
  },
  {
    id: 'maix-ip-merch',
    number: '03',
    category: 'ip',
    categoryLabel: '企业 IP 0-to-1 · 文创周边与线下快闪',
    title: 'MaiX 迈克斯企业 IP 打造、动画短片与三阶段文创运营体系',
    subtitle: '以拟人化星际小熊承载品牌温度，串联线下快闪、实用周边礼赠与社群长效沉淀',
    roleAndPeriod: 'IP 策划负责人 · 七十迈',
    jdTags: ['企业 IP 孵化', '品牌动画短片', '线下快闪与周边福利', '实体品质管控'],
    heroMetric: '0 → 1 IP 生态',
    heroMetricNote: '涵盖角色世界观、2D/3D 规范、品牌动画短片与三阶段周边/快闪/社群运营方案',
    coverImage: `${PORTFOLIO_ROOT}/projects/ip-marketing/video-poster.webp`,
    coverFit: 'cover',
    videoPreview: {
      title: 'MaiX 迈克斯品牌 IP 主题动画短片',
      mp4Url: `${PORTFOLIO_ROOT}/projects/ip-marketing/maix.mp4`,
      posterUrl: `${PORTFOLIO_ROOT}/projects/ip-marketing/video-poster.webp`,
      durationNote: '站内可播 · HD IP 动画正片',
    },
    galleryImages: [
      {
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/video-poster.webp`,
        caption: 'MaiX 迈克斯星际小熊 3D 品牌动画主视觉画面',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/character-story.preview.webp`,
        caption: 'MaiX 迈克斯星际小熊角色设定与世界观故事线原案',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/dashcam-edition.preview.webp`,
        caption: 'IP 与硬件产品、定制周边衍生品场景融合设计',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/animation-still.preview.webp`,
        caption: 'MaiX 品牌动画短片视觉质感与动态分镜演绎',
        fit: 'cover',
      },
    ],
    challenge:
      '硬科技品牌在新品发布窗口之外普遍缺乏有情绪温度的品牌超级符号与实体触点载体，难以低成本激发用户自发社交传播与长期情感粘性。',
    strategyAndActions: [
      '人格化超级符号与资产标准化：以调皮、机智的星际小熊「MaiX 迈克斯」承载品牌性格，统筹 2D 线稿、3D 标准及定制延展模型与品牌动画短片落地。',
      '三阶段长效运营路径：① 角色亮相期建立第一眼辨识度；② 扩散破圈期联动线下快闪事件、兼具品牌性与实用性的周边福利及跨界联合营销；③ 深化沉淀期融入新品发布续篇与社群文化。',
      '可迁移至高规格客户文创的方法论：围绕目标客群日常高频办公、商旅与行业大会场景打造质感文创周边，让周边成为持续触达与品牌记忆载体。',
    ],
    pmAndRiskControl:
      '统筹原画、3D 建模、动画制片与实体物料打样规范，叠加在硬件项目中积累的包材结构与材质验收经验，确保屏幕形象到实体文创“不走样、有质感”。',
    verifiedResults: [
      '完成企业级品牌 IP 从定位、2D/3D 规范、动画短片到三阶段线下快闪与周边运营体系的完整落地',
      '沉淀「需求洞察—创意设计—打样生产—客户发放与社群运营」完整文创周边方法模型',
    ],
    externalLinks: [
      {
        label: '查看原作品集「MaiX IP 营销」全案',
        url: `${PORTFOLIO_ROOT}/projects/ip-marketing/`,
      },
    ],
  },
  {
    id: 'xiaomi-s-level-pm',
    number: '04',
    category: 'pm',
    categoryLabel: 'S 级全球双线上市 · 极限红线与供应商熔断风控',
    title: '小米智能门铃 4 Pro 双发抢跑 & 室外摄像机 BW500 全球双线',
    subtitle: '1.3× 预算提前 1 个月交付双旗舰，中途接盘启动供应商熔断预案守住全球同步节点',
    roleAndPeriod: '核心项目主 PM / GTM 统筹 · 七十迈（小米生态链）',
    jdTags: ['W1–W8 跨团队排期', '供应商熔断替换', '1.3× 预算双 SKU 复用', '4 维定价算账'],
    heroMetric: '11款 S 级 · 品类第一',
    heroMetricNote: '多款常居细分品类热卖榜第一；含提前 1 个月抢跑与国内/Global 双线交付实战',
    coverImage: `${PORTFOLIO_B_ASSETS}/xiaomi-doorbell-4pro-cover.webp`,
    coverFit: 'cover',
    galleryImages: [
      {
        url: `${PORTFOLIO_B_ASSETS}/xiaomi-doorbell-4pro-cover.webp`,
        caption: '小米智能门铃 4 Pro 旗舰双摄上市主视觉（1.3× 预算双机齐发）',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_B_ASSETS}/gtm-doorbell-workflow.webp`,
        caption: '智能门铃 4 系列 W1–W8 跨团队上市推进排期与里程碑管控实录',
        fit: 'contain',
      },
      {
        url: `${PORTFOLIO_B_ASSETS}/gtm-bw500-scene.webp`,
        caption: '小米室外摄像机 BW500 替换供应商后通过验收的户外视觉（国内 + Global 同步）',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/poster-showcase/mijia-feeder-2-01.webp`,
        caption: '米家宠物喂食器 2 可视版：跨春节 3 个月守线，“碗上黄金俯拍”带动水粮联购',
        fit: 'cover',
      },
    ],
    challenge:
      '复杂 S 级战役的真正考验在于高压突发变量：门铃 4 / 4 Pro 价格带相邻易互搏，且上市前移 1 个月、双品预算仅 1.3×；BW500 中途接盘并发 4 款新品、海内外双线交付中遭遇原供应商交付质量红灯；宠物双品则横跨春节工厂停工期。',
    strategyAndActions: [
      '门铃 4 / 4 Pro（双子星策略 + 资产复用）：切分“入门看门前”与“门前+地面快递死角全覆盖”5 秒阶梯卖点；重构 W1–W8 节拍，借模块化光影与 3D 镜头复用仅用 1.3× 预算同步交付双品详情页、3D 动画、外包装与众筹达人矩阵。',
      'BW500 全球双线（供应商熔断解危）：统筹国内天猫众筹与海外 Global 物料包，发现原供应商产出不达标后果断直连小米项目组触发供应商熔断替换，重排节点一次通过高标验收。',
      '米家宠物双品（四维定价 + 视觉差异化）：建立 BOM × 平台扣点 × ¥149 竞品锚点 × 生态毛利 4 维模型算清安全区；以“黄金眼俯拍碗口 0 盲区”击穿同质竞争，前置锁定春节前包材打样并打包“水粮全家桶”。',
    ],
    pmAndRiskControl:
      '沉淀「双 SKU 资产分层复用机制」与「高优先级项目供应商熔断替换预案」，在研发、小米产品项目组、宣发/大市场部与外部供应商之间充当单一责任接口（DRI），守住时间、预算与品质三条红线。',
    verifiedResults: [
      '主导 11 款小米/米家/70mai S 级新品零延误上市，门铃 4/4 Pro、BW500、宠物系列等多款稳居细分品类热卖榜第一',
      '门铃双品提前 1 个月高质量抢跑交付且预算严控在单品 1.3× 以内',
    ],
    externalLinks: [
      {
        label: '查看原作品集「GTM 产品策划」12 款全案',
        url: `${PORTFOLIO_ROOT}/projects/product-planning/`,
      },
      {
        label: '查看「电商详情页 3D 展示」',
        url: `${PORTFOLIO_ROOT}/projects/product-details/`,
      },
    ],
  },
  {
    id: 'agency-tvc-visual',
    number: '05',
    category: 'visual',
    categoryLabel: 'To B 医疗重工 × 4A 国民明星 TVC × 4K 官网',
    title: '顺丰同城（苏炳添）、西门子/中联重科 To B 影片与 70mai 4K 官网',
    subtitle: '横跨精密医疗/重工 B2B 信赖叙事、15s 国民体育跨界与 4K 官网/103 张高精平面视觉',
    sportsNote:
      '赛事侧补充：70迈 × 上海半程马拉松，以医疗急救骑行队官方用车合作落地，完成赛事场景植入与传播联动。',
    roleAndPeriod: '4A 创意策划 & 品牌视觉主导 · 顺动国际 × 七十迈',
    jdTags: ['苏炳添 15s 体育跨界', '上海半程马拉松合作', '西门子/中联重科 To B', '70mai 4K 官网重构'],
    heroMetric: '30+ 提案 · 17成片 · 103海报',
    heroMetricNote: '兼具 B2B 专业技术可视化精度、大众破圈 15s 记忆钩子、体育赛事联动与 4K 官方体验中枢把控力',
    coverImage: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/sf-sprint-cover-1120.webp`,
    coverFit: 'cover',
    videoPreview: {
      title: '顺丰同城急送 × 苏炳添 15s 体育跨界 TVC',
      mp4Url: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/sf-sprint.mp4`,
      posterUrl: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/sf-sprint-cover-1120.webp`,
      durationNote: '站内可播 · 1080p Full HD',
    },
    galleryImages: [
      {
        url: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/sf-sprint-cover-1120.webp`,
        caption: '顺丰同城 × 苏炳添 15s 体育跨界 TVC（极速视觉隐喻与高节奏剪辑）',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/deye-haiqing-cover-1120.webp`,
        caption: '德业家电 × 海清品牌 TVC（国民信任背书与现场竞标落地）',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/brand-website/images/homepage.preview.webp`,
        caption: '70mai 品牌国内官网 0-to-1 重构与信息架构落地',
        fit: 'cover',
      },
      {
        url: `${PORTFOLIO_ROOT}/projects/brand-website/images/x200-and-4k-gallery.preview.webp`,
        caption: '行业首个品牌 4K 实拍影像内容平台，直接向媒体与极客提供画质实证',
        fit: 'cover',
      },
    ],
    challenge:
      '无论是精密医疗超声仪器、重工机械与 4K 光学结构，还是 15 秒明星 TVC 与高流量大屏场景，都必须在极短注意力窗口内同时满足“专业决策者认可的技术精度”与“大众一眼记住的视觉高级感”。',
    strategyAndActions: [
      '国民体育与影视明星高效借势：在顺丰同城（苏炳添 15s）、德业（海清）与联合利华力士《沉醉星河》中精准提炼代言人特质与强记忆视觉钩子；赛事侧落地 70迈 × 上海半程马拉松医疗急救骑行队官方用车合作，完成赛事场景植入、现场物料与传播联动。',
      'To B 硬核科技可视化功底：在顺动 4A 与凡拓数创阶段操盘西门子超声仪器片、中联重科、中远海运与万科杭州汽车小镇，将精密成像原理与工业可靠性转化为精确分镜与三维 CG 脚本。',
      '官方数字中枢与平面视觉底线：0-to-1 主导 70mai 品牌官网信息架构重构并首创 4K 实拍影像平台，系统把控 103 张精选高质感海报与 M500《父女篇》、X200《特工篇》等多元影片形态。',
    ],
    pmAndRiskControl:
      '兼具 4A 乙方比稿提案/跟组制片功底与甲方市场统筹视角，能精准输出创意 Brief、高效筛选并管理顶级外部 Agency/导演团队，严守预算、排期与成片审美底线。',
    verifiedResults: [
      '累计主导及参与 30+ To B 与消费品牌 4A 创意提案、17 支精选品牌成片与 103 张商业视觉海报',
      '落地 70迈 × 上海半程马拉松医疗急救骑行队官方用车合作，补齐“体育赛事 + 产品场景”轻量跨界样本',
      '品牌官网与 4K 影像平台成为媒体引用、渠道洽谈与新品发布的长期权威中枢资产',
    ],
    externalLinks: [
      {
        label: '查看「影视 TVC」全集 17 支',
        url: `${PORTFOLIO_ROOT}/projects/video-tvc/`,
      },
      {
        label: '查看「103 张平面海报库」',
        url: `${PORTFOLIO_ROOT}/projects/ecommerce-collection/`,
      },
      {
        label: '查看「70mai 4K 品牌官网」',
        url: `${PORTFOLIO_ROOT}/projects/brand-website/`,
      },
    ],
  },
  {
    id: 'ctrip-member-day',
    number: '06',
    category: 'events',
    categoryLabel: '平台跨界 · 权益组合与置换',
    title: '携程旅游会员日 · 首席合作品牌',
    subtitle: '用 2 万元产品换回 320 家门店广告机与全端品牌权益',
    roleAndPeriod: '品牌跨界与权益谈判 · 七十迈',
    jdTags: ['携程超 A 级节点', '2 万元产品置换', '320 家门店广告机', '全端品牌权益'],
    heroMetric: '320 家门店 · 2 万元置换',
    heroMetricNote: '320 家 线下门店曝光 · 2 万元 产品置换 · ≥5 篇 自媒体矩阵',
    compactMetrics: ['320 家 线下门店曝光', '2 万元 产品置换', '≥5 篇 自媒体矩阵'],
    galleryImages: [],
    fourPartStory: {
      background:
        '携程会员日是其超 A 级活动，也是唯一线上线下联动的节点，品牌方想上车需要现金采买。',
      difficulty:
        '预算只有产品，没有媒介费；而平台要的是“能一起传播”的品牌，不是单纯买广告的甲方。',
      breakthrough:
        '不谈买量，谈资源互换——用 2 万元产品置换「首席合作品牌」身份，换回 APP 冠名 2 天、双端 banner、活动页品牌专区、自媒体矩阵 ≥5 篇，以及北京 120 家 + 上海 200 家门店广告机。',
      result:
        '以零媒介现金投入拿到全域曝光位，跑通“产品换资源”的置换模型，可复用于后续平台级合作。',
    },
    challenge:
      '携程会员日是其超 A 级活动，也是唯一线上线下联动的节点，品牌方想上车需要现金采买；而预算只有产品，没有媒介费。',
    strategyAndActions: [
      '资源互换谈判：不谈买量、谈联合传播，以 2 万元产品置换「首席合作品牌」身份。',
      '线上全端权益打包：落地 APP 冠名 2 天、APP / PC 双端 banner、活动页品牌专区联合活动与自媒体矩阵 ≥5 篇。',
      '线下高密度触点覆盖：同步拿下北京 120 家 + 上海 200 家共 320 家线下门店广告机曝光。',
    ],
    pmAndRiskControl:
      '围绕平台侧联合传播诉求拆解权益清单与交付节奏，以零媒介现金投入守住高杠杆资源置换边界。',
    verifiedResults: [
      '以 2 万元产品（零媒介现金）换回全端品牌权益 + 320 家京沪线下门店广告机 + ≥5 篇自媒体矩阵',
      '跑通可复用的“产品换资源”平台级合作模型，为后续跨界置换建立谈判定价基准',
    ],
    externalLinks: [],
  },
];

/* ================= Visual & Film Craft Screening Room Data (HD Verified) ================= */
export interface ScreeningFilm {
  id: string;
  category: string;
  brand: string;
  title: string;
  role: string;
  summary: string;
  resolutionSpec: string;
  coverUrl: string;
  mp4Url: string;
  bilibiliEmbedUrl?: string;
  hdExternalUrl?: string;
  hdExternalLabel?: string;
}

export const SCREENING_FILMS: ScreeningFilm[] = [
  {
    id: 'm800-yunnan',
    category: '媒体共创跨界专题片',
    brand: '70mai × 数字尾巴',
    title: '70mai M800《云南色彩之旅》原生高清正片',
    role: '专题创意策划 · 媒体联合统筹',
    summary: '跳出参数堆砌，以云南多地貌自然色彩实拍直证 4K 影像实力，联动数字尾巴复盘贡献超 400 万 PV。',
    resolutionSpec: 'B站 1080p 高清原片',
    coverUrl: YUNNAN_4K_COVER_URL,
    mp4Url: `${PORTFOLIO_ROOT}/projects/product-planning/m800-footage/yunnan-1080p.mp4`,
    bilibiliEmbedUrl:
      'https://player.bilibili.com/player.html?bvid=BV1Lz421X7rk&aid=1351151510&cid=1454454524&page=1&high_quality=1&danmaku=0&autoplay=1',
    hdExternalUrl: 'https://www.bilibili.com/video/BV1Lz421X7rk/',
    hdExternalLabel: 'B站 1080p 原画',
  },
  {
    id: 'sf-subingtian',
    category: '体育明星跨界 TVC',
    brand: '顺丰同城 × 苏炳添',
    title: '顺丰同城 × 苏炳添 15s 品牌 TVC',
    role: '4A 创意策划 · 脚本深化 · 拍摄协同',
    summary: '以“速度具象化”绑定国民短跑名将苏炳添，在 15 秒黄金传播节奏内完成品牌核心心智极速破壁。',
    resolutionSpec: '1080p Full HD',
    coverUrl: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/sf-sprint-cover-1120.webp`,
    mp4Url: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/sf-sprint.mp4`,
  },
  {
    id: 'a810-plus-tvc',
    category: '旗舰产品场景 TVC',
    brand: '70mai A810 Plus',
    title: 'A810 Plus 夜间停车安防场景片',
    role: '痛点脚本策划 · 夜间画质实拍监制',
    summary: '聚焦暗光停车剐蹭焦虑，用高辨识度 1080p 夜间实拍直接交付“看得清车牌”的确定性价值。',
    resolutionSpec: '1080p Full HD',
    coverUrl: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/1-cover-1120.webp`,
    mp4Url: `${PORTFOLIO_ROOT}/projects/product-planning/A810-Plus-TVC-1080p.mp4`,
  },
  {
    id: 'x800-super4k',
    category: '硬核科技视效片',
    brand: '70mai X800',
    title: 'X800 超级 4K 光影与结构科技片',
    role: '技术卖点转译 · 视效监制',
    summary: '将传感器与高帧率 4K 规格视觉化转译为电影级光影沉浸体验，支撑旗舰科技产品高端心智站位。',
    resolutionSpec: 'HD 高码率母流',
    coverUrl: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/14-cover-1120.webp`,
    mp4Url: `${PORTFOLIO_ROOT}/projects/product-planning/x800-marketing/super-4k.mp4`,
  },
  {
    id: 'maix-ip-film',
    category: '品牌 IP 动画短片',
    brand: '70mai · MaiX 迈克斯',
    title: 'MaiX 迈克斯企业 IP 品牌动画短片',
    role: 'IP 设定策划 · 品牌动画监制',
    summary: '以调皮机智的星际小熊承载品牌人格，串联产品发布、社群互动、文创周边与线下快闪记忆点。',
    resolutionSpec: 'HD 原片正流',
    coverUrl: `${PORTFOLIO_ROOT}/projects/ip-marketing/video-poster.webp`,
    mp4Url: `${PORTFOLIO_ROOT}/projects/ip-marketing/maix.mp4`,
  },
  {
    id: 'a810-chenronghui',
    category: '艺术大师跨界事件片',
    brand: '70mai × 摄影师陈荣辉',
    title: '70mai A810 × 陈荣辉影像美学态度片',
    role: '大师合作策划 · 内容监制',
    summary: '引入纪实摄影大师视角重构车载影像审美，配合《南疆行》长途路测，A810 联合宣发及合作产出 6,000 万+ PV。',
    resolutionSpec: '720p HD 母流',
    coverUrl: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/4-cover-1120.webp`,
    mp4Url: `${PORTFOLIO_ROOT}/projects/product-planning/a810-marketing/a810-film.mp4`,
  },
  {
    id: 'deye-haiqing',
    category: '国民影视明星 TVC',
    brand: '德业 Deye × 海清',
    title: '德业家电 × 海清品牌 TVC',
    role: '4A 创意提案 · 影视脚本 · 制片协同',
    summary: '切入家庭真实湿度痛点，借国民演员海清亲和力构建品牌信任感，完成从现场竞标中标到成片落地。',
    resolutionSpec: '720p HD 母流',
    coverUrl: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/deye-haiqing-cover-1120.webp`,
    mp4Url: `${PORTFOLIO_ROOT}/projects/video-tvc/curated/deye-haiqing.mp4`,
  },
];

export interface VisualPosterItem {
  id: string;
  series: string;
  title: string;
  note: string;
  imageUrl: string;
}

export const CURATED_POSTERS: VisualPosterItem[] = [
  {
    id: 'doorbell-4pro',
    series: '小米智能安防 · S 级旗舰',
    title: '小米智能门铃 4 Pro 超清双摄主视觉',
    note: '1.3× 预算双机齐发 · 一眼看清“门前 + 地面快递”双摄差异化价值',
    imageUrl: `${PORTFOLIO_ROOT}/projects/poster-showcase/02-智能门铃-4-Pro.webp`,
  },
  {
    id: 'a810-imx678',
    series: '70mai 4K 影像旗舰',
    title: '70mai A810 · 索尼 IMX678 暗光旗舰海报',
    note: '高对比科技光影语言 · 将核心传感器优势转化为大画幅视觉冲击',
    imageUrl: `${PORTFOLIO_ROOT}/projects/poster-showcase/23-A810-行车记录仪.webp`,
  },
  {
    id: 'x800-dark',
    series: '70mai 超级 4K 旗舰',
    title: '70mai X800 · 暗调精密工业质感主视觉',
    note: '克制高阶暗调光影 · 适配大屏投放与发布会主 KV 审美水准',
    imageUrl: `${PORTFOLIO_ROOT}/projects/poster-showcase/22-X800-行车记录仪.webp`,
  },
  {
    id: 'm800-color',
    series: '70mai 色彩影像专题',
    title: '70mai M800 · 4K 旗舰色彩与细节张力',
    note: '配合《云南色彩之旅》跨界事件，强化自然真实色彩记忆锚点',
    imageUrl: `${PORTFOLIO_ROOT}/projects/poster-showcase/70mai-m800-01.webp`,
  },
  {
    id: 'feeder-2',
    series: '米家智能生活 · 视觉差异化',
    title: '米家智能宠物喂食器 2 可视版场景视觉',
    note: '直击“碗上俯拍 0 盲区”核心安心痛点，推动水粮全家桶联购',
    imageUrl: `${PORTFOLIO_ROOT}/projects/poster-showcase/mijia-feeder-2-01.webp`,
  },
  {
    id: 'fountain-2',
    series: '米家智能生活 · 情绪视觉',
    title: '米家智能宠物饮水机 2 清爽家居实景海报',
    note: '以克制洁净的居家光影化解红海价格战，支撑小红书/抖音种草爆发',
    imageUrl: `${PORTFOLIO_ROOT}/projects/poster-showcase/16-米家智能宠物饮水机-2.webp`,
  },
];

export const WEBSITE_EXHIBITS = [
  {
    id: 'web-home',
    tag: '官方中枢 0-to-1 重构',
    title: '70mai 品牌国内官网首页与内容矩阵入口',
    description: '主导官网信息架构重构、核心品牌叙事、新品首发排期与开发联调验收，建立面向媒体、渠道与消费者的统一权威门户。',
    imageUrl: `${PORTFOLIO_ROOT}/projects/brand-website/images/homepage.preview.webp`,
    linkUrl: `${PORTFOLIO_ROOT}/projects/brand-website/`,
  },
  {
    id: 'web-4k',
    tag: '行业首创内容阵地',
    title: 'X200 产品专题与行业首个 4K 实拍影像内容平台',
    description: '将夜间、逆光、高速等无修原片结构化沉淀在官方阵地，让专业媒体与极客用户 3 秒直接验证硬核光学实力。',
    imageUrl: `${PORTFOLIO_ROOT}/projects/brand-website/images/x200-and-4k-gallery.preview.webp`,
    linkUrl: `${PORTFOLIO_ROOT}/projects/brand-website/`,
  },
  {
    id: 'web-m800',
    tag: '事件 × 产品融合专题',
    title: 'M800 旗舰专题页与《云南色彩之旅》内容融合',
    description: '打通跨界影像事件与产品卖点页，把 IMX 传感器与夜视算法转化为沉浸式视觉叙事，拉升高端机型认知与转化效率。',
    imageUrl: `${PORTFOLIO_ROOT}/projects/brand-website/images/m800.preview.webp`,
    linkUrl: `${PORTFOLIO_ROOT}/projects/brand-website/`,
  },
];

/* ================= Three-Audience Narrative Translator ================= */
export interface AudienceTranslation {
  id: string;
  audience: string;
  scenarioFocus: string;
  coreQuestion: string;
  strategy: string;
  proofCarrier: string;
  channels: string;
  sampleLine: string;
}

export const THREE_AUDIENCE_TRANSLATIONS: AudienceTranslation[] = [
  {
    id: 'public',
    audience: '面向大众 · 情绪破圈',
    scenarioFocus: '高频大屏 · 体育/艺术跨界 · 品牌 IP',
    coreQuestion: '与我的生活和审美有什么关系？为什么愿意主动转发？',
    strategy:
      '去参数化，用情绪与强视觉钩子破壁：把 4K 暗光芯片升维为《云南色彩之旅》公路美学，结合苏炳添 15s 速度隐喻与 MaiX 品牌 IP 激发社交自传播。',
    proofCarrier: '人文短片 · 明星 15s TVC · 品牌 IP 与实用周边',
    channels: '商旅大屏 · 抖音 / 小红书 · 艺术媒体 · 线下快闪',
    sampleLine: '「不只记录意外，更留住一路奔赴的光影与色彩。」',
  },
  {
    id: 'enterprise',
    audience: '面向政企与渠道 · 品牌溢价',
    scenarioFocus: '行业峰会 · 艺术展陈 · 客户级定制礼赠',
    coreQuestion: '为什么值得顶级资源合作与长期信赖托付？',
    strategy:
      '以权威背书与工业精度建立溢价：在 70mai 借 CIS 与陈荣辉/艺博会抬升格调；在 4A 时期借西门子超声、中联重科、中远海运构建 B2B 商务信赖。',
    proofCarrier: '艺术/行业背书 · CIS 规范 · B2B 专业影片 · 定制文创',
    channels: '行业峰会 · 财经科技媒体 · 官方官网 · 政企大客户触点',
    sampleLine: '「以专业影像标准重塑品类天花板，把技术沉淀为长期品牌资产。」',
  },
  {
    id: 'developer',
    audience: '面向极客与垂媒 · 硬核实证',
    scenarioFocus: '技术边界验证 · 权威垂媒 · 极客社区',
    coreQuestion: '真实能力上限在哪？能否经得起同场景无修检验？',
    strategy:
      '严守「能演示 vs 能承诺」边界：搭建行业首个 4K 无修实拍平台，对照 PCWorld 海外实测透明标注双录规格，用可验证数据赢取专业圈层尊重。',
    proofCarrier: '6,000km 同场景原片 · 官网 4K 验证平台 · 指标分层复盘',
    channels: '垂直科技媒体 · 开发者/极客社区 · 官网技术实证页',
    sampleLine: '「不拿理想 Demo 透支口碑，把稳定兑现的技术确定性一屏验明。」',
  },
];

/* ================= A810 Review -> A810 Pro Verified Business Lift ================= */
export const REVIEW_DIAGNOSIS_ROWS = [
  {
    issue: '证据验证摩擦',
    demoState: '6,000km 路测原片放网盘外链',
    gapFound: '高意向用户 5 秒内无法直观验证夜视画质',
    actionTaken: '卖点旁直接嵌入高能短切片并标注拍摄条件',
  },
  {
    issue: '双录预期落差',
    demoState: '主打「4K 超清双录」整体心智',
    gapFound: 'PCWorld 实测提示前 4K + 后 1080P 存在心理预期差',
    actionTaken: '同屏对比前后实拍并透明标注规格边界，换取低退货与口碑',
  },
  {
    issue: '价格与 SKU 混杂',
    demoState: '首发 848 元与预售 699 元双口径并存',
    gapFound: '单机/套装配件与总价门槛未在一屏说清，导致售前流失',
    actionTaken: '统一「场景 + 配件 + 透明总价」对照卡，缩短下单链路',
  },
];

export interface MediaMonitoringSystem {
  kicker: string;
  title: string;
  summary: string;
  metricsLabel: string;
  metrics: string[];
}

export const MEDIA_MONITORING_SYSTEM: MediaMonitoringSystem = {
  kicker: 'MEDIA MONITORING · MELTWATER',
  title: '声量与舆情监测体系',
  summary:
    '采购并落地 Meltwater 国内在线媒体监测平台，把“发出去就结束”改成“可跟踪、可归因”——按月输出声量走势、正负向占比与重点媒体转载路径，作为战役复盘与下一轮 Brief 的输入。',
  metricsLabel: '指标口径',
  metrics: [
    '声量（报道量/转载量）',
    '情感倾向（正/中/负）',
    '媒体层级（央媒/垂媒/自媒体）',
    '搜索指数',
  ],
};

export const AI_WORKFLOW_ITEMS = [
  {
    step: '01',
    tool: 'Claude · ChatGPT · Gemini',
    role: '策略拆解与主张压测',
    detail: '研报速读、情绪话题发散、评论区卡点聚类与多版本主张压力测试。',
  },
  {
    step: '02',
    tool: 'AI 图像 / 视频 · Prompt 工程',
    role: '大屏与周边视觉预演',
    detail: '拍摄与打样前直出户外氛围图、文创概念图与 TVC 分镜关键帧，降低沟通折损。',
  },
  {
    step: '03',
    tool: 'Cursor · Codex · Vibe Coding',
    role: '策略天级落地活原型',
    detail: '把互动构想直接做成可体验网页原型，与数字体验及研发团队零时差对齐。',
  },
];

/* ================= Structured Executive Capability & Transfer Architecture ================= */
export const TRANSFER_BRIDGES = [
  {
    fromLabel: '已有实证',
    fromTitle: '上海人群动线选点 × 携程 320 家门店置换 × 海外干道大牌',
    toLabel: '快速迁移至',
    toTitle: '商旅枢纽大屏与高频户外点位优化',
    rationale:
      '兼具按目标人群动线反推户外点位（车管所/4S店/汽配城）、低成本资源置换与海外大屏上刊验收实战，擅长 3 秒建立强视觉钩子并优化点位产出。',
  },
  {
    fromLabel: '已有实证',
    fromTitle: 'To B 医疗重工叙事 × Meltwater 监测 × 云与 AI 事件拆解',
    toLabel: '快速迁移至',
    toTitle: '云计算与生成式 AI 品牌事件及三端转译',
    rationale:
      '兼具工业/医疗 B2B 信赖表达与大众情感破圈力，叠加 Meltwater 声量闭环与一线 AI 工具体感，可快速转译复杂云与 AI 技术价值。',
  },
];

/* ================= Cloud & AI Brand Event Teardown ================= */
export interface CloudAiBenchmarkEvent {
  id: string;
  index: string;
  name: string;
  org: string;
  cadence: string;
  positioning: string;
  structure: string;
  trustEngine: string;
  blindSpot: string;
  takeaway: string;
}

export interface CloudAiPlaybookJudgment {
  index: string;
  tag: string;
  headline: string;
  industryPain: string;
  myPlaybook: string;
  provenAnchor: string;
}

export const CLOUD_AI_BENCHMARKS: CloudAiBenchmarkEvent[] = [
  {
    id: 'volcengine-force',
    index: '01',
    name: 'FORCE 原动力大会',
    org: '火山引擎',
    cadence: '春 / 冬双峰脉冲',
    positioning: 'API 性价比破局者 × C 端爆款反哺 B 端',
    structure: '主论坛定调模型降价与迭代；分论坛切 Agent/行业场景；场外配套互动体验区。',
    trustEngine: '豆包破亿级 C 端体感 + 头部手机厂商联合背书，快速建立「好用且便宜」心智。',
    blindSpot: '低价流量心智偏重，大型政企看重的安全合规与全栈稳健厚度仍待拉升。',
    takeaway: '双脉冲节奏 + 国民级应用体感，是最快打穿大众与开发者认知的组合拳。',
  },
  {
    id: 'alibaba-apsara',
    index: '02',
    name: '阿里云栖大会',
    org: '阿里云',
    cadence: '年度园区嘉年华 · 云栖小镇',
    positioning: '全栈 AI 基础设施底座 × 产业数智化坐标',
    structure: '算力底座 → 通义开源 → Agent → 产业落地纵深议程 + 科技展与极客嘉年华。',
    trustEngine: '国家级算力底座 + 通义开源影响力 + 万级生态展商，稳住政企一把手信任。',
    blindSpot: '议程庞杂、分论坛过多，单次发布的核心记忆点容易被稀释，圈外难记住。',
    takeaway: '做大场域厚度时，必须切出 1 个 3 秒看懂的旗舰锚点，避免大而全失焦。',
  },
  {
    id: 'aws-reinvent',
    index: '03',
    name: 'AWS re:Invent',
    org: 'Amazon Web Services',
    cadence: '5 天城市级接管 · 拉斯维加斯',
    positioning: '全球云与 AI 工程标准 × 6 万+ Builders 朝圣地',
    structure: '主题演讲定架构 + 数千场 Hands-on Labs 实操课 + 全城酒店与动线视觉包场。',
    trustEngine: '把自研芯片、托管底座与全球合规放进现场实验室，让开发者跑通代码自发背书。',
    blindSpot: '术语密度与工程门槛高，难以直接穿透泛大众与非技术 CXO 的情感共鸣。',
    takeaway: '技术人群的信任只能靠「可上手验证的真东西」，绝不能用包装替代实测。',
  },
  {
    id: 'openai-devday',
    index: '04',
    name: 'OpenAI DevDay',
    org: 'OpenAI',
    cadence: '1–2 天极简单主场 · 全球直播',
    positioning: 'AGI 能力边界定义者 × 产品即营销范式',
    structure: '砍掉冗长分论坛与赞助展位，聚焦「主旨演讲 + 无剪辑 Live Demo + Workshop」。',
    trustEngine: '用实时语音 / Agent / 编码现场演示击穿预期，60 秒名场面引爆全球免费二创。',
    blindSpot: '高度依赖代际领先窗口；进入政企私有化部署与交付深水区时，单靠 Demo 不够。',
    takeaway: '无需 10 个平庸亮点，只需 1 个足以被录屏转发的「真机实演名场面」。',
  },
];

export const CLOUD_AI_JUDGMENTS: CloudAiPlaybookJudgment[] = [
  {
    index: '01',
    tag: '叙事破圈',
    headline: '把「参数发布」做成 3 秒可体感、可二创的场景事件',
    industryPain: '沉迷跑分、降价与术语堆砌，圈外看不懂、圈内记不住。',
    myPlaybook:
      '只押注 1 个真实业务或社会切口，配 15s 强钩子主视觉片 + 枢纽大屏极简大字报 + 60s 可录屏 Live Demo。',
    provenAnchor: '复用：A810 发布会实拍破壁 · M800 云南 400万+ 内容 · 顺丰 15s 钩子',
  },
  {
    index: '02',
    tag: '信任分层',
    headline: '拆出「政企溢价场」与「开发者实证场」，严守承诺红线',
    industryPain: 'CXO 与开发者混场议程互相稀释，Demo 过度包装反噬口碑。',
    myPlaybook:
      'A 轨对政企讲安全底座与商业确定性；B 轨对开发者开沙箱与活原型，上线前严查「能演示 vs 能承诺」边界。',
    provenAnchor: '复用：西门子/中联 B2B 叙事 · A810 透明复核 · Vibe Coding 活原型',
  },
  {
    index: '03',
    tag: '长尾复利',
    headline: '用脉冲节奏 + 实体文创 + 双层指标，打破会后一周归零',
    industryPain: '单场大会烧完预算即冷场，周边成耗材，线索沉淀难复盘。',
    myPlaybook:
      '升级为「年度双峰 + 季度沙龙」脉冲节奏，用高工艺 IP 周边进驻办公桌面，以先导互动 × 滞后转化闭环复盘。',
    provenAnchor: '复用：70mai 4 大脉冲 · Meltwater 监测 · 携程资源置换 · A810 Pro 复盘',
  },
];

/* ================= Structured Career & Education Architecture ================= */
export interface CareerHighlightTile {
  title: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  duration: string;
  company: string;
  tag: string;
  role: string;
  kpiBadge: string;
  summary: string;
  highlightTiles: CareerHighlightTile[];
  brands: string[];
}

export const GROWTH_STAGES = [
  { period: '2018 — 2019', stage: '凡拓数创 · 视听与三维叙事基石' },
  { period: '2019 — 2020', stage: '顺动国际 4A · 明星跨界与 To B 提案' },
  { period: '2020 — 2026', stage: '七十迈（小米生态链）· 5.5 年全案主理' },
  { period: '2026.06 — 至今', stage: '独立品牌顾问 · AI 原生营销实践' },
];

export const EDUCATION_HONOR = {
  school: '南昌大学（211 工程）',
  period: '2014.09 — 2018.06',
  degree: '广告学（传播学类）· 文学学士',
  gpa: 'GPA 3.6 / 4.0（专业前 10%）',
  awards: '近 16 项专业奖项与奖学金（含 6 项国家级）· 2018 届优秀毕业生',
  courses: '整合营销传播 · 广告策划与媒介战略 · 影视摄影美学 · 视觉传达 · 广告文案写作',
};

export const CAREER_TIMELINE: ExperienceItem[] = [
  {
    id: 'independent-advisor',
    period: '2026.06 — 至今',
    duration: '持续实践',
    company: '独立品牌顾问（AI 原生营销实践）',
    tag: '独立策略与原型',
    role: '品牌事件策略 · 视觉预演',
    kpiBadge: '云与 AI 四大标杆拆解 · AI 交互原型天级交付',
    summary:
      '独立开展品牌事件策略拆解、视觉预演与站点重构，跑通 AI 原生工作流在策略—创意—提案全链路的提效闭环。',
    highlightTiles: [
      {
        title: '云与 AI 标杆事件拆解',
        detail: '深度对比火山引擎 FORCE、阿里云栖、AWS re:Invent 与 OpenAI DevDay 事件结构，提炼可落地品牌事件打法。',
      },
      {
        title: 'AI 原生策略与活原型交付',
        detail: '混用 ChatGPT / Gemini / Codex 天级交付可交互网页原型，缩短策略评审与跨团队对齐周期。',
      },
    ],
    brands: ['独立品牌策略研究', 'AI 原生营销工作流'],
  },
  {
    id: '70mai',
    period: '2020.11 — 2026.05',
    duration: '5.5 年',
    company: '七十迈数字科技有限公司（小米生态链）',
    tag: '消费科技甲方',
    role: '市场策划主管',
    kpiBadge: '11 款 S 级新品 · 单 SKU 预算 300万+ · 10+ 供应商',
    summary:
      '统筹小米、米家及 70mai 年度整合战略、跨界影像事件、企业 IP、4K 官网、效果复盘与 11 款 S 级新品全链路上市。',
    highlightTiles: [
      {
        title: '跨界影像 · 权益置换 · 体育赛事',
        detail: '主导 A810 × 陈荣辉《南疆行》（6,000万+ PV）、M800《云南色彩之旅》（400万+ PV）、携程 2 万换 320 家门店及上海半马合作。',
      },
      {
        title: '年度品牌梳理与 CIS 体系',
        detail: '统一品牌定位、话语与口径，输出 12 章节总纲，落地 4 大脉冲事件、17 场节点与上海/海外户外点位策略。',
      },
      {
        title: 'S 级全球双线 PM 与供应商风控',
        detail: '单 SKU 最高操盘预算 300万+，统筹 10+ 供应商；BW500 熔断换商按期同步，门铃 4/4 Pro 1.3× 预算抢跑双发。',
      },
      {
        title: '量化复盘 · 舆情监测 · IP 与 4K 官网',
        detail: '落地 Meltwater 舆情监测与什么值得买 4–7 月投放复盘（年度采买 52.2 万）；A810 Pro 京东转化 +269.85%；0–1 孵化 MaiX IP 与 4K 官网。',
      },
    ],
    brands: ['70mai 七十迈', '小米 Xiaomi', '米家 MIJIA'],
  },
  {
    id: 'shundong',
    period: '2019.09 — 2020.11',
    duration: '1.2 年',
    company: '顺动国际传媒',
    tag: '4A 广告公司',
    role: '创意策划',
    kpiBadge: '30+ 跨行业提案与 TVC 成片',
    summary:
      '服务国民快消、明星跨界与精密医疗/重工 B2B 大客户，主导比稿提案、脚本深化与影视制片协同。',
    highlightTiles: [
      {
        title: '国民明星跨界 TVC',
        detail: '深度参与顺丰同城（苏炳添 15s）、德业（海清）、联合利华力士从竞标提案到片场落地。',
      },
      {
        title: 'To B 医疗与重工叙事',
        detail: '操盘西门子超声仪器片、中联重科、中远海运等 B2B 影片，打磨高精度商务信赖表达。',
      },
    ],
    brands: ['顺丰同城', '联合利华', '西门子', '中联重科', '德业', '中远海运', '台铃', '林内'],
  },
  {
    id: 'frontop',
    period: '2018.03 — 2019.07',
    duration: '1.4 年',
    company: '凡拓数创（A 股创业板上市）',
    tag: '数字创意与影视',
    role: '影视策划',
    kpiBadge: '头部产业文旅与地产数字影片',
    summary:
      '负责大型产业空间、文旅与地产集团数字影像的创意构思、分镜脚本与客户高层现场提案。',
    highlightTiles: [
      {
        title: '标杆集团项目落地',
        detail: '服务万科杭州汽车小镇、中国建筑、碧桂园、华侨城、港中旅等头部企业客户。',
      },
      {
        title: '三维与实拍视听功底',
        detail: '独立完成宣传片文案与分镜，协同导演把控三维视效、配音与成片验收。',
      },
    ],
    brands: ['万科', '中国建筑', '碧桂园', '华侨城', '港中旅'],
  },
];

export type BrandSector = 'all' | 'tech' | 'industrial' | 'consumer';

export interface SelectedBrandItem {
  id: string;
  name: string;
  sector: Exclude<BrandSector, 'all'>;
  sectorLabel: string;
  roleNote: string;
  spotlightDetail: string;
  logoUrl: string;
}

export const SELECTED_BRAND_SECTORS: { id: BrandSector; label: string }[] = [
  { id: 'all', label: '全部 (10)' },
  { id: 'tech', label: '消费科技' },
  { id: 'industrial', label: '医疗与制造' },
  { id: 'consumer', label: '消费与跨界' },
];

export const SELECTED_BRANDS: SelectedBrandItem[] = [
  {
    id: 'xiaomi',
    name: '小米 Xiaomi',
    sector: 'tech',
    sectorLabel: '消费科技生态',
    roleNote: 'S 级生态链新品 GTM',
    spotlightDetail: '主导智能门铃 4/4 Pro（1.3× 预算提前 1 个月双发）、BW500 全球双线及米家宠物双品等 11 款 S 级新品上市，多款品类第一',
    logoUrl: `${PORTFOLIO_B_ASSETS}/logo-xiaomi.webp`,
  },
  {
    id: '70mai',
    name: '70mai 七十迈',
    sector: 'tech',
    sectorLabel: '消费科技生态',
    roleNote: '年度事件 · IP · 4K 官网',
    spotlightDetail: '统筹年度四大品牌事件与 CIS、A810 跨界影像 6,000万+ PV、M800《云南色彩之旅》400万+ PV、MaiX IP 及 4K 影像官网',
    logoUrl: `${PORTFOLIO_B_ASSETS}/logo-70mai.webp`,
  },
  {
    id: 'siemens',
    name: 'SIEMENS 西门子',
    sector: 'industrial',
    sectorLabel: '精密医疗 · To B',
    roleNote: '精密医疗超声影片',
    spotlightDetail: '参与西门子超声仪器专业产品片创意脚本与三维分镜把控，精准转译精密医疗成像原理与 To B 商务信赖',
    logoUrl: `${PORTFOLIO_B_ASSETS}/logo-siemens.webp`,
  },
  {
    id: 'unilever',
    name: 'Unilever 联合利华',
    sector: 'consumer',
    sectorLabel: '全球日化快消',
    roleNote: '力士 / 奥妙 4A 创意',
    spotlightDetail: '4A 时期服务力士「沉醉星河」与奥妙洗衣凝珠等国际快消创意提案与视觉脚本，打磨高阶消费品情感叙事',
    logoUrl: `${PORTFOLIO_B_ASSETS}/logo-unilever.webp`,
  },
  {
    id: 'sf',
    name: 'SF 顺丰同城',
    sector: 'consumer',
    sectorLabel: '国民物流 · 体育跨界',
    roleNote: '苏炳添 15s 体育跨界',
    spotlightDetail: '操盘顺丰同城 × 苏炳添 15s 体育跨界 TVC，以极速视觉隐喻精准绑定国民短跑名将，实现短秒数心智破壁',
    logoUrl: `${PORTFOLIO_B_ASSETS}/logo-sf.webp`,
  },
  {
    id: 'cosco',
    name: 'COSCO 中远海运',
    sector: 'industrial',
    sectorLabel: '全球航运物流 · To B',
    roleNote: '全球航运 B2B 叙事',
    spotlightDetail: '参与中远海运大型企业品牌宣传片创意策划，围绕全球供应链可靠性构建高格局工业与航运品牌信赖',
    logoUrl: `${PORTFOLIO_B_ASSETS}/logo-cosco.webp`,
  },
  {
    id: 'deye',
    name: 'Deye 德业',
    sector: 'consumer',
    sectorLabel: '国民家电 · 影视跨界',
    roleNote: '海清品牌 TVC 竞标',
    spotlightDetail: '主导德业家电 × 海清品牌 TVC 现场竞标提案、脚本深化与拍摄协同，借国民演员亲和力夯实居家信任心智',
    logoUrl: `${PORTFOLIO_B_ASSETS}/logo-deye.webp`,
  },
  {
    id: 'zoomlion',
    name: 'ZOOMLION 中联重科',
    sector: 'industrial',
    sectorLabel: '全球重工制造 · To B',
    roleNote: '工业重器品牌宣传片',
    spotlightDetail: '操盘中联重科大型工程机械宣传片创意构思与视听脚本，以宏大工业美学呈现大国重器硬核制造实力',
    logoUrl: `${PORTFOLIO_B_ASSETS}/logo-zoomlion.webp`,
  },
  {
    id: 'rinnai',
    name: 'Rinnai 林内',
    sector: 'consumer',
    sectorLabel: '百年厨卫家电',
    roleNote: '厨卫家电创意提案',
    spotlightDetail: '参与林内厨卫品牌创意比稿与生活化场景脚本撰写，兼顾日系精工品质感与国内家庭情感共鸣',
    logoUrl: `${PORTFOLIO_B_ASSETS}/logo-rinnai.webp`,
  },
  {
    id: 'frontop',
    name: 'frontop 凡拓数创',
    sector: 'tech',
    sectorLabel: '数字创意与影视',
    roleNote: '大型数字影像与提案',
    spotlightDetail: '服务万科杭州汽车小镇、中国建筑、华侨城、港中旅等大型产业空间与文旅数字影片策划、解说词及高层提案',
    logoUrl: `${PORTFOLIO_B_ASSETS}/logo-frontop.webp`,
  },
];

