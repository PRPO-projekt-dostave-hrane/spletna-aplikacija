import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ni-najdeno',
  imports: [RouterLink],
  template: `
    <h1>Strani ni</h1>
    <p>Naslov ne obstaja. <a routerLink="/">Nazaj na začetek</a>.</p>
  `,
})
export class NiNajdeno {}
