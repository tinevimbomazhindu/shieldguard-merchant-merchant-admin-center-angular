import { inject } from '@angular/core';
import { LegacyDashboardBridgeService } from '../legacy/legacy-dashboard-bridge.service';

export abstract class AngularPageComponent {
  protected readonly ui = inject(LegacyDashboardBridgeService);

  navigate(page: string): void {
    void this.ui.navigate(page);
  }

  showToast(message: string, type = 'success'): void {
    this.ui.showToast(message, type);
  }

  openModal(id: string): void {
    this.ui.openModal(id);
  }

  closeModal(id: string): void {
    this.ui.closeModal(id);
  }

  switchApi(sub: string): void {
    void this.ui.switchSection('switchApi', sub);
  }
  switchSettings(sub: string): void {
    void this.ui.switchSection('switchSettings', sub);
  }
  switchRep(sub: string): void {
    void this.ui.switchSection('switchRep', sub);
  }
  switchDash(sub: string): void {
    void this.ui.switchSection('switchDash', sub);
  }
  switchMon(sub: string): void {
    void this.ui.switchSection('switchMon', sub);
  }
  switchRate(sub: string): void {
    void this.ui.switchSection('switchRate', sub);
  }
  switchFraud(sub: string): void {
    void this.ui.switchSection('switchFraud', sub);
  }
  switchDispute(sub: string): void {
    void this.ui.switchSection('switchDispute', sub);
  }
  switchBonus(sub: string): void {
    void this.ui.switchSection('switchBonus', sub);
  }
  switchCom(sub: string): void {
    void this.ui.switchSection('switchCom', sub);
  }
  switchStl(sub: string): void {
    void this.ui.switchSection('switchStl', sub);
  }
  switchWlt(sub: string): void {
    void this.ui.switchSection('switchWlt', sub);
  }
  switchChn(sub: string): void {
    void this.ui.switchSection('switchChn', sub);
  }
  switchOnb(sub: string): void {
    void this.ui.switchSection('switchOnb', sub);
  }
  switchProfile(sub: string): void {
    void this.ui.switchSection('switchProfile', sub);
  }
  switchTier(sub: string): void {
    void this.ui.switchSection('switchTier', sub);
  }
  switchKyc(sub: string): void {
    void this.ui.switchSection('switchKyc', sub);
  }
  switchBulk(sub: string): void {
    void this.ui.switchSection('switchBulk', sub);
  }
  switchCapture(sub: string): void {
    void this.ui.switchSection('switchCapture', sub);
  }
  switchRecon(sub: string): void {
    void this.ui.switchSection('switchRecon', sub);
  }

  filterTag(tag: HTMLElement | null): void {
    this.ui.filterTag(tag);
  }

  filterBulkHistory(tag: HTMLElement | null, type: string): void {
    this.ui.filterBulkHistory(tag, type);
  }

  filterExc(tag: HTMLElement | null, type: string): void {
    this.ui.filterExc(tag, type);
  }

  calcUpdateFromMerchant(value: string): void {
    this.ui.calcUpdateFromMerchant(value);
  }

  calcUpdateRate(): void {
    this.ui.calcUpdateRate();
  }

  calcRun(): void {
    this.ui.calcRun();
  }

  monToggleRefresh(): void {
    this.ui.monToggleRefresh();
  }

  updateMPRemaining(): void {
    this.ui.updateMPRemaining();
  }

  showPolicyResult(value: string): void {
    this.ui.showPolicyResult(value);
  }

  openProfile(sub: string, event?: Event): void {
    event?.stopPropagation();
    void this.ui.navigate('profiles').then(() => this.ui.defer(() => this.switchProfile(sub)));
  }

  openFraud(sub: string, event?: Event): void {
    event?.stopPropagation();
    this.ui.openFraudSection(sub);
  }

  openKyc(sub: string, event?: Event): void {
    event?.stopPropagation();
    this.ui.openKycSection(sub);
  }

  openRecon(sub?: string, event?: Event): void {
    event?.stopPropagation();
    if (sub) {
      void this.ui.switchSection('switchRecon', sub);
      return;
    }
    this.navigate('recon');
  }

  openChannels(sub?: string, event?: Event): void {
    event?.stopPropagation();
    if (sub) {
      void this.ui.switchSection('switchChn', sub);
      return;
    }
    this.navigate('channels');
  }

  openTier(sub?: string, event?: Event): void {
    event?.stopPropagation();
    if (sub) {
      void this.ui.switchSection('switchTier', sub);
      return;
    }
    this.navigate('tiering');
  }

  openMonitor(sub?: string, event?: Event): void {
    event?.stopPropagation();
    if (sub) {
      void this.ui.switchSection('switchMon', sub);
      return;
    }
    this.navigate('monitor');
  }

  openCommissions(sub?: string, event?: Event): void {
    event?.stopPropagation();
    if (sub) {
      void this.ui.switchSection('switchCom', sub);
      return;
    }
    this.navigate('commissions');
  }
}
