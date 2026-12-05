import React, { useState } from 'react';
import {
  AlertBanner,
  AppUsageBar,
  BentoCard,
  BentoTable,
  ButtonPill,
  CheckboxControl,
  Chip,
  DateRangePicker,
  DonutGauge,
  EmptyState,
  GeoAccordion,
  GeoAvatar,
  GeoBreadcrumbs,
  GeoContainer,
  GeoIconButton,
  GeoNavbar,
  GeoPagination,
  GeoShape,
  GeoSidebarRail,
  GeoTabs,
  GeoTimeline,
  GeoTooltip,
  InputField,
  LinearProgress,
  ListRow,
  MascotCloud,
  MascotMood,
  OnboardingStepper,
  PinCodeInput,
  PopoverMenu,
  RadioControl,
  SegmentedToggle,
  SelectDropdown,
  SemiArchGauge,
  SkeletonRow,
  SliderRuleCard,
  SparkBars,
  StatKPI,
  StatusPill,
  SwitchControl,
  ToastBanner,
  WaveBars,
  WeekStrip,
} from '../index';

interface ShelfRackProps {
  title: string;
  spec: string;
  count: string | number;
  snippet: string;
  onCopy: (code: string) => void;
  children: React.ReactNode;
  className?: string;
}

const RackCard: React.FC<ShelfRackProps> = ({
  title,
  spec,
  count,
  snippet,
  onCopy,
  children,
  className = '',
}) => (
  <BentoCard surface="light" padding="md" className={`flex flex-col gap-4 ${className}`}>
    <div className="flex items-center justify-between gap-2 border-b border-[var(--sg-border-subtle)] pb-3">
      <div className="flex items-center gap-2 min-w-0">
        <h3 className="text-sm font-bold text-[var(--sg-text-primary)] truncate">{title}</h3>
        <span className="rounded-full bg-[var(--sg-bg-canvas)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--sg-text-secondary)]">
          {spec}
        </span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onCopy(snippet)}
          className="rounded-full bg-[var(--sg-bg-canvas)] hover:bg-[var(--sg-tint-azure)] hover:text-[var(--sg-accent-azure)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--sg-text-secondary)] transition-colors cursor-pointer"
        >
          JSX
        </button>
        <span className="rounded-full bg-[var(--sg-tint-azure)] text-[var(--sg-accent-azure)] px-2 py-0.5 text-[10px] font-bold">
          {count}
        </span>
      </div>
    </div>
    {children}
  </BentoCard>
);

export interface ShelfPageProps {
  onOpenModal: () => void;
  onOpenDrawer: () => void;
  onOpenCmd: () => void;
  onCopyToast: (msg: string) => void;
}

export const ShelfPage: React.FC<ShelfPageProps> = ({
  onOpenModal,
  onOpenDrawer,
  onOpenCmd,
  onCopyToast,
}) => {
  const [mood, setMood] = useState<MascotMood>('normal');
  const [navTab, setNavTab] = useState('today');
  const [railIdx, setRailIdx] = useState(0);
  const [weekIdx, setWeekIdx] = useState(3);
  const [sw1, setSw1] = useState(true);
  const [sw2, setSw2] = useState(false);
  const [chk1, setChk1] = useState(true);
  const [radioVal, setRadioVal] = useState<'a' | 'b'>('a');
  const [segVal, setSegVal] = useState<0 | 1>(0);
  const [pin, setPin] = useState('482');
  const [ruleSel, setRuleSel] = useState('white');
  const [sliderMint, setSliderMint] = useState(45);
  const [sliderAzure, setSliderAzure] = useState(64);
  const [sliderCoral, setSliderCoral] = useState(15);
  const [step, setStep] = useState(2);
  const [pageIdx, setPageIdx] = useState(1);
  const [range, setRange] = useState<[number, number]>([4, 8]);
  const [chips, setChips] = useState(['開發工具', '設計軟件', '娛樂限制']);

  const copySnippet = async (code: string) => {
    try {
      await navigator.clipboard?.writeText(code);
    } catch {
      // Clipboard fallback
    }
    onCopyToast(`已複製元件範例 (${code.slice(0, 26)}...)`);
  };

  return (
    <div className="space-y-8">
      {/* SHELF 01: Geometry & Identity */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[var(--sg-bg-navy)] text-white px-3 py-1 text-[10px] font-bold">SHELF 01</span>
            <h2 className="text-base font-bold">Geometry, Brand &amp; Identity</h2>
          </div>
          <span className="text-xs text-[var(--sg-text-secondary)]">純幾何圖騰 · 異形容器 · 互動雲朵 · 頭像與按鈕</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RackCard
            title="GeoShapes"
            spec="6 Silhouettes"
            count={6}
            snippet='<GeoShape shape="hex" tone="mint" size={64} />'
            onCopy={copySnippet}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {(['circle', 'squircle', 'hex', 'diamond', 'star', 'leaf'] as const).map((shape) => (
                <div key={shape} className="rounded-[16px] bg-[var(--sg-bg-canvas)] p-2.5 flex flex-col items-center gap-1.5">
                  <GeoShape shape={shape} size={54} />
                  <span className="text-[10px] font-semibold text-[var(--sg-text-secondary)] capitalize">{shape}</span>
                </div>
              ))}
            </div>
          </RackCard>

          <RackCard
            title="GeoContainers"
            spec="Ticket · Chamfer · Arch · Notched"
            count={4}
            snippet='<GeoContainer variant="ticket" badge="PASS · 25m">...</GeoContainer>'
            onCopy={copySnippet}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <GeoContainer variant="ticket" badge="PASS 25m">
                <div className="text-xs font-bold">專注通行證</div>
              </GeoContainer>
              <GeoContainer variant="chamfer">
                <div className="text-xs font-bold">FOCUS</div>
                <div className="text-[10px] text-[var(--sg-text-secondary)] mt-1">右上斜切角</div>
              </GeoContainer>
              <GeoContainer variant="arch">
                <div className="text-xs font-bold">ARCH · 01</div>
              </GeoContainer>
              <GeoContainer variant="notched">
                <div className="text-xs font-bold">CARD · +</div>
                <div className="text-[10px] text-[var(--sg-text-secondary)] mt-1">右上角按鈕</div>
              </GeoContainer>
            </div>
          </RackCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RackCard
            title="MascotCloud"
            spec="Interactive Mood"
            count={4}
            snippet='<MascotCloud mood="happy" size={76} />'
            onCopy={copySnippet}
            className="lg:col-span-4"
          >
            <div className="grid grid-cols-4 gap-2">
              {(['normal', 'happy', 'alert', 'angry'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMood(m)}
                  className={`rounded-[16px] p-2 flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                    mood === m ? 'bg-[var(--sg-tint-azure)] ring-2 ring-[var(--sg-accent-azure)]' : 'bg-[var(--sg-bg-canvas)]'
                  }`}
                >
                  <MascotCloud mood={m} size={56} />
                  <span className="text-[10px] font-bold capitalize">{m}</span>
                </button>
              ))}
            </div>
          </RackCard>

          <RackCard
            title="GeoAvatar"
            spec="4 Contours + Status"
            count={4}
            snippet='<GeoAvatar shape="squircle" status="protected" />'
            onCopy={copySnippet}
            className="lg:col-span-4"
          >
            <div className="grid grid-cols-4 gap-2">
              {([
                ['circle', 'protected'],
                ['squircle', 'azure'],
                ['hex', 'blocked'],
                ['leaf', 'warning'],
              ] as const).map(([shape, st]) => (
                <div key={shape} className="rounded-[16px] bg-[var(--sg-bg-canvas)] p-2.5 flex flex-col items-center gap-1.5">
                  <GeoAvatar shape={shape} status={st} size={48} />
                  <span className="text-[10px] font-semibold text-[var(--sg-text-secondary)] capitalize">{shape}</span>
                </div>
              ))}
            </div>
          </RackCard>

          <RackCard
            title="GeoIconButton"
            spec="4 Shapes + Icons"
            count={4}
            snippet='<GeoIconButton shape="hex" tone="mint" preset="bolt" />'
            onCopy={copySnippet}
            className="lg:col-span-4"
          >
            <div className="grid grid-cols-4 gap-2">
              {([
                ['circle', 'azure', 'plus'],
                ['squircle', 'navy', 'lock'],
                ['hex', 'mint', 'bolt'],
                ['leaf', 'coral', 'spark'],
              ] as const).map(([sh, tn, pr]) => (
                <div key={pr} className="rounded-[16px] bg-[var(--sg-bg-canvas)] p-2.5 flex flex-col items-center gap-1.5">
                  <GeoIconButton shape={sh} tone={tn} preset={pr} size={44} onClick={() => onCopyToast(`觸發 ${pr} 動作鈕`)} />
                  <span className="text-[10px] font-semibold text-[var(--sg-text-secondary)] capitalize">{pr}</span>
                </div>
              ))}
            </div>
          </RackCard>
        </div>
      </section>

      {/* SHELF 02: Surfaces, Modals & Navigation */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[var(--sg-bg-navy)] text-white px-3 py-1 text-[10px] font-bold">SHELF 02</span>
            <h2 className="text-base font-bold">Surfaces, Navigation &amp; Modals</h2>
          </div>
          <span className="text-xs text-[var(--sg-text-secondary)]">Bento 階層 · 導覽欄 · 分頁 · 彈窗觸發</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RackCard
            title="BentoCard"
            spec="R:28px · Light/Navy/Subtle"
            count={3}
            snippet='<BentoCard surface="navy">...</BentoCard>'
            onCopy={copySnippet}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <BentoCard surface="light" padding="sm">
                <div className="text-xs font-bold">Light Surface</div>
                <p className="text-[11px] text-[var(--sg-text-secondary)] mt-1">--sg-bg-surface</p>
              </BentoCard>
              <BentoCard surface="navy" padding="sm">
                <div className="text-xs font-bold">Navy Hero</div>
                <p className="text-[11px] text-slate-300 mt-1">--sg-bg-navy</p>
              </BentoCard>
              <BentoCard surface="subtle" padding="sm">
                <div className="text-xs font-bold">Subtle Card</div>
                <p className="text-[11px] text-[var(--sg-text-secondary)] mt-1">--sg-bg-surface-subtle</p>
              </BentoCard>
            </div>
          </RackCard>

          <RackCard
            title="Chips & Overlays Trigger"
            spec="Interactive Dialogs"
            count={3}
            snippet='<GeoModal open={open} onClose={...} title="休息時間到" />'
            onCopy={copySnippet}
            className="lg:col-span-5"
          >
            <div className="flex flex-wrap gap-2">
              {chips.map((c, idx) => (
                <Chip
                  key={c}
                  active={idx === 0}
                  onRemove={() => setChips((prev) => prev.filter((x) => x !== c))}
                >
                  {c}
                </Chip>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <ButtonPill size="sm" variant="navy" onClick={onOpenModal}>
                開啟 GeoModal
              </ButtonPill>
              <ButtonPill size="sm" variant="primary" onClick={onOpenDrawer}>
                開啟 Drawer
              </ButtonPill>
              <ButtonPill size="sm" variant="ghost" onClick={onOpenCmd}>
                ⌘K 指令面板
              </ButtonPill>
            </div>
          </RackCard>
        </div>

        <RackCard
          title="GeoNavigation"
          spec="Navbar · Tabs · Breadcrumbs · SidebarRail"
          count={4}
          snippet='<GeoNavbar activeId="overview" />'
          onCopy={copySnippet}
        >
          <div className="flex flex-col md:flex-row gap-5 items-center">
            <div className="flex-1 w-full space-y-4">
              <GeoNavbar activeId="overview" onSelect={(id) => onCopyToast(`切換頁面：${id}`)} />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <GeoTabs
                  tabs={[
                    { id: 'today', label: '今日總覽' },
                    { id: 'week', label: '週趨勢' },
                    { id: 'rules', label: '黑白名單' },
                  ]}
                  activeId={navTab}
                  onChange={setNavTab}
                />
                <GeoBreadcrumbs items={[{ label: '工作台' }, { label: '規則引擎' }, { label: '白名單' }]} />
              </div>
            </div>
            <GeoSidebarRail activeIndex={railIdx} onSelect={setRailIdx} className="h-[210px]" />
          </div>
        </RackCard>
      </section>

      {/* SHELF 03: Data Visualization & Lists */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[var(--sg-bg-navy)] text-white px-3 py-1 text-[10px] font-bold">SHELF 03</span>
            <h2 className="text-base font-bold">Data Visualization, KPIs &amp; Lists</h2>
          </div>
          <span className="text-xs text-[var(--sg-text-secondary)]">儀表圖表 · 週曆條 · 列表與用量進度</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RackCard
            title="GaugeCharts"
            spec="Donut · SemiArch · Bars"
            count={5}
            snippet='<DonutGauge value={78} color="mint" />'
            onCopy={copySnippet}
            className="lg:col-span-6"
          >
            <div className="flex flex-wrap items-end justify-around gap-4 py-1">
              <DonutGauge value={sliderMint + 30} color="mint" label="Donut Mint" />
              <DonutGauge value={sliderAzure} color="azure" label="Donut Azure" />
              <SemiArchGauge value={Math.min(100, sliderCoral * 4)} color="coral" label="SemiArch" />
              <SparkBars />
              <WaveBars />
            </div>
          </RackCard>

          <RackCard
            title="DataListsKPI"
            spec="KPI · WeekStrip · ListRow"
            count={4}
            snippet='<WeekStrip activeIndex={idx} onSelect={setIdx} />'
            onCopy={copySnippet}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-5 space-y-3">
                <StatKPI title="專注心流" value="1h 57m" />
                <SkeletonRow />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <WeekStrip activeIndex={weekIdx} onSelect={setWeekIdx} />
                <ListRow
                  title="Cursor.exe"
                  subtitle="開發工具 · 1h 12m"
                  statusTone={sw1 ? 'protected' : 'neutral'}
                  statusLabel={sw1 ? '正常運作中' : '已暫停'}
                  trailing={<SwitchControl checked={sw1} onChange={setSw1} />}
                />
              </div>
            </div>
          </RackCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RackCard
            title="StatusPill"
            spec="4 Tones"
            count={4}
            snippet='<StatusPill tone="protected" label="正常運作中" />'
            onCopy={copySnippet}
            className="lg:col-span-4"
          >
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-[14px] bg-[var(--sg-bg-canvas)] p-3 flex justify-center">
                <StatusPill tone="protected" label="正常運作中" />
              </div>
              <div className="rounded-[14px] bg-[var(--sg-bg-canvas)] p-3 flex justify-center">
                <StatusPill tone="warning" label="提醒順延中" />
              </div>
              <div className="rounded-[14px] bg-[var(--sg-bg-canvas)] p-3 flex justify-center">
                <StatusPill tone="blocked" label="觸發鎖定" />
              </div>
              <div className="rounded-[14px] bg-[var(--sg-bg-canvas)] p-3 flex justify-center">
                <StatusPill tone="neutral" label="已離線" />
              </div>
            </div>
          </RackCard>

          <RackCard
            title="OnboardingStepper"
            spec="Click to Step"
            count={3}
            snippet='<OnboardingStepper currentStep={step} onStepClick={setStep} />'
            onCopy={copySnippet}
            className="lg:col-span-4"
          >
            <div className="space-y-2.5">
              <OnboardingStepper currentStep={step} onStepClick={setStep} />
              <LinearProgress label="設定完成度" value={Math.round((step / 3) * 100)} />
            </div>
          </RackCard>

          <RackCard
            title="AppUsageBar"
            spec="White · Gray · Black"
            count={3}
            snippet='<AppUsageBar appName="Code.exe" duration="1h 12m" percent={58} />'
            onCopy={copySnippet}
            className="lg:col-span-4"
          >
            <div className="space-y-2">
              <AppUsageBar appName="Code.exe" duration="1h 12m" percent={62} category="white" />
              <AppUsageBar appName="msedge.exe" duration="32m" percent={34} category="gray" />
              <AppUsageBar appName="RobloxBeta.exe" duration="18m" percent={19} category="black" />
            </div>
          </RackCard>
        </div>
      </section>

      {/* SHELF 04: Buttons, Forms & Rule Sliders */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[var(--sg-bg-navy)] text-white px-3 py-1 text-[10px] font-bold">SHELF 04</span>
            <h2 className="text-base font-bold">Actions, Forms &amp; Rule Controls</h2>
          </div>
          <span className="text-xs text-[var(--sg-text-secondary)]">全圓角按鈕 · 開關勾選 · PIN 與下拉清單 · 動態滑桿</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RackCard
            title="ButtonPill"
            spec="5 Tones × 2 Sizes"
            count={10}
            snippet='<ButtonPill variant="primary" size="md">立刻鎖屏</ButtonPill>'
            onCopy={copySnippet}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap gap-2.5">
              <ButtonPill variant="primary">Primary 動作</ButtonPill>
              <ButtonPill variant="navy">Navy 按鈕</ButtonPill>
              <ButtonPill variant="mint">Mint 按鈕</ButtonPill>
              <ButtonPill variant="coral">Coral 按鈕</ButtonPill>
              <ButtonPill variant="ghost">Ghost 按鈕</ButtonPill>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <ButtonPill variant="primary" size="sm">Primary Sm</ButtonPill>
              <ButtonPill variant="navy" size="sm">Navy Sm</ButtonPill>
              <ButtonPill variant="mint" size="sm">Mint Sm</ButtonPill>
              <ButtonPill variant="coral" size="sm">Coral Sm</ButtonPill>
              <ButtonPill variant="ghost" size="sm">Ghost Sm</ButtonPill>
            </div>
          </RackCard>

          <RackCard
            title="SelectionControls & Toggle"
            spec="Interactive"
            count={9}
            snippet='<SwitchControl checked={on} onChange={setOn} />'
            onCopy={copySnippet}
            className="lg:col-span-5"
          >
            <div className="flex flex-wrap items-center gap-4">
              <SwitchControl checked={sw1} onChange={setSw1} label="守護" />
              <SwitchControl checked={sw2} onChange={setSw2} label="靜音" />
              <SegmentedToggle options={['繁中', 'EN']} value={segVal} onChange={setSegVal} />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <CheckboxControl checked={chk1} onChange={setChk1} label="核取" />
              <CheckboxControl checked={false} indeterminate onChange={() => {}} label="半選" />
              <RadioControl selected={radioVal === 'a'} onSelect={() => setRadioVal('a')} label="選項 A" />
              <RadioControl selected={radioVal === 'b'} onSelect={() => setRadioVal('b')} label="選項 B" />
            </div>
          </RackCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RackCard
            title="AdvancedForms & Inputs"
            spec="Input · PIN · Dropdown"
            count={6}
            snippet='<PinCodeInput value={pin} onChange={setPin} />'
            onCopy={copySnippet}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2.5">
                <InputField placeholder="+ 輸入規則或關鍵字..." />
                <InputField defaultValue="bad_pin" errorText="格式錯誤" />
                <InputField value="家長已鎖定規則" state="disabled" readOnly />
                <PinCodeInput value={pin} onChange={setPin} />
              </div>
              <SelectDropdown
                selectedId={ruleSel}
                onSelect={setRuleSel}
                options={[
                  { id: 'white', label: '白名單 · 自動順延' },
                  { id: 'gray', label: '灰名單 · 到時提醒' },
                  { id: 'black', label: '黑名單 · 嚴格鎖屏' },
                ]}
              />
            </div>
          </RackCard>

          <RackCard
            title="SliderRuleCard"
            spec="Live Range + Gauge Sync"
            count={3}
            snippet='<SliderRuleCard label="單次專注" value={v} accent="mint" onChange={setV} />'
            onCopy={copySnippet}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <SliderRuleCard label="單次連續專注" value={sliderMint} min={10} max={70} accent="mint" onChange={setSliderMint} />
              <SliderRuleCard label="心流達成目標" value={sliderAzure} min={10} max={100} unit="%" accent="azure" onChange={setSliderAzure} />
              <SliderRuleCard label="再提醒間隔" value={sliderCoral} min={5} max={25} accent="coral" onChange={setSliderCoral} />
            </div>
            <AlertBanner message="以上滑桿會即時連動上方 GaugeCharts 圓環與半圓儀表百分比！" actionLabel="重設" onAction={() => { setSliderMint(45); setSliderAzure(64); setSliderCoral(15); }} />
          </RackCard>
        </div>
      </section>

      {/* SHELF 05: Overlays, Feedback & Banners */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[var(--sg-bg-navy)] text-white px-3 py-1 text-[10px] font-bold">SHELF 05</span>
            <h2 className="text-base font-bold">Tooltips, Toasts &amp; Feedback</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RackCard
            title="Tooltip & ToastBanner"
            spec="Pointer + Notifications"
            count={5}
            snippet='<ToastBanner variant="success" message="規則已套用" />'
            onCopy={copySnippet}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-4">
              <GeoTooltip text="專注防護中" tone="navy" />
              <GeoTooltip text="點擊切換" tone="light" />
              <PopoverMenu
                actions={[
                  { label: '匯出 Tokens (CSS)', onClick: () => onCopyToast('匯出 CSS Tokens') },
                  { label: '切換雲朵表情', onClick: () => setMood(mood === 'happy' ? 'normal' : 'happy') },
                  { label: '清空規則', danger: true, onClick: () => onCopyToast('示範刪除確認') },
                ]}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <ToastBanner variant="success" message="規則已套用" />
              <ToastBanner variant="alert" message="即將鎖定" actionLabel="30s" />
              <ToastBanner variant="navy" message="已延長 15m" actionLabel="復原" />
            </div>
          </RackCard>
          <RackCard
            title="EmptyState"
            spec="Geo Illustration"
            count={1}
            snippet='<EmptyState title="今日無超時鎖定紀錄" />'
            onCopy={copySnippet}
            className="lg:col-span-5"
          >
            <EmptyState title="今日無超時鎖定紀錄" onAction={() => onCopyToast('已重新掃描活動程式')} />
          </RackCard>
        </div>
      </section>

      {/* SHELF 06: Extended Open-Source Components (8 New Additions) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[var(--sg-accent-azure)] text-white px-3 py-1 text-[10px] font-bold">NEW · SHELF 06</span>
            <h2 className="text-base font-bold">Extended Open-Source Kit (擴充元件樣式)</h2>
          </div>
          <span className="text-xs text-[var(--sg-text-secondary)]">Accordion · Drawer · ⌘K · BentoTable · Timeline · DateRange</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RackCard
            title="GeoAccordion"
            spec="Collapsible Bento"
            count={3}
            snippet='<GeoAccordion items={[...]} />'
            onCopy={copySnippet}
            className="lg:col-span-5"
          >
            <GeoAccordion
              items={[
                {
                  id: 'a1',
                  title: '心流順延智慧判斷',
                  badge: 'White',
                  shape: 'hex',
                  content: '當偵測到連續深度編碼或簡報編輯時，自動延後休息鎖定並累計心流積分。',
                },
                {
                  id: 'a2',
                  title: '離線 PIN 家長驗證機制',
                  badge: 'Zero Network',
                  shape: 'diamond',
                  content: '所有驗證皆於本機 SHA-256 雜湊比對，無任何雲端遙測與外部依賴。',
                },
                {
                  id: 'a3',
                  title: '雙色 Bento Token 系統',
                  shape: 'star',
                  content: '同時支援 #F3F6FB 柔霧雲白畫布與 #151D2E 深海夜藍主視覺卡片。',
                },
              ]}
            />
          </RackCard>

          <RackCard
            title="BentoTable & GeoPagination"
            spec="Rounded Data Grid"
            count={2}
            snippet='<BentoTable rows={rows} />'
            onCopy={copySnippet}
            className="lg:col-span-7"
          >
            <BentoTable
              rows={[
                { id: '1', name: 'Cursor.exe', category: '開發工具', duration: '1h 42m', tone: 'protected', status: '白名單' },
                { id: '2', name: 'Figma.exe', category: 'UI 設計', duration: '58m', tone: 'protected', status: '白名單' },
                { id: '3', name: 'msedge.exe', category: '網頁瀏覽', duration: '31m', tone: 'warning', status: '提醒中' },
                { id: '4', name: 'Steam.exe', category: '娛樂遊戲', duration: '12m', tone: 'blocked', status: '已限制' },
              ]}
            />
            <div className="flex justify-end">
              <GeoPagination totalPages={4} currentPage={pageIdx} onChange={setPageIdx} />
            </div>
          </RackCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RackCard
            title="GeoTimeline"
            spec="Dashed + Geo Nodes"
            count={3}
            snippet='<GeoTimeline items={[...]} />'
            onCopy={copySnippet}
            className="lg:col-span-6"
          >
            <GeoTimeline
              items={[
                { time: '09:15', title: '進入專注心流階段', detail: '偵測到 Cursor.exe 連續工作超過 30 分鐘', shape: 'star' },
                { time: '10:30', title: '觸發溫和護眼提醒', detail: '進行 5 分鐘伸展休息，視覺疲勞指數下降', shape: 'circle' },
                { time: '11:45', title: '同步 soft-geo Token 規範', detail: '匯出 CSS Variables 與 React 元件套件', shape: 'hex' },
              ]}
            />
          </RackCard>

          <RackCard
            title="DateRangePicker"
            spec="Interactive Calendar"
            count={1}
            snippet='<DateRangePicker selectedRange={range} onChange={setRange} />'
            onCopy={copySnippet}
            className="lg:col-span-6"
          >
            <div className="flex flex-wrap items-center gap-5">
              <DateRangePicker selectedRange={range} onChange={setRange} />
              <div className="flex-1 min-w-[180px] space-y-2.5 text-xs text-[var(--sg-text-secondary)]">
                <div className="font-bold text-[var(--sg-text-primary)]">目前已選區間：</div>
                <div className="rounded-[16px] bg-[var(--sg-bg-canvas)] p-3 font-bold text-[var(--sg-accent-azure)] sg-tabular">
                  2026 / 12 / {range[0]} — 12 / {range[1]}
                </div>
                <p>點擊任一日期重設起點，再點擊結束日期即可形成雙日期間隔膠囊。</p>
              </div>
            </div>
          </RackCard>
        </div>
      </section>
    </div>
  );
};
