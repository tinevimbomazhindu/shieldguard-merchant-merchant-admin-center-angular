import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell.component';
import { ApiPageComponent } from './pages/api-page/api-page.component';
import { BulkPageComponent } from './pages/bulk-page/bulk-page.component';
import { CapturePageComponent } from './pages/capture-page/capture-page.component';
import { ChannelsPageComponent } from './pages/channels-page/channels-page.component';
import { CommissionsPageComponent } from './pages/commissions-page/commissions-page.component';
import { ComplaintsPageComponent } from './pages/complaints-page/complaints-page.component';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page.component';
import { FraudPageComponent } from './pages/fraud-page/fraud-page.component';
import { KycPageComponent } from './pages/kyc-page/kyc-page.component';
import { MonitorPageComponent } from './pages/monitor-page/monitor-page.component';
import { OnboardingPageComponent } from './pages/onboarding-page/onboarding-page.component';
import { ProfilesPageComponent } from './pages/profiles-page/profiles-page.component';
import { ReconPageComponent } from './pages/recon-page/recon-page.component';
import { ReportsPageComponent } from './pages/reports-page/reports-page.component';
import { SettingsPageComponent } from './pages/settings-page/settings-page.component';
import { SettlementsPageComponent } from './pages/settlements-page/settlements-page.component';
import { TieringPageComponent } from './pages/tiering-page/tiering-page.component';
import { WalletPageComponent } from './pages/wallet-page/wallet-page.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardPageComponent },
      { path: 'onboarding', component: OnboardingPageComponent },
      { path: 'profiles', component: ProfilesPageComponent },
      { path: 'kyc', component: KycPageComponent },
      { path: 'tiering', component: TieringPageComponent },
      { path: 'monitor', component: MonitorPageComponent },
      { path: 'capture', component: CapturePageComponent },
      { path: 'channels', component: ChannelsPageComponent },
      { path: 'recon', component: ReconPageComponent },
      { path: 'bulk', component: BulkPageComponent },
      { path: 'commissions', component: CommissionsPageComponent },
      { path: 'wallet', component: WalletPageComponent },
      { path: 'settlements', component: SettlementsPageComponent },
      { path: 'fraud', component: FraudPageComponent },
      { path: 'complaints', component: ComplaintsPageComponent },
      { path: 'reports', component: ReportsPageComponent },
      { path: 'api', component: ApiPageComponent },
      { path: 'settings', component: SettingsPageComponent },
    ],
  },
  { path: '**', redirectTo: '' },
];
