import { DatePipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Narocilo, OPIS_STATUSA, razredStatusa } from '../../api/modeli';
import { potNarocila } from '../../api/poti';
import { evri, vCente } from '../../pomoc/denar';
import { MojaNarocila } from '../../stanje/moja-narocila';

@Component({
  selector: 'app-vrstica-narocila',
  imports: [RouterLink, DatePipe],
  template: `
    @if (podatki(); as n) {
      <a class="vrstica-seznama povezava" [routerLink]="['/narocila', n.id]">
        <span class="raztegni">
          <strong>{{ n.ustvarjeno | date: 'd. M. y, HH:mm' }}</strong>
          <span class="tiho"> · {{ n.postavke.length }} {{ n.postavke.length === 1 ? 'jed' : 'jedi' }}</span>
        </span>
        <span class="cena">{{ evri(vCente(n.skupaj.znesek)) }}</span>
        <span [class]="razredStatusa(n.status)">{{ opisStatusa[n.status] }}</span>
      </a>
    } @else if (narocilo.error()) {
      <div class="vrstica-seznama">
        <span class="raztegni tiho">Naročila {{ id() }} ni mogoče naložiti.</span>
        <button class="gumb majhen drugoten" (click)="mojaNarocila.odstrani(id())">Odstrani s seznama</button>
      </div>
    } @else {
      <div class="vrstica-seznama tiho">Nalagam …</div>
    }
  `,
})
export class VrsticaNarocila {
  readonly id = input.required<string>();

  protected readonly mojaNarocila = inject(MojaNarocila);
  protected readonly narocilo = httpResource<Narocilo>(() => potNarocila(this.id()));
  protected readonly podatki = computed(() =>
    this.narocilo.hasValue() ? this.narocilo.value() : undefined,
  );

  protected readonly opisStatusa = OPIS_STATUSA;
  protected readonly razredStatusa = razredStatusa;
  protected readonly evri = evri;
  protected readonly vCente = vCente;
}
