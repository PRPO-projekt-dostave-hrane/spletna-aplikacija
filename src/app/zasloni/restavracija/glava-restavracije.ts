import { httpResource } from '@angular/common/http';
import { Component, computed, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { Restavracija } from '../../api/modeli';
import { potRestavracije } from '../../api/poti';

@Component({
  selector: 'app-glava-restavracije',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <a routerLink="/" class="nazaj">← Izbira vloge</a>
    <h1>{{ ime() ?? 'Restavracija' }}</h1>
    <nav class="zavihki">
      <a [routerLink]="['/restavracija', id(), 'narocila']" routerLinkActive="aktivna">Naročila</a>
      <a [routerLink]="['/restavracija', id(), 'meni']" routerLinkActive="aktivna">Meni</a>
    </nav>
  `,
})
export class GlavaRestavracije {
  readonly id = input.required<string>();

  private readonly restavracija = httpResource<Restavracija>(() => potRestavracije(this.id()));
  protected readonly ime = computed(() =>
    this.restavracija.hasValue() ? this.restavracija.value().ime : undefined,
  );
}
