import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MojaNarocila } from '../../stanje/moja-narocila';
import { VrsticaNarocila } from './vrstica-narocila';

@Component({
  selector: 'app-moja-narocila',
  imports: [RouterLink, VrsticaNarocila],
  templateUrl: './moja-narocila.html',
})
export class MojaNarocilaSeznam {
  protected readonly mojaNarocila = inject(MojaNarocila);
}
