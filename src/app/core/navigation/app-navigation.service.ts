import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AppNavigationService {
  constructor(private readonly router: Router) {}

  navigateToPage(page: string): Promise<boolean> {
    return this.router.navigateByUrl(this.toUrl(page));
  }

  toRouteKey(url: string): string {
    return url.split('?')[0].replace(/^\/+/, '') || 'dashboard';
  }

  private toUrl(page: string): string {
    return page === 'dashboard' ? '/dashboard' : `/${page}`;
  }
}
