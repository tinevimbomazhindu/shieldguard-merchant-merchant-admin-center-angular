import { Injectable, signal } from '@angular/core';

export type TopbarPanelId = 'reports' | 'complaints' | 'settings' | 'fraud' | 'avatar';

@Injectable({ providedIn: 'root' })
export class TopbarPanelService {
  readonly activePanel = signal<TopbarPanelId | null>(null);

  toggle(panel: TopbarPanelId): void {
    this.activePanel.set(this.activePanel() === panel ? null : panel);
  }

  open(panel: TopbarPanelId): void {
    this.activePanel.set(panel);
  }

  close(panel?: TopbarPanelId): void {
    if (!panel || this.activePanel() === panel) {
      this.activePanel.set(null);
    }
  }

  isOpen(panel: TopbarPanelId): boolean {
    return this.activePanel() === panel;
  }
}
