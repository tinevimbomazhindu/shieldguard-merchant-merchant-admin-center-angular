import { Component } from '@angular/core';
import { AngularPageComponent } from '../../core/ui/angular-page.component';
import { ModalService } from '../../core/ui/modal.service';

@Component({
  selector: 'app-legacy-overlays',
  standalone: true,
  templateUrl: './legacy-overlays.component.html',
})
export class LegacyOverlaysComponent extends AngularPageComponent {
  constructor(public readonly modalService: ModalService) {
    super();
  }
}
