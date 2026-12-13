import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PORTFOLIO_ROOT } from '../data/portfolioData';
import { getPortfolioContent } from '../data/portfolioDataEn';
import { useLanguage } from '../i18n/LanguageContext';

export function ContactFooter() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const { candidateProfile } = getPortfolioContent(lang);

  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(
    null
  );
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [interviewNote, setInterviewNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMailto, setSubmittedMailto] = useState('');

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderContact.trim()) {
      setFormError(
        isEn
          ? 'Please enter your name and email/contact so I can reply promptly.'
          : '请填写您的称呼以及邮箱或联系方式，以便快速回复。'
      );
      return;
    }
    setFormError('');
    const subject = encodeURIComponent(
      isEn
        ? `[Brand Marketing & Events Interview] From ${senderName.trim()}`
        : `[品牌营销与事件岗位面试邀约] 来自 ${senderName.trim()}`
    );
    const body = encodeURIComponent(
      isEn
        ? `Hi Aurora,\n\nI'm ${senderName.trim()} (Contact: ${senderContact.trim()}).\n\nTopics & Scheduling:\n${
            interviewNote.trim() ||
            'Looking forward to connecting on brand events and marketing opportunities.'
          }\n`
        : `黄友情您好：\n\n我是 ${senderName.trim()}（联系方式：${senderContact.trim()}）。\n\n面谈意向与补充说明：\n${
            interviewNote.trim() || '期待就品牌事件与市场营销岗位进一步交流。'
          }\n`
    );
    setSubmittedMailto(
      `mailto:${candidateProfile.email}?subject=${subject}&body=${body}`
    );
  };

  return (
    <footer id="contact" className="bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12 sm:pt-22 sm:pb-16">
        {/* Sculpted Glacial-Mist Contact Finale Stage */}
        <div className="rounded-[30px] sm:rounded-[36px] bg-gradient-to-br from-[#EEF4FD] via-[#F7FAFF] to-[#E5EFFC] border border-[#E6EDF6] p-7 sm:p-11 lg:p-14 shadow-[0_20px_56px_-30px_rgba(20,56,128,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Direct Contact Details */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#1449B8] uppercase">
                08 · Interview &amp; Direct Contact
              </p>
              <h2 className="mt-3 text-2xl sm:text-[2rem] font-extrabold tracking-[-0.025em] text-[#12151C] leading-tight">
                {isEn ? (
                  <>
                    Let&apos;s Talk{' '}
                    <span className="text-[#D4830A]">
                      Brand Events &amp; Creative Growth
                    </span>
                  </>
                ) : (
                  <>
                    期待与您交流{' '}
                    <span className="text-[#D4830A]">品牌事件与创意合作</span>
                  </>
                )}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-[#525D70] leading-[1.78] max-w-lg">
                {isEn
                  ? 'Based in Shanghai and available for Shanghai / Beijing interviews. Reach out directly for the full PDF resume or generate an intro email in one click.'
                  : '常驻上海，支持上海 / 北京面谈；如需完整 PDF 简历或展开专题交流，欢迎直接联系或一键生成邀约邮件。'}
              </p>

              <div className="mt-8 space-y-3 max-w-md">
                {/* Phone / WeChat Row */}
                <div className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border border-white bg-white/88 backdrop-blur-sm shadow-[0_8px_22px_-16px_rgba(20,56,128,0.12)]">
                  <div className="flex items-center gap-3 min-w-0">
                    <Phone className="w-4 h-4 text-[#1449B8] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#7D889B]">
                        {isEn ? 'Phone / WeChat' : '电话 / 微信同号'}
                      </p>
                      <a
                        href={`tel:${candidateProfile.phone}`}
                        className="font-mono text-sm font-semibold text-[#12151C] hover:text-[#1449B8] tabular-nums"
                      >
                        {candidateProfile.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(candidateProfile.phone, 'phone')}
                    aria-live="polite"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full border transition-all active:scale-95 cursor-pointer shrink-0 ${
                      copiedField === 'phone'
                        ? 'border-[#1449B8] bg-[#EEF4FD] text-[#1449B8]'
                        : 'border-[#E3ECF7] bg-[#F7FAFF] hover:border-[#1449B8] text-[#12151C]'
                    }`}
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1449B8]" />
                        {isEn ? 'Copied' : '已复制'}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        {isEn ? 'Copy' : '复制'}
                      </>
                    )}
                  </button>
                </div>

                {/* Email Row */}
                <div className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border border-white bg-white/88 backdrop-blur-sm shadow-[0_8px_22px_-16px_rgba(20,56,128,0.12)]">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#1449B8] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#7D889B]">
                        {isEn ? 'Email' : '电子邮箱'}
                      </p>
                      <a
                        href={`mailto:${candidateProfile.email}`}
                        className="font-mono text-sm font-semibold text-[#12151C] hover:text-[#1449B8] truncate block"
                      >
                        {candidateProfile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(candidateProfile.email, 'email')}
                    aria-live="polite"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full border transition-all active:scale-95 cursor-pointer shrink-0 ${
                      copiedField === 'email'
                        ? 'border-[#1449B8] bg-[#EEF4FD] text-[#1449B8]'
                        : 'border-[#E3ECF7] bg-[#F7FAFF] hover:border-[#1449B8] text-[#12151C]'
                    }`}
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1449B8]" />
                        {isEn ? 'Copied' : '已复制'}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        {isEn ? 'Copy' : '复制'}
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs sm:text-sm">
                <a
                  href={PORTFOLIO_ROOT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#12151C] hover:text-[#1449B8] transition-colors underline underline-offset-4 decoration-[#C8D6EA] hover:decoration-[#1449B8]"
                >
                  {isEn
                    ? 'Open Full Original Portfolio Archive'
                    : '打开原作品集完整归档站'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Quick Interview Note Form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 rounded-[24px] border border-white bg-white/92 backdrop-blur-md shadow-[0_14px_38px_-24px_rgba(20,56,128,0.14)] space-y-4"
              >
                <div>
                  <h3 className="text-base font-bold text-[#12151C]">
                    {isEn
                      ? 'Draft a Quick Interview Invite'
                      : '快速生成面谈邀约邮件'}
                  </h3>
                  <p className="mt-1 text-xs text-[#7D889B]">
                    {isEn
                      ? `Fill in basic details to prepare a pre-addressed draft to ${candidateProfile.email}.`
                      : `填写基础信息即可一键生成邮件草稿发送至 ${candidateProfile.email}。`}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="sender-name"
                      className="block text-xs font-medium text-[#12151C] mb-1.5"
                    >
                      {isEn ? 'Your Name / Team' : '您的称呼 / 团队'}
                    </label>
                    <input
                      id="sender-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={
                        isEn
                          ? 'e.g. Alex · Brand Marketing Team'
                          : '例如：张经理 · 市场品牌部'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FBFF] border border-[#DCE6F5] focus:border-[#1449B8] focus:bg-white focus:outline-none rounded-xl text-[#12151C] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sender-contact"
                      className="block text-xs font-medium text-[#12151C] mb-1.5"
                    >
                      {isEn ? 'Your Email or Contact' : '您的邮箱或联系方式'}
                    </label>
                    <input
                      id="sender-contact"
                      type="text"
                      value={senderContact}
                      onChange={(e) => setSenderContact(e.target.value)}
                      placeholder={
                        isEn ? 'Email / Lark / Phone' : '邮箱 / 飞书 / 电话'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FBFF] border border-[#DCE6F5] focus:border-[#1449B8] focus:bg-white focus:outline-none rounded-xl text-[#12151C] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="interview-note"
                    className="block text-xs font-medium text-[#12151C] mb-1.5"
                  >
                    {isEn
                      ? 'Preferred Time or Topics (Optional)'
                      : '意向面谈时间或关注议题（选填）'}
                  </label>
                  <textarea
                    id="interview-note"
                    rows={3}
                    value={interviewNote}
                    onChange={(e) => setInterviewNote(e.target.value)}
                    placeholder={
                      isEn
                        ? 'e.g. Thursday afternoon intro call covering crossover events, brand IP, and S-tier launch PM'
                        : '例如：本周四下午线上初面，希望重点交流跨界 IP 事件、品牌文创与 S 级项目操盘经验'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FBFF] border border-[#DCE6F5] focus:border-[#1449B8] focus:bg-white focus:outline-none rounded-xl text-[#12151C] resize-none transition-colors"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-medium text-[#D92D20]" role="alert">
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="group tactile-capsule inline-flex items-center gap-3 pl-1.5 pr-6 py-1.5 rounded-full border border-[#E3ECF7] text-sm font-semibold text-[#12151C] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                  >
                    <span className="tactile-orb w-8 h-8 rounded-full flex items-center justify-center text-white">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    {isEn ? 'Generate Email Draft' : '生成面谈邀约草稿'}
                  </button>

                  {submittedMailto && (
                    <a
                      href={submittedMailto}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1449B8] hover:text-[#0E3791] underline underline-offset-4"
                    >
                      {isEn
                        ? 'Ready — click to open mail app'
                        : '已就绪，点击唤起邮件客户端发送'}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Quiet Minimal Footer Bar */}
        <div className="mt-12 pt-6 border-t border-[#E6EDF6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#7D889B]">
          <p>
            {isEn
              ? '© 2026 Aurora Huang · Brand Event Strategy · Crossover IP · S-Tier GTM Leadership'
              : '© 2026 黄友情 Aurora · 品牌事件策略 · 跨界 IP 营销 · S 级项目全链路操盘'}
          </p>
          <p className="font-mono tabular-nums">
            SHANGHAI · BEIJING · PORTFOLIO
          </p>
        </div>
      </div>
    </footer>
  );
}
