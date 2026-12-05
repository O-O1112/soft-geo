import React, { useState } from 'react';
import {
  AlertBanner,
  AppUsageBar,
  BentoCard,
  ButtonPill,
  Chip,
  DonutGauge,
  GeoAvatar,
  GeoBreadcrumbs,
  GeoContainer,
  GeoIconButton,
  GeoNavbar,
  GeoSidebarRail,
  GeoTabs,
  LinearProgress,
  ListRow,
  MascotCloud,
  PinCodeInput,
  SegmentedToggle,
  SelectDropdown,
  SemiArchGauge,
  SliderRuleCard,
  SparkBars,
  StatKPI,
  StatusPill,
  SwitchControl,
  ToastBanner,
  WaveBars,
  WeekStrip,
} from '../index';

export const TemplatesPage: React.FC = () => {
  const [rail, setRail] = useState(0);
  const [tab, setTab] = useState('overview');
  const [weekIdx, setWeekIdx] = useState(3);
  const [guardOn, setGuardOn] = useState(true);
  const [lang, setLang] = useState<0 | 1>(0);
  const [pin, setPin] = useState('482');
  const [focusMins, setFocusMins] = useState(45);
  const [limitHrs, setLimitHrs] = useState(4);
  const [ruleOpt, setRuleOpt] = useState('white');

  return (
    <div className="space-y-10">
      {/* Template 01: Full Desktop Control Hub */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold">Template 01 · Full Desktop Control Hub</h2>
          <span className="text-xs text-[var(--sg-text-secondary)]">SidebarRail + Bento Hero + Charts + Interactive Lists</span>
        </div>
        <div className="rounded-[32px] bg-[var(--sg-bg-surface-subtle)] border border-[var(--sg-border-subtle)] p-5 flex flex-col lg:flex-row gap-5">
          <GeoSidebarRail activeIndex={rail} onSelect={setRail} className="hidden lg:flex min-h-[540px]" />
          <div className="flex-1 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex-1 min-w-[280px]">
                <GeoNavbar activeId="overview" />
              </div>
              <GeoTabs
                tabs={[
                  { id: 'overview', label: '今日總覽' },
                  { id: 'week', label: '週趨勢' },
                  { id: 'rules', label: '黑白名單' },
                ]}
                activeId={tab}
                onChange={setTab}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-8">
                <AlertBanner message="偵測到新工具，建議設為白名單" actionLabel="套用" />
              </div>
              <div className="lg:col-span-4">
                <ToastBanner variant="success" message="規則已套用" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-6 space-y-4">
                <BentoCard surface="navy" className="space-y-5">
                  <div className="flex items-center justify-between">
                    <StatusPill tone="protected" label="正常運作中" />
                    <span className="text-xs text-slate-400">Code.exe · 專注保護中</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <MascotCloud mood="happy" size={86} />
                    <div>
                      <div className="sg-tabular text-4xl font-black">1h 57m</div>
                      <div className="text-xs text-slate-400 mt-1">今日心流累積 ／ 目標達成 76%</div>
                    </div>
                  </div>
                  <LinearProgress label="每日專注進度" value={76} dark />
                  <div className="flex flex-wrap gap-2.5">
                    <ButtonPill variant="coral">立刻鎖屏</ButtonPill>
                    <ButtonPill variant="primary">加時 +15m</ButtonPill>
                    <ButtonPill variant="mint">開始休息 5m</ButtonPill>
                  </div>
                </BentoCard>

                <BentoCard surface="light" className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">今日各程式時間明細</span>
                    <span className="rounded-full bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)] px-2.5 py-0.5 text-[11px] font-bold">
                      即時統計
                    </span>
                  </div>
                  <AppUsageBar appName="Code.exe" duration="1h 12m" percent={68} category="white" />
                  <AppUsageBar appName="msedge.exe" duration="32m" percent={34} category="gray" />
                  <AppUsageBar appName="RobloxBeta.exe" duration="18m" percent={19} category="black" />
                </BentoCard>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <StatKPI title="專注心流" value="1h 57m" />
                  <BentoCard surface="light" padding="sm" className="flex items-center justify-around">
                    <DonutGauge value={78} size={82} />
                    <SemiArchGauge value={65} width={104} />
                  </BentoCard>
                </div>

                <BentoCard surface="light" className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">週間節奏與規則即時開關</span>
                    <SegmentedToggle options={['繁中', 'EN']} value={lang} onChange={setLang} />
                  </div>
                  <WeekStrip activeIndex={weekIdx} onSelect={setWeekIdx} />
                  <ListRow
                    title="Cursor.exe"
                    subtitle="開發工具 · 1h 12m"
                    statusTone={guardOn ? 'protected' : 'neutral'}
                    statusLabel={guardOn ? '正常運作中' : '已暫停'}
                    trailing={<SwitchControl checked={guardOn} onChange={setGuardOn} />}
                  />
                </BentoCard>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                  <div className="sm:col-span-5">
                    <GeoContainer variant="ticket" badge="PASS 25m" className="h-full flex flex-col justify-end">
                      <div className="text-xs font-bold">護眼番茄通行券</div>
                    </GeoContainer>
                  </div>
                  <BentoCard surface="light" padding="sm" className="sm:col-span-7 flex flex-col justify-between">
                    <span className="text-xs font-bold">快捷幾何動作</span>
                    <div className="flex items-center justify-between gap-2 pt-2">
                      <GeoIconButton shape="circle" tone="azure" preset="plus" size={44} />
                      <GeoIconButton shape="squircle" tone="navy" preset="lock" size={44} />
                      <GeoIconButton shape="hex" tone="mint" preset="bolt" size={44} />
                      <GeoIconButton shape="leaf" tone="coral" preset="spark" size={44} />
                    </div>
                  </BentoCard>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template 02 & Template 03 Mobile Companion */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Template 02 · Analytics &amp; Rules Studio</h2>
            <GeoBreadcrumbs items={[{ label: '工作台' }, { label: '規則引擎' }, { label: '白名單' }]} />
          </div>
          <BentoCard surface="light" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Chip active>開發工具</Chip>
                <Chip>娛樂限制</Chip>
              </div>
              <div className="flex items-center gap-2">
                <GeoAvatar shape="circle" size={34} />
                <GeoAvatar shape="squircle" size={34} />
                <GeoAvatar shape="hex" size={34} />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-around gap-6 py-2">
              <SparkBars />
              <WaveBars />
              <DonutGauge value={54} color="azure" label="本週專注比" />
              <StatKPI title="達標天數" value="5 天" delta="+2 天" footnote="連續維持護眼節奏" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--sg-border-subtle)]">
              <div className="space-y-3">
                <SliderRuleCard label="單次連續專注" value={focusMins} min={15} max={90} accent="mint" onChange={setFocusMins} />
                <SliderRuleCard label="每日使用上限" value={limitHrs} min={1} max={10} unit="h" accent="azure" onChange={setLimitHrs} />
              </div>
              <div className="flex flex-col justify-between gap-3">
                <SelectDropdown
                  selectedId={ruleOpt}
                  onSelect={setRuleOpt}
                  options={[
                    { id: 'white', label: '白名單 · 自動順延' },
                    { id: 'gray', label: '灰名單 · 到時提醒' },
                    { id: 'black', label: '黑名單 · 嚴格鎖屏' },
                  ]}
                />
                <div className="flex items-center justify-between">
                  <PinCodeInput value={pin} onChange={setPin} />
                </div>
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Mobile Companion Bezel */}
        <div className="lg:col-span-4 space-y-3 flex flex-col items-center">
          <h2 className="text-base font-bold self-start">Mobile Companion</h2>
          <div className="w-[330px] rounded-[42px] bg-[var(--sg-bg-navy)] p-3.5 shadow-[var(--sg-shadow-navy)]">
            <div className="rounded-[30px] bg-[var(--sg-bg-canvas)] p-4 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MascotCloud size={28} />
                  <span className="text-xs font-bold">soft-geo Mobile</span>
                </div>
                <GeoAvatar shape="circle" size={32} />
              </div>
              <WeekStrip activeIndex={weekIdx} onSelect={setWeekIdx} />
              <BentoCard surface="navy" padding="sm" className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <StatusPill tone="protected" label="正常運作中" />
                  <span className="text-xs font-bold text-[var(--sg-accent-mint)]">78%</span>
                </div>
                <div className="sg-tabular text-2xl font-black">1h 32m</div>
                <LinearProgress label="專注進度" value={76} dark />
              </BentoCard>
              <div className="grid grid-cols-2 gap-2.5">
                <BentoCard surface="light" padding="sm" className="flex justify-center">
                  <DonutGauge value={78} size={74} />
                </BentoCard>
                <BentoCard surface="light" padding="sm" className="flex justify-center">
                  <SemiArchGauge value={65} width={98} label="今日限額" />
                </BentoCard>
              </div>
              <ToastBanner variant="success" message="規則已套用" />
              <div className="rounded-full bg-[var(--sg-bg-navy)] px-4 py-2 flex items-center justify-between">
                <GeoIconButton shape="circle" tone="azure" preset="plus" size={36} />
                <GeoIconButton shape="squircle" tone="navy" preset="lock" size={36} />
                <GeoIconButton shape="hex" tone="mint" preset="bolt" size={36} />
                <GeoIconButton shape="leaf" tone="coral" preset="spark" size={36} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
