import { httpResource } from '@angular/common/http';
import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Restavracija, Seznam } from '../../api/modeli';
import { vrednost } from '../../pomoc/vnos';

@Component({
  selector: 'app-restavracije',
  imports: [RouterLink],
  templateUrl: './restavracije.html',
})
export class Restavracije {
  protected readonly kuhinja = signal('');

  /** Vse restavracije, le za seznam kuhinj v filtru. */
  private readonly vse = httpResource<Seznam<Restavracija>>(() => ({
    url: '/v1/restavracije',
    params: { limit: 100 },
  }));
  protected readonly kuhinje = computed(() =>
    this.vse.hasValue() ? [...new Set(this.vse.value().items.map((r) => r.kuhinja))].sort() : [],
  );

  protected readonly restavracije = httpResource<Seznam<Restavracija>>(() => {
    const params: Record<string, string | number> = { limit: 100 };
    if (this.kuhinja()) {
      params['kuhinja'] = this.kuhinja();
    }
    return { url: '/v1/restavracije', params };
  });
  protected readonly seznam = computed(() =>
    this.restavracije.hasValue() ? this.restavracije.value().items : undefined,
  );

  protected readonly vrednost = vrednost;
}
