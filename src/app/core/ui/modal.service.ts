import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ModalService {
  readonly activeModalId = signal<string | null>(null);

  open(id: string): void {
    this.activeModalId.set(id);
  }

  close(id?: string): void {
    if (!id || this.activeModalId() === id) {
      this.activeModalId.set(null);
    }
  }

  isOpen(id: string): boolean {
    return this.activeModalId() === id;
  }
}
