import { RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { getPortfolioContent } from '../data/portfolioDataEn';
import { useLanguage } from '../i18n/LanguageContext';

type VibeTab = 'feeder' | 'bw500';

const FEEDER_SKUS = [
  {
    id: 'feeder',
    price: 399,
    titleZh: '米家智能宠物喂食器 2 可视版',
    titleEn: 'Mijia Smart Pet Feeder 2 Visual Edition',
    roleZh: '核心主品 · 碗上黄金俯拍 0 盲区',
    roleEn: 'Core Hero SKU · Zero-Blind-Spot Overhead Cam',
  },
  {
    id: 'fountain',
    price: 129,
    titleZh: '米家智能宠物饮水机 2',
    titleEn: 'Mijia Smart Pet Fountain 2',
    roleZh: '高频互补 · 水粮一体安心托管',
    roleEn: 'High-Frequency Pair · Food + Water Care Bundle',
  },
  {
    id: 'camera',
    price: 149,
    titleZh: '米家智能家居看护摄像机',
    titleEn: 'Mijia Smart Home Pet Camera',
    roleZh: '全景补位 · 客厅全局动态追踪',
    roleEn: 'Room-Wide Coverage · Living Room Motion Tracking',
  },
] as const;

const FEEDER_PHASES_ZH = [
  {
    phase: 'M1',
    title: '碗上黄金 ID 成型',
    detail: '放弃侧置镜头，锁定食盆正上方俯拍视觉主张。',
  },
  {
    phase: 'M2',
    title: '跨春节供应链守线',
    detail: '前置锁定包材打样与渲染排期，消除节后断档。',
  },
  {
    phase: 'M3',
    title: '水粮全家桶出样',
    detail: '同步交付套装主视觉、详情页对比图与样机寄送。',
  },
  {
    phase: 'LAUNCH',
    title: '真可视口碑引爆',
    detail: '聚焦“远程看清余粮”单一钩子，萌宠实拍击穿红海。',
  },
] as const;

const FEEDER_PHASES_EN = [
  {
    phase: 'M1',
    title: 'Overhead ID Locked',
    detail:
      'Dropped side-mount cams to lock an unmistakable overhead bowl-view hook.',
  },
  {
    phase: 'M2',
    title: 'CNY Supply Guardrail',
    detail:
      'Pre-booked packaging proofs and 3D renders ahead of factory shutdowns.',
  },
  {
    phase: 'M3',
    title: 'Bundle Assets Ready',
    detail:
      'Shipped combo key visuals, PDP comparison charts, and media review kits.',
  },
  {
    phase: 'LAUNCH',
    title: 'Word-of-Mouth Breakout',
    detail:
      'Anchored on "verify remaining kibble live" to cut through price wars.',
  },
] as const;

const FEEDER_COLUMNS_ZH = [
  {
    label: '01 · 背景',
    title: '从“听响投喂”到“真可视安心”',
    body: '养宠人出差核心焦虑升级为“实时看清碗里有没有出粮、剩多少粮”。',
  },
  {
    label: '02 · 难点',
    title: '同质内卷 + 3 个月跨春节冲刺',
    body: '竞品扎堆拼参数，且立项到上市仅 3 个月并横跨工厂停摆期。',
  },
  {
    label: '03 · 破局',
    title: '碗上黄金俯拍 + 水粮套餐打包',
    body: '提炼“0° 盲区俯拍碗底”差异钩子，联手饮水机 2 做套装拉升客单。',
  },
] as const;

const FEEDER_COLUMNS_EN = [
  {
    label: '01 · Context',
    title: 'From Blind Dispensing to Visual Peace of Mind',
    body: 'Traveling pet owners want live visual proof of kibble output and leftover bowl levels.',
  },
  {
    label: '02 · Difficulty',
    title: 'Spec Commoditization + 3-Month CNY Sprint',
    body: 'Crowded spec-driven rivals paired with a tight 3-month launch spanning Lunar New Year.',
  },
  {
    label: '03 · Breakthrough',
    title: 'Overhead Bowl View + Food & Water Bundle',
    body: 'Isolated a zero-blind-spot overhead angle and bundled Pet Fountain 2 to lift AOV.',
  },
] as const;

const BW500_COLUMNS_ZH = [
  {
    label: '01 · 背景',
    title: 'S 级安防旗舰海内外同步发',
    body: '中途临危接手，同期并行推进含车载 X800 在内的 4 款新品。',
  },
  {
    label: '02 · 难点',
    title: '提前 1 个月 + 原商渲染受阻',
    body: '排期压缩 1 个月、国内外双线交付，叠加原商 3D 瑕疵卡死审核。',
  },
  {
    label: '03 · 破局',
    title: '上报分流 + 直连平台果断换商',
    body: '协调人手分担并发负载，直连小米负责人切换战略一级商按期验收。',
  },
] as const;

const BW500_COLUMNS_EN = [
  {
    label: '01 · Context',
    title: 'S-Tier Security Flagship Dual-Market Launch',
    body: 'Stepped in mid-stream while concurrently leading 4 launches including the X800 dashcam.',
  },
  {
    label: '02 · Difficulty',
    title: '1-Month Pull-In + Blocked 3D Vendor',
    body: 'Compressed timeline across CN & Global assets, blocked by failing legacy 3D renders.',
  },
  {
    label: '03 · Breakthrough',
    title: 'Priority Triage + Tier-1 Vendor Swap',
    body: 'Escalated bandwidth triage and partnered directly with Xiaomi leads to swap in a tier-1 studio.',
  },
] as const;

function calcBundle(selectedMap: Record<string, boolean>) {
  const chosen = FEEDER_SKUS.filter((sku) => selectedMap[sku.id]);
  const selectedCount = chosen.length;
  const originalTotal = chosen.reduce((sum, sku) => sum + sku.price, 0);
  let discountRate = 0;
  let tierKey: 'single' | 'duo' | 'stack' = 'single';
  if (selectedCount >= 3) {
    discountRate = 0.15;
    tierKey = 'stack';
  } else if (selectedCount === 2) {
    discountRate = 0.1;
    tierKey = 'duo';
  }
  const bundlePrice = Math.round(originalTotal * (1 - discountRate));
  const savings = Math.max(0, originalTotal - bundlePrice);
  const aovMultiple =
    selectedCount === 0 ? 0 : Number((bundlePrice / 399).toFixed(2));
  return {
    selectedCount,
    originalTotal,
    discountRate,
    bundlePrice,
    savings,
    aovMultiple,
    tierKey,
  };
}

function calcBw500Pressure(
  concurrentProjects: number,
  vendorStatus: 'blocked' | 'recovered',
  designSupport: 'solo' | 'team'
) {
  const count = Math.min(4, Math.max(1, Math.round(concurrentProjects)));
  const base = count * 13;
  const vendorPenalty = vendorStatus === 'blocked' ? 30 : 0;
  const soloPenalty = designSupport === 'solo' ? 14 : 0;
  const pressureScore = Math.min(
    100,
    Math.max(10, base + vendorPenalty + soloPenalty)
  );

  let riskLevel: 'low' | 'moderate' | 'high' = 'low';
  if (pressureScore >= 75) riskLevel = 'high';
  else if (pressureScore >= 46) riskLevel = 'moderate';

  let scheduleSlipWeeks = 0;
  if (vendorStatus === 'blocked') {
    scheduleSlipWeeks = count >= 3 ? 3 : 2;
  } else if (count === 4 && designSupport === 'solo') {
    scheduleSlipWeeks = 1;
  }

  let mitigationKey: 'replace_vendor' | 'rebalance_scope' | 'on_track' =
    'on_track';
  if (vendorStatus === 'blocked') mitigationKey = 'replace_vendor';
  else if (pressureScore >= 55) mitigationKey = 'rebalance_scope';

  return { pressureScore, riskLevel, scheduleSlipWeeks, mitigationKey };
}

function ContextTriad({
  columns,
}: {
  columns: readonly { label: string; title: string; body: string }[];
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
      {columns.map((col) => (
        <div
          key={col.label}
          className="rounded-2xl bg-white/92 border border-white px-4 py-3.5 shadow-[0_10px_28px_-18px_rgba(20,56,128,0.12)]"
        >
          <p className="font-mono text-[11px] font-semibold text-[#D4830A]">
            {col.label}
          </p>
          <h4 className="mt-1 text-sm font-bold text-[#12151C] leading-snug">
            {col.title}
          </h4>
          <p className="mt-1 text-xs text-[#525D70] leading-relaxed">
            {col.body}
          </p>
        </div>
      ))}
    </div>
  );
}

function FeederVibePanel({ isEn }: { isEn: boolean }) {
  const [camMode, setCamMode] = useState<'mijia' | 'rival'>('mijia');
  const [selectedSkus, setSelectedSkus] = useState<Record<string, boolean>>({
    feeder: true,
    fountain: true,
    camera: false,
  });

  const bundle = calcBundle(selectedSkus);

  const toggleSku = (id: string) => {
    setSelectedSkus((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (Object.values(next).filter(Boolean).length === 0) return prev;
      return next;
    });
  };

  const tierNotes = isEn
    ? {
        single:
          'Single-SKU Mode: Anchors trust on the single zero-blind-spot overhead bowl hook for first-time buyers.',
        duo: 'Food + Water Duo Bundle (sim. 10% off): Solves both food and hydration anxiety while turning spec comparisons into one-stop care.',
        stack:
          'Full-Room Care Stack (sim. 15% off): Adds panoramic room monitoring to lift AOV and compress cross-SKU decision time.',
      }
    : {
        single:
          '单品选购态：聚焦「碗上俯拍 0 盲区」单一痛点建立信任，适合首次尝鲜用户。',
        duo: '水粮双品套餐态（模拟 10% 套装让利）：直击“出门既怕没粮又怕缺水”的完整刚需，将单品比价转化为一站式托管方案。',
        stack:
          '全屋安防托管态（模拟 15% 组合让利）：叠加全局看护镜头，用生态联动体验拉高客单值并显著缩短跨品决策周期。',
      };

  const phases = isEn ? FEEDER_PHASES_EN : FEEDER_PHASES_ZH;

  return (
    <div
      role="tabpanel"
      id="panel-vibe-feeder"
      aria-labelledby="tab-vibe-feeder"
      className="space-y-6"
    >
      <div className="border-b border-[#D8E3F3] pb-4">
        <p className="font-mono text-xs font-medium text-[#1449B8]">
          {isEn
            ? 'Based on Mijia Smart Pet Feeder 2 Visual Edition · Visual Hook & Bundle GTM'
            : '源自米家智能宠物喂食器 2 可视版 · 视觉差异化与生态联购实战'}
        </p>
        <h4 className="mt-1.5 text-lg sm:text-xl font-extrabold tracking-tight text-[#12151C]">
          {isEn
            ? 'Overhead Blind-Spot Comparator & Multi-SKU Bundle Simulator'
            : '「黄金眼俯拍」盲区对比与多爆品套餐打包测算'}
        </h4>
      </div>

      <ContextTriad columns={isEn ? FEEDER_COLUMNS_EN : FEEDER_COLUMNS_ZH} />

      {/* Dual Interactive Lab: Overhead Optical Comparator + Multi-SKU Bundle Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Overhead Camera Blind-Spot Comparator */}
        <div className="lg:col-span-6 rounded-[24px] bg-white border border-[#E3ECF7] p-5 sm:p-6 shadow-[0_14px_36px_-22px_rgba(20,56,128,0.12)] flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-bold text-[#12151C]">
                {isEn
                  ? 'Front-View Bowl FOV & Blind-Spot Comparator'
                  : '正视图食盆视野盲区对比器'}
              </p>
              <div
                role="group"
                aria-label={isEn ? 'Switch feeder camera layout' : '切换喂食器镜头方案'}
                className="inline-flex rounded-xl bg-[#F2F6FC] p-1 border border-[#E3ECF7]"
              >
                <button
                  type="button"
                  aria-pressed={camMode === 'mijia'}
                  onClick={() => setCamMode('mijia')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    camMode === 'mijia'
                      ? 'bg-[#1449B8] text-white shadow-xs'
                      : 'text-[#525D70] hover:text-[#12151C]'
                  }`}
                >
                  {isEn ? 'Mijia Overhead' : '米家碗上俯拍'}
                </button>
                <button
                  type="button"
                  aria-pressed={camMode === 'rival'}
                  onClick={() => setCamMode('rival')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    camMode === 'rival'
                      ? 'bg-[#DC2626] text-white shadow-xs'
                      : 'text-[#525D70] hover:text-[#12151C]'
                  }`}
                >
                  {isEn ? 'Rival Side-Cam' : '竞品侧置镜头'}
                </button>
              </div>
            </div>

            {/* Light Architectural Front Elevation SVG Diagram */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#E3ECF7] bg-[#F7FAFF] p-4">
              <svg
                viewBox="0 0 360 192"
                role="img"
                aria-label={
                  camMode === 'mijia'
                    ? isEn
                      ? 'Mijia feeder front view: centered overhead camera covering 100% of the bowl'
                      : '米家喂食器正视图：摄像头位于食盆正中央上方，对称覆盖 100% 食盆区域'
                    : isEn
                      ? 'Rival feeder front view: side-offset camera leaving a clear blind spot on the opposite half'
                      : '竞品喂食器正视图：摄像头偏置在侧面下方，导致食盆另一侧形成明显视野盲区'
                }
                className="h-44 w-full"
              >
                <text
                  x="12"
                  y="18"
                  fontSize="9"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fill="#7D889B"
                >
                  {isEn ? 'FRONT ELEVATION VIEW' : '正视图 · FRONT VIEW'}
                </text>
                <line
                  x1="180"
                  y1="10"
                  x2="180"
                  y2="176"
                  stroke={camMode === 'mijia' ? '#1449B8' : '#CBD5E1'}
                  strokeOpacity={camMode === 'mijia' ? '0.45' : '0.8'}
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <line
                  x1="28"
                  y1="164"
                  x2="332"
                  y2="164"
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                />
                <rect
                  x="114"
                  y="20"
                  width="132"
                  height="100"
                  rx="14"
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <line
                  x1="115"
                  y1="31"
                  x2="245"
                  y2="31"
                  stroke="#CBD5E1"
                  strokeWidth="1.25"
                />
                <path
                  d="M126 120 L126 95 Q126 86 135 86 L225 86 Q234 86 234 95 L234 120"
                  fill="#F1F5FB"
                  stroke="#94A3B8"
                  strokeWidth="1.35"
                />
                <path
                  d="M96 125 Q96 117 108 117 L252 117 Q264 117 264 125 L270 156 Q270 164 258 164 L102 164 Q90 164 90 156 Z"
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <rect
                  x="108"
                  y="123"
                  width="144"
                  height="26"
                  rx="12"
                  fill="#EBF1FA"
                  stroke="#94A3B8"
                  strokeWidth="1.25"
                />
                <path
                  d="M124 143 Q152 132 180 137 Q208 132 236 143"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />

                {camMode === 'mijia' ? (
                  <>
                    <rect
                      x="166"
                      y="88"
                      width="28"
                      height="13"
                      rx="6.5"
                      fill="#12151C"
                      stroke="#1449B8"
                      strokeWidth="1"
                    />
                    <circle cx="180" cy="94.5" r="4.2" fill="#1449B8" />
                    <circle cx="180" cy="94.5" r="1.6" fill="#FFFFFF" />
                    <polygon
                      points="180,99 88,160 272,160"
                      fill="#1449B8"
                      fillOpacity="0.14"
                      stroke="#1449B8"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <line
                      x1="196"
                      y1="94"
                      x2="254"
                      y2="70"
                      stroke="#1449B8"
                      strokeWidth="1"
                    />
                    <text
                      x="258"
                      y="73"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="#1449B8"
                    >
                      {isEn ? 'Centered Cam' : '食盆正中央镜头'}
                    </text>
                    <text
                      x="180"
                      y="139"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="#1449B8"
                    >
                      {isEn
                        ? 'Symmetric · 100% Bowl Coverage'
                        : '对称俯瞰 · 食盆 100% 全覆盖'}
                    </text>
                  </>
                ) : (
                  <>
                    <rect
                      x="166"
                      y="90"
                      width="28"
                      height="16"
                      rx="3"
                      fill="#E2E8F0"
                      stroke="#94A3B8"
                      strokeWidth="1"
                    />
                    <rect
                      x="128"
                      y="89"
                      width="22"
                      height="12"
                      rx="6"
                      fill="#12151C"
                      stroke="#DC2626"
                      strokeWidth="1"
                    />
                    <circle cx="136" cy="95" r="4" fill="#DC2626" />
                    <circle cx="136" cy="95" r="1.4" fill="#FFFFFF" />
                    <polygon
                      points="136,99 44,158 198,154"
                      fill="#DC2626"
                      fillOpacity="0.13"
                      stroke="#DC2626"
                      strokeWidth="1.35"
                      strokeDasharray="4 3"
                    />
                    <rect
                      x="192"
                      y="124"
                      width="58"
                      height="24"
                      rx="8"
                      fill="#FEE2E2"
                      fillOpacity="0.85"
                      stroke="#DC2626"
                      strokeWidth="1.25"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="221"
                      y="139"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fill="#B91C1C"
                    >
                      {isEn ? 'Blind Spot' : '右侧盲区'}
                    </text>
                    <line
                      x1="126"
                      y1="95"
                      x2="88"
                      y2="70"
                      stroke="#DC2626"
                      strokeWidth="1"
                    />
                    <text
                      x="14"
                      y="73"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="#B91C1C"
                    >
                      {isEn ? 'Side-Offset Cam' : '侧面偏置镜头'}
                    </text>
                  </>
                )}

                <text
                  x="180"
                  y="60"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#64748B"
                >
                  {isEn ? 'Kibble Hopper' : '主机储粮舱'}
                </text>
                <text
                  x="180"
                  y="180"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#64748B"
                >
                  {isEn
                    ? 'Stainless Steel Bowl Zone'
                    : '正视图 · 不锈钢食盆区'}
                </text>
              </svg>
            </div>
          </div>

          <div className="mt-4 border-t border-[#E6EDF6] pt-4">
            <div className="flex items-baseline justify-between gap-3 text-xs">
              <span className="font-bold text-[#12151C]">
                {camMode === 'mijia'
                  ? isEn
                    ? 'Mijia Centered Overhead Cam · Zero Blind Spot'
                    : '米家正中碗上主摄 · 正视图食盆中央 0 盲区'
                  : isEn
                    ? 'Typical Side-Offset Cam · Partial Bowl Blind Spot'
                    : '常见竞品侧置镜头 · 偏离中轴导致一侧盲区'}
              </span>
              <span
                className={`font-mono font-bold tabular-nums ${
                  camMode === 'mijia' ? 'text-[#1449B8]' : 'text-[#DC2626]'
                }`}
              >
                {camMode === 'mijia' ? '100%' : '42%'}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E9EFF8]">
              <div
                className={`h-full transition-all duration-200 ${
                  camMode === 'mijia' ? 'bg-[#1449B8]' : 'bg-[#DC2626]'
                }`}
                style={{ width: camMode === 'mijia' ? '100%' : '42%' }}
              />
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#525D70]">
              {camMode === 'mijia'
                ? isEn
                  ? 'Centered directly above the stainless steel bowl, the wide-angle lens captures 100% of remaining kibble and pet faces—delivering an instant 3-second purchase reason.'
                  : '摄像头位于正视图食盆正中央上方，对称广角均匀覆盖整个不锈钢食碗与宠物正脸，让“远程看清出粮与余粮”成为 3 秒看懂的单一购买理由。'
                : isEn
                  ? 'An off-axis side lens skews viewing geometry, leaving half the bowl obstructed during feeding and undermining the core visual-check promise.'
                  : '摄像头偏置在机身下缘侧面，视野斜向偏移，宠物进食时易遮挡且食盆另一侧形成明显视野盲区，导致“看清余粮”的刚需体验打折。'}
            </p>
          </div>
        </div>

        {/* Right: Multi-SKU Smart Pet Bundle Calculator */}
        <div className="lg:col-span-6 rounded-[24px] bg-white border border-[#E3ECF7] p-5 sm:p-6 shadow-[0_14px_36px_-22px_rgba(20,56,128,0.12)] flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs sm:text-sm font-bold text-[#12151C]">
                {isEn
                  ? 'Multi-SKU Ecosystem Bundle Simulator'
                  : '多爆品矩阵套餐打包测算器'}
              </p>
              <span className="font-mono text-[11px] text-[#7D889B]">
                {isEn ? 'Simulated Model' : '脱敏模拟推演'}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#525D70]">
              {isEn
                ? 'Toggle SKUs (2 items = 10% bundle off; 3 items = 15% off) to inspect AOV lift and positioning shift.'
                : '勾选组合 SKU（2 件模拟 10% 套装折扣，3 件模拟 15% 组合折扣），观察客单与决策价值变化'}
            </p>

            <div className="mt-4 space-y-2.5">
              {FEEDER_SKUS.map((sku) => {
                const checked = !!selectedSkus[sku.id];
                return (
                  <label
                    key={sku.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all ${
                      checked
                        ? 'border-[#1449B8]/35 bg-[#F4F8FE]'
                        : 'border-[#E6EDF6] bg-white hover:border-[#C5D6EE]'
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSku(sku.id)}
                        className="mt-0.5 h-4 w-4 accent-[#1449B8] cursor-pointer"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-[#12151C]">
                          {isEn ? sku.titleEn : sku.titleZh}
                        </span>
                        <span className="block text-[11px] text-[#525D70]">
                          {isEn ? sku.roleEn : sku.roleZh}
                        </span>
                      </span>
                    </span>
                    <span className="font-mono text-sm font-bold text-[#12151C] tabular-nums shrink-0">
                      ¥{sku.price}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#DCE6F5] bg-[#F7FAFF] p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium text-[#525D70]">
                  {isEn
                    ? `${bundle.selectedCount} Selected · Simulated Bundle Price`
                    : `已选 ${bundle.selectedCount} 件 · 模拟套装到手价`}
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-mono text-3xl font-bold text-[#12151C] tabular-nums">
                    ¥{bundle.bundlePrice}
                  </span>
                  {bundle.savings > 0 && (
                    <span className="font-mono text-sm text-[#7D889B] line-through tabular-nums">
                      ¥{bundle.originalTotal}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-right">
                <div>
                  <p className="text-[11px] text-[#525D70]">
                    {isEn ? 'Bundle Savings' : '套装立省'}
                  </p>
                  <p className="mt-0.5 font-mono text-base font-bold text-[#D4830A] tabular-nums">
                    {bundle.savings > 0
                      ? `¥${bundle.savings} (-${Math.round(bundle.discountRate * 100)}%)`
                      : '¥0'}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#525D70]">
                    {isEn ? 'AOV Lift' : '客单价提升'}
                  </p>
                  <p className="mt-0.5 font-mono text-base font-bold text-[#1449B8] tabular-nums">
                    {bundle.aovMultiple.toFixed(2)}×
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-3.5 border-t border-[#E3ECF7] pt-3 text-xs leading-relaxed text-[#525D70]">
              {tierNotes[bundle.tierKey]}
            </p>
          </div>
        </div>
      </div>

      {/* 4-Phase Sprint Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {phases.map((step) => (
          <div
            key={step.phase}
            className="rounded-2xl bg-white/92 border border-white p-4 shadow-[0_8px_22px_-16px_rgba(20,56,128,0.10)]"
          >
            <p className="font-mono text-[11px] font-semibold text-[#1449B8]">
              {step.phase}
            </p>
            <p className="mt-1.5 text-sm font-bold text-[#12151C]">
              {step.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#525D70]">
              {step.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Bw500VibePanel({ isEn }: { isEn: boolean }) {
  const [concurrentProjects, setConcurrentProjects] = useState(4);
  const [vendorStatus, setVendorStatus] = useState<'blocked' | 'recovered'>(
    'blocked'
  );
  const [designSupport, setDesignSupport] = useState<'solo' | 'team'>('solo');

  const sim = calcBw500Pressure(
    concurrentProjects,
    vendorStatus,
    designSupport
  );
  const isInitialCrisis =
    concurrentProjects === 4 &&
    vendorStatus === 'blocked' &&
    designSupport === 'solo';

  const riskMeta = isEn
    ? {
        high: {
          label: 'High Risk · Slip Imminent',
          tone: 'text-[#DC2626]',
          bar: 'bg-[#DC2626]',
        },
        moderate: {
          label: 'Elevated · Tighten Scope',
          tone: 'text-[#D4830A]',
          bar: 'bg-[#D4830A]',
        },
        low: {
          label: 'Stable · On Schedule',
          tone: 'text-[#0F766E]',
          bar: 'bg-[#0F766E]',
        },
      }
    : {
        high: {
          label: '高风险 · 面临延期',
          tone: 'text-[#DC2626]',
          bar: 'bg-[#DC2626]',
        },
        moderate: {
          label: '可控承压 · 需精简边界',
          tone: 'text-[#D4830A]',
          bar: 'bg-[#D4830A]',
        },
        low: {
          label: '稳态推进 · 按期可控',
          tone: 'text-[#0F766E]',
          bar: 'bg-[#0F766E]',
        },
      };

  const mitigationNotes = isEn
    ? {
        replace_vendor:
          'BW500 Move: Stopped endless rework with the legacy studio, aligned baseline QA directly with Xiaomi leads, and swapped in a tier-1 vendor on revised specs.',
        rebalance_scope:
          'Lock hero KV and core selling-point assets first; shift secondary collateral post-launch to protect the CN & Global launch window.',
        on_track:
          'Bandwidth and schedule are aligned—reserve 3–5 days for dual-market visual QA and customer-service FAQ alignment.',
      }
    : {
        replace_vendor:
          'BW500 破局动作：停止在原供应商反复返工，直接对齐小米平台负责人明确底线标准，紧急切换战略一级供应商按修订版交付。',
        rebalance_scope:
          '锁定首屏与核心卖点资产，次要延展物料转入上市后迭代，优先保住国内众筹与海外 Global 同步发布窗口。',
        on_track:
          '当前资源与排期匹配，可预留 3–5 天用于海内外素材一致性复检与客服 FAQ 口径统一。',
      };

  const clampSku = (val: number) =>
    setConcurrentProjects(Math.min(4, Math.max(1, val)));

  return (
    <div
      role="tabpanel"
      id="panel-vibe-bw500"
      aria-labelledby="tab-vibe-bw500"
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D8E3F3] pb-4">
        <div>
          <p className="font-mono text-xs font-medium text-[#1449B8]">
            {isEn
              ? 'Based on Xiaomi Outdoor Camera BW500 · Crisis Takeover & Global Dual Launch'
              : '源自小米室外摄像机 BW500 · 临危接手与海内外同步上市实战'}
          </p>
          <h4 className="mt-1.5 text-lg sm:text-xl font-extrabold tracking-tight text-[#12151C]">
            {isEn
              ? 'Concurrent Load & Vendor Compliance Recovery Simulator'
              : '多项目并发负载与供应商合规解危推演器'}
          </h4>
        </div>

        {!isInitialCrisis && (
          <button
            type="button"
            onClick={() => {
              setConcurrentProjects(4);
              setVendorStatus('blocked');
              setDesignSupport('solo');
            }}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-white border border-[#DCE6F5] text-xs font-semibold text-[#12151C] hover:border-[#1449B8] hover:text-[#1449B8] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {isEn ? 'Reset to Crisis State' : '重置至初始危机场景'}
          </button>
        )}
      </div>

      <ContextTriad columns={isEn ? BW500_COLUMNS_EN : BW500_COLUMNS_ZH} />

      {/* 3 Interactive Risk & Resource Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Control 1: Concurrent SKUs */}
        <div className="rounded-2xl bg-white border border-[#E3ECF7] p-5 shadow-[0_10px_28px_-20px_rgba(20,56,128,0.12)]">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="bw500-sku-slider"
              className="text-xs font-bold text-[#12151C]"
            >
              {isEn ? '1. Concurrent Active SKUs' : '1. 同期并发负责新品数'}
            </label>
            <span className="font-mono text-base font-bold text-[#1449B8] tabular-nums">
              {isEn ? `${concurrentProjects} SKUs` : `${concurrentProjects} 款`}
            </span>
          </div>
          <div className="mt-3.5 flex items-center gap-2.5">
            <button
              type="button"
              aria-label={isEn ? 'Decrease concurrent SKUs' : '减少并发项目数'}
              onClick={() => clampSku(concurrentProjects - 1)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#DCE6F5] bg-[#F7FAFF] font-mono text-sm font-semibold text-[#12151C] hover:border-[#1449B8] cursor-pointer"
            >
              -
            </button>
            <input
              id="bw500-sku-slider"
              type="range"
              min={1}
              max={4}
              step={1}
              value={concurrentProjects}
              onChange={(e) => setConcurrentProjects(Number(e.target.value))}
              className="w-full accent-[#1449B8] cursor-pointer"
            />
            <button
              type="button"
              aria-label={isEn ? 'Increase concurrent SKUs' : '增加并发项目数'}
              onClick={() => clampSku(concurrentProjects + 1)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#DCE6F5] bg-[#F7FAFF] font-mono text-sm font-semibold text-[#12151C] hover:border-[#1449B8] cursor-pointer"
            >
              +
            </button>
          </div>
          <p className="mt-2.5 text-[11px] text-[#7D889B]">
            {isEn
              ? 'Running in parallel with flagship X800 dashcam & more (1–4 SKUs)'
              : '含 S 级车载 X800 等多条线并行推进（1–4 款）'}
          </p>
        </div>

        {/* Control 2: Core 3D Vendor Status */}
        <div className="rounded-2xl bg-white border border-[#E3ECF7] p-5 shadow-[0_10px_28px_-20px_rgba(20,56,128,0.12)]">
          <p className="text-xs font-bold text-[#12151C]">
            {isEn ? '2. Core 3D / Visual Vendor Status' : '2. 核心 3D / 视觉供应商状态'}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl border border-[#E3ECF7] bg-[#F4F8FE] p-1">
            <button
              type="button"
              aria-pressed={vendorStatus === 'blocked'}
              onClick={() => setVendorStatus('blocked')}
              className={`min-h-8 rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                vendorStatus === 'blocked'
                  ? 'bg-[#DC2626] text-white shadow-xs'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              {isEn ? 'Legacy Blocked' : '原商审核受阻'}
            </button>
            <button
              type="button"
              aria-pressed={vendorStatus === 'recovered'}
              onClick={() => setVendorStatus('recovered')}
              className={`min-h-8 rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                vendorStatus === 'recovered'
                  ? 'bg-[#12151C] text-white shadow-xs'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              {isEn ? 'Tier-1 Swap' : '切换战略一级商'}
            </button>
          </div>
          <p className="mt-2.5 text-[11px] text-[#7D889B]">
            {isEn
              ? 'Legacy studio 3D render flaws blocked platform QA sign-off'
              : '原合作商渲染瑕疵卡死平台审核节点'}
          </p>
        </div>

        {/* Control 3: Internal Execution Bandwidth */}
        <div className="rounded-2xl bg-white border border-[#E3ECF7] p-5 shadow-[0_10px_28px_-20px_rgba(20,56,128,0.12)]">
          <p className="text-xs font-bold text-[#12151C]">
            {isEn ? '3. Internal Visual Bandwidth' : '3. 内部视觉协作带宽'}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl border border-[#E3ECF7] bg-[#F4F8FE] p-1">
            <button
              type="button"
              aria-pressed={designSupport === 'solo'}
              onClick={() => setDesignSupport('solo')}
              className={`min-h-8 rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                designSupport === 'solo'
                  ? 'bg-[#12151C] text-white shadow-xs'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              {isEn ? 'Solo Overload' : '单人超载推进'}
            </button>
            <button
              type="button"
              aria-pressed={designSupport === 'team'}
              onClick={() => setDesignSupport('team')}
              className={`min-h-8 rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                designSupport === 'team'
                  ? 'bg-[#1449B8] text-white shadow-xs'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              {isEn ? 'Cross-Team Assist' : '跨组协调支援'}
            </button>
          </div>
          <p className="mt-2.5 text-[11px] text-[#7D889B]">
            {isEn
              ? 'Escalated priorities and pulled senior design reinforcement'
              : '上报管理层重排优先级并抽调视觉骨干支援'}
          </p>
        </div>
      </div>

      {/* Live Pressure Readout + One-Click Leadership Recovery Moves */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-[24px] bg-white border border-[#E3ECF7] p-6 sm:p-7 shadow-[0_14px_36px_-22px_rgba(20,56,128,0.12)]">
        <div className="lg:col-span-6">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-xs font-medium text-[#525D70]">
              {isEn
                ? 'Live Delivery & Quality Pressure'
                : '当前交付周期与品质压力'}
            </p>
            <p className={`text-xs font-bold ${riskMeta[sim.riskLevel].tone}`}>
              {riskMeta[sim.riskLevel].label}
            </p>
          </div>

          <div className="mt-2.5 flex items-baseline gap-2.5">
            <span className="font-mono text-4xl font-bold text-[#12151C] tabular-nums">
              {sim.pressureScore}
            </span>
            <span className="font-mono text-sm text-[#7D889B] tabular-nums">
              / 100
            </span>
            <span className="ml-auto font-mono text-xs sm:text-sm font-semibold text-[#12151C] tabular-nums">
              {sim.scheduleSlipWeeks === 0
                ? isEn
                  ? 'Slip: 0 Wks (On Time)'
                  : '排期滑移：0 周（按期）'
                : isEn
                  ? `Slip Risk: +${sim.scheduleSlipWeeks} Wks`
                  : `排期风险：+${sim.scheduleSlipWeeks} 周`}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#E9EFF8]"
          >
            <div
              className={`h-full transition-all duration-200 ${riskMeta[sim.riskLevel].bar}`}
              style={{ width: `${sim.pressureScore}%` }}
            />
          </div>

          <div className="mt-4 rounded-2xl border border-[#E3ECF7] bg-[#F7FAFF] px-4 py-3.5">
            <p className="text-[11px] font-medium text-[#7D889B]">
              {isEn ? 'Dual-Market Asset Compliance' : '海内外物料合规状态'}
            </p>
            <p
              className={`mt-1 text-xs font-semibold ${
                vendorStatus === 'blocked' ? 'text-[#DC2626]' : 'text-[#0F766E]'
              }`}
            >
              {vendorStatus === 'blocked'
                ? isEn
                  ? 'QA Blocked · Legacy 3D materials failed Xiaomi S-tier bar'
                  : '审核受阻 · 原供应商 3D 渲染材质未过小米 S 级标准'
                : isEn
                  ? 'QA Approved · Tier-1 studio synced CN + Global assets on time'
                  : '审核通过 · 战略供应商按修订标准同步交付国内 + Global 物料'}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#E6EDF6] pt-5 lg:pt-0 lg:pl-7">
          <div>
            <p className="text-xs sm:text-sm font-bold text-[#12151C]">
              {isEn
                ? 'Execute Actual BW500 Recovery Moves'
                : '一键执行 BW500 真实解危动作'}
            </p>
            <p className="mt-1 text-xs text-[#525D70]">
              {isEn
                ? 'Trigger real PM interventions below to watch delivery risk drop back into the safe zone.'
                : '点击下方真实操盘动作，实时观察并发压力与排期滑移如何被压回可控区间'}
            </p>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() => setDesignSupport('team')}
                aria-pressed={designSupport === 'team'}
                className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                  designSupport === 'team'
                    ? 'border-[#0F766E]/30 bg-[#ECFDF5] text-[#0F766E]'
                    : 'border-[#12151C] bg-[#12151C] text-white hover:bg-[#232834]'
                }`}
              >
                <span>
                  {isEn
                    ? '01. Escalate priorities & mobilize senior design support'
                    : '01. 上报领导重排优先级，协调核心人手支援'}
                </span>
                <span className="font-mono text-[11px] whitespace-nowrap shrink-0">
                  {designSupport === 'team'
                    ? isEn
                      ? 'Done'
                      : '已执行'
                    : isEn
                      ? 'Run →'
                      : '点击执行 →'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setVendorStatus('recovered')}
                aria-pressed={vendorStatus === 'recovered'}
                className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                  vendorStatus === 'recovered'
                    ? 'border-[#0F766E]/30 bg-[#ECFDF5] text-[#0F766E]'
                    : 'border-[#1449B8] bg-[#1449B8] text-white hover:bg-[#0E3791]'
                }`}
              >
                <span>
                  {isEn
                    ? '02. Align Xiaomi lead directly & swap to tier-1 vendor'
                    : '02. 直连小米负责人，果断切换战略一级供应商'}
                </span>
                <span className="font-mono text-[11px] whitespace-nowrap shrink-0">
                  {vendorStatus === 'recovered'
                    ? isEn
                      ? 'Done'
                      : '已执行'
                    : isEn
                      ? 'Run →'
                      : '点击执行 →'}
                </span>
              </button>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#525D70]">
            {mitigationNotes[sim.mitigationKey]}
          </p>
        </div>
      </div>
    </div>
  );
}

export function VibeCodingLabBlock() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { aiWorkflowItems } = getPortfolioContent(lang);
  const [activeTab, setActiveTab] = useState<VibeTab>('feeder');

  const tabs: { id: VibeTab; index: string; label: string; sub: string }[] = isEn
    ? [
        {
          id: 'feeder',
          index: '01',
          label: 'Pet Feeder 2 Visual',
          sub: 'Overhead FOV × Bundle Sim',
        },
        {
          id: 'bw500',
          index: '02',
          label: 'Outdoor Cam BW500',
          sub: 'Concurrent Load × Vendor Swap',
        },
      ]
    : [
        {
          id: 'feeder',
          index: '01',
          label: '喂食器 2 可视版',
          sub: '俯拍盲区对比 × 套餐测算',
        },
        {
          id: 'bw500',
          index: '02',
          label: '室外摄像机 BW500',
          sub: '多项目并发 × 供应商解危',
        },
      ];

  return (
    <div className="rounded-[30px] sm:rounded-[34px] bg-gradient-to-br from-[#EDF3FC] via-[#F7FAFF] to-[#E5EFFC] border border-[#DFEAFA] p-6 sm:p-10 lg:p-11 shadow-[0_22px_58px_-30px_rgba(20,56,128,0.14)] text-[#12151C]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-[#D8E3F3]">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.1em] text-[#1449B8] uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#D4830A]" />
            Generative AI &amp; Vibe Coding Live Prototypes
          </p>
          <h3 className="mt-2.5 text-xl sm:text-[1.75rem] font-extrabold tracking-[-0.025em] text-[#12151C] leading-tight">
            {isEn ? (
              <>
                Vibe Coding in Action:{' '}
                <span className="text-[#D4830A]">
                  Turning Strategy into Clickable Prototypes
                </span>
              </>
            ) : (
              <>
                Vibe Coding 实战：
                <span className="text-[#D4830A]">
                  把营销策略做成可交互活原型
                </span>
              </>
            )}
          </h3>
        </div>

        {/* 2-Case Tactile Porcelain Switcher */}
        <div
          role="tablist"
          aria-label={
            isEn ? 'Switch live prototype case' : '切换 Vibe Coding 交互原型案例'
          }
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full lg:w-auto"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-vibe-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-vibe-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`text-left px-4 py-2.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#12151C] text-white border-[#12151C] shadow-[0_10px_24px_-12px_rgba(18,21,28,0.4)]'
                    : 'bg-white/90 text-[#12151C] border-white hover:border-[#C5D6EE] hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      isActive ? 'text-[#F0A52B]' : 'text-[#D4830A]'
                    }`}
                  >
                    {tab.index}
                  </span>
                  <span className="text-xs sm:text-[13px] font-bold whitespace-nowrap">
                    {tab.label}
                  </span>
                </div>
                <p
                  className={`mt-0.5 text-[11px] truncate ${
                    isActive ? 'text-white/70' : 'text-[#7D889B]'
                  }`}
                >
                  {tab.sub}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Interactive Prototype Stage */}
      <div className="mt-7">
        {activeTab === 'feeder' && <FeederVibePanel isEn={isEn} />}
        {activeTab === 'bw500' && <Bw500VibePanel isEn={isEn} />}
      </div>

      {/* Bottom 3-Column Daily AI Toolchain */}
      <div className="mt-10 pt-8 border-t border-[#D8E3F3] grid grid-cols-1 lg:grid-cols-3 gap-4">
        {aiWorkflowItems.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl p-5 border border-white bg-white/88 shadow-[0_10px_26px_-18px_rgba(20,56,128,0.10)]"
          >
            <p className="font-mono text-xs font-semibold text-[#D4830A]">
              {item.step} · {item.tool}
            </p>
            <h4 className="mt-2 text-sm sm:text-base font-bold text-[#12151C]">
              {item.role}
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-[#525D70] leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
