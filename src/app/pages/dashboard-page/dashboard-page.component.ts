import { Component, signal } from '@angular/core';
import { AngularPageComponent } from '../../core/ui/angular-page.component';

type DashboardSection =
  | 'overview'
  | 'performance'
  | 'channels'
  | 'merchants'
  | 'compliance'
  | 'alerts'
  | 'activity'
  | 'settlements'
  | 'commissions';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
})
export class DashboardPageComponent extends AngularPageComponent {
  readonly currentSection = signal<DashboardSection>('overview');

  setSection(section: DashboardSection): void {
    this.currentSection.set(section);
  }

  isSection(section: DashboardSection): boolean {
    return this.currentSection() === section;
  }
}
