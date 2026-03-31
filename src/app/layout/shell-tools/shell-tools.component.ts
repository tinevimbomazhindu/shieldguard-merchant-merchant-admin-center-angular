import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { LegacyDashboardBridgeService } from '../../core/legacy/legacy-dashboard-bridge.service';
import { AppNavigationService } from '../../core/navigation/app-navigation.service';

@Component({
  selector: 'app-topbar-shell-tools',
  standalone: true,
  template: `
    <section class="shell-spotlight">
      <div>
        <div class="shell-eyebrow">Workspace Spotlight</div>
        <div class="shell-title-row">
          <h2 class="shell-title">{{ spotlightTitle }}</h2>
          <span class="shell-status">{{ spotlightStatus }}</span>
        </div>
        <p class="shell-summary">{{ spotlightSummary }}</p>
      </div>
      <div class="shell-actions">
        <button
          class="btn btn-outline shell-action-btn"
          type="button"
          (click)="navigate('dashboard')"
        >
          Home Base
        </button>
        <button
          class="btn btn-primary shell-action-btn"
          type="button"
          (click)="navigate('reports')"
        >
          Open Reports
        </button>
      </div>
    </section>

    <div class="productivity-strip">
      <button class="productivity-card" type="button" (click)="openFraudSection('alerts')">
        <span class="productivity-label">Risk Queue</span>
        <strong>5 active alerts</strong>
        <span class="productivity-meta">Investigate fraud hot spots</span>
      </button>
      <button class="productivity-card" type="button" (click)="openKycSection('submissions')">
        <span class="productivity-label">Regulatory</span>
        <strong>Q1 return in progress</strong>
        <span class="productivity-meta">Continue the submission pack</span>
      </button>
      <button class="productivity-card" type="button" (click)="navigate('wallet')">
        <span class="productivity-label">Liquidity</span>
        <strong>6 wallets need attention</strong>
        <span class="productivity-meta">Review low-balance merchants</span>
      </button>
    </div>
  `,
})
export class ShellToolsComponent {
  protected currentRoute = 'dashboard';
  private readonly destroyRef = inject(DestroyRef);

  private readonly routeMeta: Record<string, { title: string; summary: string; status: string }> = {
    dashboard: {
      title: 'Command Center',
      summary: 'Live collections pulse, alerts, and top-line activity across the network.',
      status: 'Healthy flow',
    },
    onboarding: {
      title: 'Merchant Onboarding',
      summary: 'Pipeline visibility for applications, approvals, and SLA watchpoints.',
      status: '12 in queue',
    },
    profiles: {
      title: 'Merchant Profiles',
      summary: 'Relationship health, merchant status, and operational context at a glance.',
      status: '1,284 merchants',
    },
    kyc: {
      title: 'KYC & Compliance',
      summary: 'Regulatory exposure, document review, and submission readiness.',
      status: '3 items due',
    },
    tiering: {
      title: 'Tier Performance',
      summary: 'Merchant segmentation, movement, and incentive eligibility.',
      status: 'Stable tiers',
    },
    monitor: {
      title: 'Real-Time Monitor',
      summary: 'Operational watchtower for live traffic, anomalies, and exception drift.',
      status: 'Streaming live',
    },
    capture: {
      title: 'Premium Capture',
      summary: 'Manual and assisted capture workflows for harder collection scenarios.',
      status: 'Operator ready',
    },
    channels: {
      title: 'Channels Control',
      summary: 'Payment rail health, routing mix, and incident posture.',
      status: '2 rails hot',
    },
    recon: {
      title: 'Reconciliation Hub',
      summary: 'Exception handling, suspense review, and settlement alignment.',
      status: '7 exceptions',
    },
    bulk: {
      title: 'Bulk Operations',
      summary: 'High-volume upload, validation, and scheduling workflows.',
      status: 'Queue active',
    },
    commissions: {
      title: 'Commission Desk',
      summary: 'Rates, payout posture, disputes, and incentive controls.',
      status: '363 pending',
    },
    wallet: {
      title: 'Wallet & Float',
      summary: 'Liquidity posture, top-ups, and merchant funding exposure.',
      status: '6 low balances',
    },
    settlements: {
      title: 'Settlement Flow',
      summary: 'Netting, confirmations, failures, and cutoff control.',
      status: 'Cutoff 16:00',
    },
    fraud: {
      title: 'Fraud & Risk',
      summary: 'Risk hotlist, AML pressure points, and active intervention paths.',
      status: '5 live alerts',
    },
    complaints: {
      title: 'Complaints Register',
      summary: 'Open complaints, service recovery, and regulatory escalations.',
      status: '8 open cases',
    },
    reports: {
      title: 'Reporting Studio',
      summary: 'Regulatory packs, operational packs, and executive snapshots.',
      status: '47 runs MTD',
    },
    api: {
      title: 'Integration Control',
      summary: 'Partner health, key management, and interface observability.',
      status: '6/7 connected',
    },
    settings: {
      title: 'System Settings',
      summary: 'Configuration posture, notifications, and platform governance.',
      status: 'Ops configured',
    },
  };

  constructor(
    private readonly router: Router,
    private readonly navigation: AppNavigationService,
    private readonly legacyBridge: LegacyDashboardBridgeService,
  ) {
    this.currentRoute = this.navigation.toRouteKey(this.router.url);

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((event) => {
        this.currentRoute = this.navigation.toRouteKey(event.urlAfterRedirects);
      });
  }

  protected get spotlightTitle(): string {
    return this.routeMeta[this.currentRoute]?.title ?? 'Merchant Admin Center';
  }

  protected get spotlightSummary(): string {
    return (
      this.routeMeta[this.currentRoute]?.summary ??
      'Operational command tools for collections, compliance, and finance.'
    );
  }

  protected get spotlightStatus(): string {
    return this.routeMeta[this.currentRoute]?.status ?? 'Ready';
  }

  navigate(page: string): void {
    void this.navigation.navigateToPage(page);
  }

  openFraudSection(sub: string): void {
    this.legacyBridge.openFraudSection(sub);
  }

  openKycSection(sub: string): void {
    this.legacyBridge.openKycSection(sub);
  }
}
