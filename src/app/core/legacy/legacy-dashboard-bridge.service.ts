import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AppNavigationService } from '../navigation/app-navigation.service';
import { ModalService } from '../ui/modal.service';
import { TopbarPanelService } from '../ui/topbar-panel.service';
import { ToastService, type ToastType } from '../ui/toast.service';
type SectionHandlerName =
  | 'switchApi'
  | 'switchSettings'
  | 'switchRep'
  | 'switchDash'
  | 'switchMon'
  | 'switchRate'
  | 'switchFraud'
  | 'switchDispute'
  | 'switchBonus'
  | 'switchCom'
  | 'switchStl'
  | 'switchWlt'
  | 'switchChn'
  | 'switchOnb'
  | 'switchProfile'
  | 'switchTier'
  | 'switchKyc'
  | 'switchBulk'
  | 'switchCapture'
  | 'switchRecon';

interface SectionConfig {
  page: string;
  subs: string[];
  panelPrefix: string;
  navPrefix: string;
  navMode?: 'class' | 'segmented';
}

const SECTION_CONFIGS: Record<SectionHandlerName, SectionConfig> = {
  switchApi: {
    page: 'api',
    subs: ['overview', 'payment', 'core', 'regulatory2', 'keys', 'logs', 'webhooks'],
    panelPrefix: 'apisub-',
    navPrefix: 'asn-',
  },
  switchSettings: {
    page: 'settings',
    subs: ['general', 'notifications', 'users', 'thresholds', 'auditconfig', 'health'],
    panelPrefix: 'setsub-',
    navPrefix: 'ssn-',
  },
  switchRep: {
    page: 'reports',
    subs: [
      'overview',
      'collections',
      'channels',
      'merchants2',
      'financial',
      'commissions2',
      'regulatory',
      'aml2',
      'saved',
    ],
    panelPrefix: 'repsub-',
    navPrefix: 'rsn-',
  },
  switchDash: {
    page: 'dashboard',
    subs: [
      'overview',
      'performance',
      'channels',
      'merchants',
      'compliance',
      'alerts',
      'activity',
      'settlements',
      'commissions',
    ],
    panelPrefix: 'dashsub-',
    navPrefix: 'dsn-',
  },
  switchMon: {
    page: 'monitor',
    subs: [
      'dashboard',
      'feed',
      'velocity',
      'exceptions',
      'channels',
      'heatmap',
      'alerts',
      'merchants',
    ],
    panelPrefix: 'monsub-',
    navPrefix: 'msn-',
  },
  switchRate: {
    page: 'commissions',
    subs: ['matrix', 'bands', 'escalators', 'channel', 'history', 'simulator'],
    panelPrefix: 'rsub-',
    navPrefix: 'rseg-',
    navMode: 'segmented',
  },
  switchFraud: {
    page: 'fraud',
    subs: [
      'overview',
      'alerts',
      'dineo',
      'cash4',
      'segametsi-fr',
      'scoreboard',
      'aml',
      'watchlist',
      'rules',
      'transactions',
      'auditlog',
    ],
    panelPrefix: 'frsub-',
    navPrefix: 'fsn-',
  },
  switchDispute: {
    page: 'commissions',
    subs: ['open', 'segametsi', 'tiro', 'neo', 'rre', 'policy', 'resolved'],
    panelPrefix: 'dsub-',
    navPrefix: 'dseg-',
    navMode: 'segmented',
  },
  switchBonus: {
    page: 'commissions',
    subs: ['overview', 'escalators', 'performance', 'referral', 'oneoff', 'targets', 'history'],
    panelPrefix: 'bonussub-',
    navPrefix: 'bonseg-',
    navMode: 'segmented',
  },
  switchCom: {
    page: 'commissions',
    subs: [
      'overview',
      'all',
      'paid',
      'pending-com',
      'disputes',
      'kabo-com',
      'tshepho-com',
      'letlhogonolo-com',
      'rates',
      'bonuses',
      'payout',
      'analytics',
    ],
    panelPrefix: 'comsub-',
    navPrefix: 'csn-',
  },
  switchStl: {
    page: 'settlements',
    subs: [
      'overview',
      'pending',
      'processing',
      'confirmed',
      'failed',
      'netting',
      'waterfall',
      'sla',
      'history',
      'analytics',
    ],
    panelPrefix: 'ssub-',
    navPrefix: 'ssn-',
  },
  switchWlt: {
    page: 'wallet',
    subs: [
      'overview',
      'all',
      'low',
      'zero',
      'fund',
      'bulk-fund',
      'auto',
      'kabo-wlt',
      'tshepho-wlt',
      'analytics',
      'history',
    ],
    panelPrefix: 'wsub-',
    navPrefix: 'wsn-',
  },
  switchChn: {
    page: 'channels',
    subs: [
      'overview',
      'orange',
      'myzaka',
      'eft',
      'debit',
      'cash',
      'ussd',
      'routing',
      'incidents',
      'fees',
    ],
    panelPrefix: 'chsub-',
    navPrefix: 'csnn-',
  },
  switchOnb: {
    page: 'onboarding',
    subs: [
      'overview',
      'pipeline',
      'register',
      'individual',
      'corporate',
      'pending',
      'overdue',
      'approved',
      'rejected',
      'checklist',
      'sla',
      'analytics',
    ],
    panelPrefix: 'osub-',
    navPrefix: 'osn-',
  },
  switchProfile: {
    page: 'profiles',
    subs: [
      'directory',
      'active',
      'pending',
      'suspended',
      'kabo',
      'tshepho',
      'letlhogonolo',
      'segametsi',
      'dineo',
      'map',
      'compare',
    ],
    panelPrefix: 'psub-',
    navPrefix: 'psn-',
  },
  switchTier: {
    page: 'tiering',
    subs: [
      'overview',
      'agents',
      'brokers',
      'aggregators',
      'partners',
      'upgrades',
      'downgrades',
      'criteria',
      'incentives',
      'performance',
    ],
    panelPrefix: 'tsub-',
    navPrefix: 'tsn-',
  },
  switchKyc: {
    page: 'kyc',
    subs: [
      'overview',
      'compdash',
      'pending',
      'documents',
      'review',
      'aml',
      'watchlist',
      'transactions',
      'regulatory',
      'submissions',
      'riskframework',
      'incidents',
      'policies',
      'audit',
    ],
    panelPrefix: 'ksub-',
    navPrefix: 'ksn-',
  },
  switchBulk: {
    page: 'bulk',
    subs: [
      'overview',
      'upload',
      'mapping',
      'validation',
      'queue',
      'history',
      'errors',
      'templates',
      'schedule',
    ],
    panelPrefix: 'bsub-',
    navPrefix: 'bsn-',
  },
  switchCapture: {
    page: 'capture',
    subs: [
      'overview',
      'manual',
      'bulk',
      'multi',
      'unallocated',
      'partial',
      'reversal',
      'policy',
      'trends',
    ],
    panelPrefix: 'csub-',
    navPrefix: 'csn-',
  },
  switchRecon: {
    page: 'recon',
    subs: [
      'overview',
      'exceptions',
      'suspense',
      'aging',
      'bank',
      'mobile',
      'settlement',
      'orange',
      'myzaka',
      'mm-exceptions',
      'mm-reversals',
      'mm-log',
    ],
    panelPrefix: 'rsub-',
    navPrefix: 'rsn-',
  },
};

@Injectable({ providedIn: 'root' })
export class LegacyDashboardBridgeService {
  private readonly document = inject(DOCUMENT);
  private readonly modalService = inject(ModalService);
  private readonly topbarPanelService = inject(TopbarPanelService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);
  private monRefreshOn = true;

  constructor(private readonly navigation: AppNavigationService) {}

  navigate(page: string): Promise<boolean> {
    this.topbarPanelService.close();
    return this.navigation.navigateToPage(page);
  }

  openModal(id: string): void {
    this.modalService.open(id);
  }

  closeModal(id: string): void {
    this.modalService.close(id);
  }

  openFraudSection(sub: string): void {
    void this.switchSection('switchFraud', sub);
  }

  openKycSection(sub: string): void {
    void this.switchSection('switchKyc', sub);
  }

  switchSection(handler: SectionHandlerName, sub: string): Promise<boolean> | void {
    const config = SECTION_CONFIGS[handler];
    if (!config) {
      return;
    }

    const currentPage = this.navigation.toRouteKey(this.router.url);
    if (currentPage !== config.page) {
      return this.navigate(config.page).then((navigated) => {
        this.defer(() => this.applySection(config, sub));
        return navigated;
      });
    }

    this.applySection(config, sub);
  }

  filterTag(tag: HTMLElement | null): void {
    if (!tag) {
      return;
    }

    const row = tag.closest('.tag-row') ?? tag.parentElement;
    row?.querySelectorAll('.tag').forEach((item) => item.classList.remove('active'));
    tag.classList.add('active');
    this.showToast(`Filter: ${tag.textContent?.replace(/\s*\(.*\)/, '').trim() ?? ''}`, 'warning');
  }

  filterBulkHistory(tag: HTMLElement | null, type: string): void {
    const labels: Record<string, string> = {
      all: 'All uploads',
      complete: 'Complete uploads',
      partial: 'Partial uploads',
      failed: 'Failed uploads',
    };
    this.filterTagOnly(tag);
    this.showToast(`Showing: ${labels[type] ?? 'Uploads'}`, 'warning');
  }

  filterExc(tag: HTMLElement | null, type: string): void {
    const labels: Record<string, string> = {
      all: 'All exceptions',
      missing: 'Missing exceptions',
      short: 'Short payment exceptions',
      over: 'Overpayment exceptions',
      dup: 'Duplicate exceptions',
      unalloc: 'Unallocated exceptions',
    };
    this.filterTagOnly(tag);
    this.showToast(`Filtering: ${labels[type] ?? 'Exceptions'}`, 'warning');
  }

  calcUpdateFromMerchant(value: string): void {
    const presets: Record<
      string,
      { tier: string; rate: number; collections: number; escalator: number; bonus: number }
    > = {
      kabo: { tier: 'broker', rate: 3.5, collections: 482400, escalator: 0.25, bonus: 0 },
      tshepho: { tier: 'aggregator', rate: 4.2, collections: 391200, escalator: 0.5, bonus: 0 },
      letlhogonolo: { tier: 'agent', rate: 2.5, collections: 274800, escalator: 0.25, bonus: 0 },
      segametsi: { tier: 'partner', rate: 4.5, collections: 198500, escalator: 0, bonus: 0 },
    };

    const preset = presets[value];
    if (!preset) {
      return;
    }

    this.setInputValue('calc-tier', preset.tier);
    this.setInputValue('calc-rate', String(preset.rate));
    this.setInputValue('calc-collections', String(preset.collections));
    this.setInputValue('calc-escalator', String(preset.escalator));
    this.setInputValue('calc-bonus', String(preset.bonus));
    this.calcRun();
  }

  calcUpdateRate(): void {
    const tier = this.getInputValue('calc-tier');
    const defaults: Record<string, number> = {
      agent: 2.5,
      broker: 3.0,
      aggregator: 4.2,
      partner: 4.9,
    };
    this.setInputValue('calc-rate', String(defaults[tier] ?? 3));
    this.calcRun();
  }

  calcRun(): void {
    const collections = this.readNumber('calc-collections');
    const rate = this.readNumber('calc-rate');
    const escalator = this.readNumber('calc-escalator');
    const channelMod = this.readNumber('calc-channel');
    const bonus = this.readNumber('calc-bonus');
    const base = collections * (rate / 100);
    const uplift = collections * ((escalator + channelMod) / 100);
    const total = base + uplift + bonus;
    const effPct = collections > 0 ? (total / collections) * 100 : 0;

    this.setText('cr-collections', this.formatCurrency(collections));
    this.setText('cr-rate-lbl', `Base commission @ ${rate.toFixed(2)}%`);
    this.setText('cr-base', this.formatCurrency(base));
    this.setText(
      'cr-esc-lbl',
      `Escalator/channel uplift @ ${(escalator + channelMod).toFixed(2)}%`,
    );
    this.setText('cr-uplift', uplift !== 0 ? this.formatCurrency(uplift) : 'BWP 0');
    this.setText('cr-bonus', bonus > 0 ? this.formatCurrency(bonus) : 'BWP 0');
    this.setText('cr-total', this.formatCurrency(total));
    this.setText('cr-effective', `${effPct.toFixed(2)}%`);
    this.setText('cr-annual', this.formatCurrency(total * 12));
    this.setText('cr-pct', `${effPct.toFixed(2)}%`);
  }

  monToggleRefresh(): void {
    this.monRefreshOn = !this.monRefreshOn;
    this.setText('btn-refresh', `Auto-refresh: ${this.monRefreshOn ? 'ON' : 'OFF'}`);
    this.showToast(
      this.monRefreshOn ? 'Auto-refresh enabled (30s)' : 'Auto-refresh paused',
      this.monRefreshOn ? 'success' : 'warning',
    );
  }

  updateMPRemaining(): void {
    const total = this.readNumber('mp-total');
    this.setText('mp-total-display', `BWP ${total.toFixed(2)}`);
    this.setText('mp-alloc-display', 'BWP 0.00');
    this.setText('mp-remain-display', `BWP ${total.toFixed(2)}`);
  }

  showPolicyResult(value: string): void {
    const amount = this.getById<HTMLInputElement>('cap-amount');
    if (value.trim().toUpperCase() === 'BL-009841' && amount && !amount.value) {
      amount.value = '1250';
    }
  }

  showToast(message: string, type = 'success'): void {
    this.toastService.show(message, this.normalizeToastType(type));
  }

  reloadWindow(delay = 0): void {
    this.defer(() => window.location.reload(), delay);
  }

  defer(callback: () => void, delay = 0): void {
    window.setTimeout(callback, delay);
  }

  private applySection(config: SectionConfig, sub: string): void {
    config.subs.forEach((item) => {
      const isActive = item === sub;
      this.getById(`${config.panelPrefix}${item}`)?.classList.toggle('active', isActive);

      const nav = this.getById(`${config.navPrefix}${item}`);
      if (!nav) {
        return;
      }

      if (config.navMode === 'segmented') {
        this.applySegmentedNavStyle(nav, isActive);
      } else {
        nav.classList.toggle('active', isActive);
      }
    });

    this.getMainElement()?.scrollTo({ top: 0 });
  }

  private applySegmentedNavStyle(nav: HTMLElement, isActive: boolean): void {
    nav.style.background = isActive ? 'var(--orange-50)' : '#fff';
    nav.style.color = isActive ? 'var(--orange-500)' : 'var(--orange-700)';
    nav.style.fontWeight = isActive ? '600' : '400';
  }

  private filterTagOnly(tag: HTMLElement | null): void {
    if (!tag) {
      return;
    }

    const row = tag.closest('.tag-row') ?? tag.parentElement;
    row?.querySelectorAll('.tag').forEach((item) => item.classList.remove('active'));
    tag.classList.add('active');
  }

  private getMainElement(): HTMLElement | null {
    return this.document.querySelector('.main');
  }

  private getById<T extends HTMLElement = HTMLElement>(id: string): T | null {
    return this.document.getElementById(id) as T | null;
  }

  private setText(id: string, value: string): void {
    const element = this.getById(id);
    if (element) {
      element.textContent = value;
    }
  }

  private getInputValue(id: string): string {
    return this.getById<HTMLInputElement | HTMLSelectElement>(id)?.value ?? '';
  }

  private setInputValue(id: string, value: string): void {
    const element = this.getById<HTMLInputElement | HTMLSelectElement>(id);
    if (element) {
      element.value = value;
    }
  }

  private readNumber(id: string): number {
    return parseFloat(this.getInputValue(id)) || 0;
  }

  private formatCurrency(value: number): string {
    return `BWP ${Math.round(value).toLocaleString()}`;
  }

  private normalizeToastType(type?: string): ToastType {
    return type === 'error' || type === 'warning' ? type : 'success';
  }
}
