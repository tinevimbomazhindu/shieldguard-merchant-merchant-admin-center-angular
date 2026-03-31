import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'warning' | 'error';

export interface ToastState {
  message: string;
  type: ToastType;
  visible: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toast = signal<ToastState | null>(null);
  private hideTimeoutId?: number;

  show(message: string, type: ToastType = 'success', duration = 2600): void {
    if (this.hideTimeoutId !== undefined) {
      window.clearTimeout(this.hideTimeoutId);
    }

    this.toast.set({ message, type, visible: true });

    this.hideTimeoutId = window.setTimeout(() => this.clear(), duration);
  }

  clear(): void {
    this.toast.set(null);
    this.hideTimeoutId = undefined;
  }
}
