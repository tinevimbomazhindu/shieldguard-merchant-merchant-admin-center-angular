import { Component, computed, inject } from '@angular/core';
import { ToastService } from '../../core/ui/toast.service';

@Component({
  selector: 'app-toast-outlet',
  standalone: true,
  template: `
    @if (toast(); as currentToast) {
      <div
        class="toast show"
        [class.success]="currentToast.type === 'success'"
        [class.warning]="currentToast.type === 'warning'"
        [class.error]="currentToast.type === 'error'"
      >
        {{ currentToast.message }}
      </div>
    }
  `,
})
export class ToastOutletComponent {
  private readonly toastService = inject(ToastService);

  protected readonly toast = computed(() => this.toastService.toast());
}
