import { AfterViewInit, Component, DestroyRef, ElementRef, ViewChild, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TopbarPanelService } from '../../core/ui/topbar-panel.service';
import { LegacyOverlaysComponent } from '../legacy-overlays/legacy-overlays.component';
import { ShellToolsComponent } from '../shell-tools/shell-tools.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { ToastOutletComponent } from '../toast-outlet/toast-outlet.component';
import { TopbarComponent } from '../topbar/topbar.component';

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    TopbarComponent,
    SidebarComponent,
    ShellToolsComponent,
    LegacyOverlaysComponent,
    ToastOutletComponent,
  ],
  template: `
    <app-topbar />
    <div class="layout">
      <app-sidebar />
      <main #mainContent class="main">
        <div class="shell-main-head">
          <app-topbar-shell-tools />
        </div>
        <router-outlet (activate)="onRouteActivate()" />
      </main>
    </div>
    <app-legacy-overlays />
    <app-toast-outlet />
  `,
})
export class ShellComponent implements AfterViewInit {
  @ViewChild('mainContent')
  private mainContent?: ElementRef<HTMLElement>;

  private readonly destroyRef = inject(DestroyRef);
  private readonly topbarPanels = inject(TopbarPanelService);

  constructor(private readonly router: Router) {}

  ngAfterViewInit(): void {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.resetScroll());

    queueMicrotask(() => this.resetScroll());
  }

  onRouteActivate(): void {
    queueMicrotask(() => {
      this.topbarPanels.close();
      this.resetScroll();
    });
  }

  private resetScroll(): void {
    this.mainContent?.nativeElement.scrollTo({ top: 0 });
  }
}
