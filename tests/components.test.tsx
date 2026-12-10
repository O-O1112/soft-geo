import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  BentoCard,
  BentoTable,
  ButtonPill,
  CheckboxControl,
  CommandPalette,
  DateRangePicker,
  GeoAccordion,
  GeoDrawer,
  GeoModal,
  GeoPagination,
  MascotCloud,
  PinCodeInput,
  RadioControl,
  SegmentedToggle,
  SliderRuleCard,
  SoftGeoProvider,
  SoftGeoWelcomeModal,
  SwitchControl,
  VersionSplashBanner,
} from '../src';
import { App } from '../src/App';

describe('soft-geo core, editions, motion & extended components', () => {
  it('renders MascotCloud mood aria label and supports click squish inside BentoCard', () => {
    render(
      <BentoCard surface="navy">
        <MascotCloud mood="happy" />
      </BentoCard>,
    );
    const mascot = screen.getByRole('img', { name: 'SoftGeo mascot happy' });
    expect(mascot).toBeInTheDocument();
    fireEvent.click(mascot);
    expect(mascot.className).toContain('sg-anim-squish');
  });

  it('applies edition and motion attributes via SoftGeoProvider', () => {
    const { container } = render(
      <SoftGeoProvider edition="night-ops" motion="playful" applyToRoot={false}>
        <BentoCard>Night Ops</BentoCard>
      </SoftGeoProvider>,
    );
    const wrapper = container.querySelector('[data-sg-edition="night-ops"]');
    expect(wrapper).toHaveAttribute('data-sg-motion', 'playful');
  });

  it('toggles SwitchControl, CheckboxControl, RadioControl and SegmentedToggle', () => {
    const onSwitch = vi.fn();
    const onCheck = vi.fn();
    const onRadio = vi.fn();
    const onSeg = vi.fn();

    render(
      <div>
        <SwitchControl checked={false} onChange={onSwitch} label="防護" />
        <CheckboxControl checked={false} indeterminate onChange={onCheck} label="全選" />
        <RadioControl selected={false} onSelect={onRadio} label="選項一" />
        <SegmentedToggle options={['繁中', 'EN']} value={0} onChange={onSeg} />
      </div>,
    );

    fireEvent.click(screen.getByRole('switch'));
    expect(onSwitch).toHaveBeenCalledWith(true);

    const cb = screen.getByRole('checkbox');
    expect(cb).toHaveAttribute('aria-checked', 'mixed');
    fireEvent.click(cb);
    expect(onCheck).toHaveBeenCalledWith(true);

    fireEvent.click(screen.getByRole('radio'));
    expect(onRadio).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('EN'));
    expect(onSeg).toHaveBeenCalledWith(1);
  });

  it('handles PinCodeInput numeric input and SliderRuleCard changes', () => {
    const onPin = vi.fn();
    const onSlide = vi.fn();
    render(
      <div>
        <PinCodeInput value="12" onChange={onPin} />
        <SliderRuleCard label="專注時長" value={45} min={10} max={90} onChange={onSlide} />
      </div>,
    );

    fireEvent.change(screen.getByLabelText('PIN digit 3'), { target: { value: '7' } });
    expect(onPin).toHaveBeenCalledWith('127');

    fireEvent.change(screen.getByLabelText('專注時長'), { target: { value: '60' } });
    expect(onSlide).toHaveBeenCalledWith(60);
  });

  it('opens and closes GeoModal, GeoDrawer and filters CommandPalette', () => {
    const onCloseModal = vi.fn();
    const onCloseDrawer = vi.fn();
    const onRunCmd = vi.fn();

    render(
      <div>
        <GeoModal open title="休息彈窗" onClose={onCloseModal} />
        <GeoDrawer open title="安裝指南" onClose={onCloseDrawer}>
          <div>內容</div>
        </GeoDrawer>
        <CommandPalette
          open
          onClose={() => {}}
          commands={[
            { id: '1', label: '切換深藍主題', onRun: onRunCmd },
            { id: '2', label: '複製 Token', onRun: () => {} },
          ]}
        />
      </div>,
    );

    expect(screen.getByRole('dialog', { name: '休息彈窗' })).toBeInTheDocument();
    fireEvent.click(screen.getByText('稍後'));
    expect(onCloseModal).toHaveBeenCalledTimes(1);

    expect(screen.getByRole('dialog', { name: '安裝指南' })).toBeInTheDocument();

    const search = screen.getByPlaceholderText('輸入指令或搜尋組件...');
    fireEvent.change(search, { target: { value: '深藍' } });
    expect(screen.getByText('切換深藍主題')).toBeInTheDocument();
    expect(screen.queryByText('複製 Token')).not.toBeInTheDocument();
    fireEvent.click(screen.getByText('切換深藍主題'));
    expect(onRunCmd).toHaveBeenCalledTimes(1);
  });

  it('supports GeoAccordion, BentoTable, GeoPagination and DateRangePicker', () => {
    const onPage = vi.fn();
    const onRange = vi.fn();

    render(
      <div>
        <GeoAccordion
          items={[
            { id: '1', title: '第一段', content: '第一段內容' },
            { id: '2', title: '第二段', content: '第二段內容' },
          ]}
        />
        <BentoTable
          rows={[{ id: 'r1', name: 'Cursor.exe', category: '開發', duration: '1h', tone: 'protected', status: '白名單' }]}
        />
        <GeoPagination totalPages={3} currentPage={1} onChange={onPage} />
        <DateRangePicker selectedRange={[4, 8]} onChange={onRange} />
        <ButtonPill variant="mint">確認</ButtonPill>
      </div>,
    );

    expect(screen.getByText('第一段內容')).toBeInTheDocument();
    fireEvent.click(screen.getByText('第二段'));
    expect(screen.getByText('第二段內容')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Page 2' }));
    expect(onPage).toHaveBeenCalledWith(2);

    fireEvent.click(screen.getByText('10'));
    expect(onRange).toHaveBeenCalledWith([10, 10]);
  });

  it('renders Showcase App with 1.5 Welcome Modal and switches Editions, Motions, Templates and Tokens views', () => {
    render(<App />);
    expect(screen.getByRole('dialog', { name: 'Soft-Geo 1.5 Welcome' })).toBeInTheDocument();
    expect(screen.getByText('關於 1.5')).toBeInTheDocument();
    fireEvent.click(screen.getByText('進入展示站'));

    expect(screen.getByText('soft-geo UI / UX')).toBeInTheDocument();
    expect(screen.getByText('GeoShapes')).toBeInTheDocument();

    fireEvent.click(screen.getAllByText('Night Ops')[0]);
    expect(document.documentElement).toHaveAttribute('data-sg-edition', 'night-ops');

    fireEvent.click(screen.getByText('玩味 Playful'));
    expect(document.documentElement).toHaveAttribute('data-sg-motion', 'playful');

    fireEvent.click(screen.getByText('實戰模板'));
    expect(screen.getByText('Template 01 · Full Desktop Control Hub')).toBeInTheDocument();
    expect(screen.getByText('Mobile Companion')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Tokens 字典'));
    expect(screen.getByText('五大場景版本包匯入指南 (Packs Registry)')).toBeInTheDocument();
    expect(screen.getByText('Corner Radii Hierarchy')).toBeInTheDocument();
  });

  it('renders VersionSplashBanner with giant 1.5 and switches illustration variants', () => {
    const onChangeVariant = vi.fn();
    render(<VersionSplashBanner version="1.5" allowVariantSwitch onVariantChange={onChangeVariant} />);
    expect(screen.getAllByText('1.5').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByText('極簡鋼筆留白'));
    expect(onChangeVariant).toHaveBeenCalledWith('vector');

    fireEvent.click(screen.getByText('霓虹流光撞色'));
    expect(onChangeVariant).toHaveBeenCalledWith('neon');
  });

  it('switches SoftGeoWelcomeModal tabs and triggers startup checkbox callback', () => {
    const onShowChange = vi.fn();
    const onEditionChange = vi.fn();
    const onMotionChange = vi.fn();
    render(
      <SoftGeoWelcomeModal
        open
        onClose={() => {}}
        version="1.5"
        edition="focus"
        onEditionChange={onEditionChange}
        motion="elastic"
        onMotionChange={onMotionChange}
        showOnStartup
        onShowOnStartupChange={onShowChange}
      />,
    );

    fireEvent.click(screen.getByText('關於 1.5'));
    expect(screen.getByText('GitHub 開源套件庫 ↗')).toBeInTheDocument();

    fireEvent.click(screen.getByText('開始創作'));
    expect(screen.getByText('Night Ops · AI 與夜間數據面板')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('checkbox', { name: '每次啟動時顯示' }));
    expect(onShowChange).toHaveBeenCalledWith(false);
  });

  it('ships self-contained pure CSS dropin.css and runnable init CLI', () => {
    const dropin = fs.readFileSync(path.resolve('src/tokens/dropin.css'), 'utf8');
    expect(dropin).toContain('.sg-bento');
    expect(dropin).toContain('.sg-bento-navy');
    expect(dropin).toContain('.sg-pill-primary');
    expect(dropin).toContain('[data-sg-edition="night-ops"]');

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'soft-geo-cli-'));
    try {
      execFileSync(
        'node',
        [path.resolve('bin/cli.mjs'), 'init', '--edition=night-ops', '--motion=playful', `--dir=${tmpDir}`],
        { stdio: 'pipe' },
      );
      expect(fs.existsSync(path.join(tmpDir, 'tokens.css'))).toBe(true);
      expect(fs.existsSync(path.join(tmpDir, 'motion.css'))).toBe(true);
      expect(fs.existsSync(path.join(tmpDir, 'edition.css'))).toBe(true);
      expect(fs.existsSync(path.join(tmpDir, 'soft-geo-dropin.css'))).toBe(true);
      const html = fs.readFileSync(path.join(tmpDir, 'soft-geo.example.html'), 'utf8');
      expect(html).toContain('data-sg-edition="night-ops"');
      expect(html).toContain('data-sg-motion="playful"');
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
