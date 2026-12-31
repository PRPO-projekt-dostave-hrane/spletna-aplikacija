import { Routes } from '@angular/router';

import { Domov } from './zasloni/domov/domov';
import { MeniRestavracije } from './zasloni/meni-restavracije/meni-restavracije';
import { MojaNarocilaSeznam } from './zasloni/moja-narocila/moja-narocila';
import { NarociloPodrobnosti } from './zasloni/narocilo/narocilo';
import { NiNajdeno } from './zasloni/ni-najdeno/ni-najdeno';
import { NarocilaRestavracije } from './zasloni/restavracija/narocila-restavracije';
import { UrejanjeMenija } from './zasloni/restavracija/urejanje-menija';
import { Restavracije } from './zasloni/restavracije/restavracije';

export const routes: Routes = [
  { path: '', component: Domov, title: 'Dostava hrane' },
  { path: 'restavracije', component: Restavracije, title: 'Restavracije' },
  { path: 'restavracije/:id', component: MeniRestavracije, title: 'Meni' },
  { path: 'narocila', component: MojaNarocilaSeznam, title: 'Moja naročila' },
  { path: 'narocila/:id', component: NarociloPodrobnosti, title: 'Naročilo' },
  { path: 'restavracija/:id', redirectTo: 'restavracija/:id/narocila', pathMatch: 'full' },
  { path: 'restavracija/:id/narocila', component: NarocilaRestavracije, title: 'Naročila restavracije' },
  { path: 'restavracija/:id/meni', component: UrejanjeMenija, title: 'Urejanje menija' },
  { path: '**', component: NiNajdeno, title: 'Ni najdeno' },
];
