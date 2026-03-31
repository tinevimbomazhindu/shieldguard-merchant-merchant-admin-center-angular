import { Component } from '@angular/core';
import { LegacyDashboardBridgeService } from '../../core/legacy/legacy-dashboard-bridge.service';
import { AppNavigationService } from '../../core/navigation/app-navigation.service';
import { TopbarPanelService, type TopbarPanelId } from '../../core/ui/topbar-panel.service';
import { ToastService, type ToastType } from '../../core/ui/toast.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  templateUrl: './topbar.component.html',
})
export class TopbarComponent {
  constructor(
    private readonly navigation: AppNavigationService,
    private readonly legacyBridge: LegacyDashboardBridgeService,
    private readonly toastService: ToastService,
    public readonly topbarPanels: TopbarPanelService,
  ) {}

  navigate(page: string): void {
    void this.navigation.navigateToPage(page);
  }

  togglePanel(panel: TopbarPanelId, event: Event): void {
    event.stopPropagation();
    this.topbarPanels.toggle(panel);
  }

  closePanel(panel?: TopbarPanelId): void {
    this.topbarPanels.close(panel);
  }

  openFraudSection(sub: string): void {
    this.closePanel('fraud');
    this.legacyBridge.openFraudSection(sub);
  }

  openReports(): void {
    this.closePanel('reports');
    this.navigate('reports');
  }

  openKycSection(sub: string): void {
    this.closePanel('reports');
    this.legacyBridge.openKycSection(sub);
  }

  toast(message: string, type: ToastType = 'success'): void {
    this.toastService.show(message, type);
  }

  openSettings(): void {
    this.closePanel('settings');
    this.navigate('settings');
  }

  signOut(): void {
    this.toast('You have been signed out', 'success');
    this.legacyBridge.reloadWindow(1500);
  }
}
