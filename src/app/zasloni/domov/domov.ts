import { httpResource } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { Restavracija, Seznam } from '../../api/modeli';
import { vrednost } from '../../pomoc/vnos';

@Component({
  selector: 'app-domov',
  imports: [RouterLink],
  templateUrl: './domov.html',
})
export class Domov {
  private readonly router = inject(Router);

  protected readonly restavracije = httpResource<Seznam<Restavracija>>(() => ({
    url: '/v1/restavracije',
    params: { limit: 100 },
  }));
  protected readonly seznam = computed(() =>
    this.restavracije.hasValue() ? this.restavracije.value().items : [],
  );
  protected readonly izbrana = signal('');
  protected readonly vrednost = vrednost;

  protected odpri(): void {
    if (this.izbrana()) {
      void this.router.navigate(['/restavracija', this.izbrana(), 'narocila']);
    }
  }
}
