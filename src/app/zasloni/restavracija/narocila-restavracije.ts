import { DatePipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';

import {
  Narocilo,
  OPIS_STATUSA,
  STATUSI,
  Seznam,
  StatusNarocila,
  razredStatusa,
} from '../../api/modeli';
import { DejanjeNarocila, NarocilaApi } from '../../api/narocila-api';
import { sporociloNapake } from '../../api/napake';
import { evri, vCente } from '../../pomoc/denar';
import { vrednost } from '../../pomoc/vnos';
import { GlavaRestavracije } from './glava-restavracije';

interface Gumb {
  dejanje: DejanjeNarocila;
  oznaka: string;
  glavni: boolean;
}

/** Dejanja, ki jih restavracija lahko izvede v posameznem statusu. Dostavljalec je del restavracije. */
const GUMBI: Partial<Record<StatusNarocila, Gumb[]>> = {
  CAKA_NA_SPREJEM: [
    { dejanje: 'sprejem', oznaka: 'Sprejmi', glavni: true },
    { dejanje: 'zavrnitev', oznaka: 'Zavrni', glavni: false },
  ],
  PLACANO: [{ dejanje: 'prevzem', oznaka: 'Predano dostavljalcu', glavni: true }],
  V_DOSTAVI: [{ dejanje: 'dostava', oznaka: 'Dostavljeno', glavni: true }],
};

@Component({
  selector: 'app-narocila-restavracije',
  imports: [DatePipe, GlavaRestavracije],
  templateUrl: './narocila-restavracije.html',
})
export class NarocilaRestavracije {
  readonly id = input.required<string>();

  private readonly narocilaApi = inject(NarocilaApi);

  protected readonly status = signal<StatusNarocila | ''>('');
  protected readonly narocila = httpResource<Seznam<Narocilo>>(() => {
    const params: Record<string, string | number> = { restavracijaId: this.id(), limit: 100 };
    if (this.status()) {
      params['status'] = this.status();
    }
    return { url: '/v1/narocila', params };
  });
  /** Najnovejša naročila na vrhu. */
  protected readonly seznam = computed(() =>
    this.narocila.hasValue()
      ? [...this.narocila.value().items].sort((a, b) => b.ustvarjeno.localeCompare(a.ustvarjeno))
      : undefined,
  );

  protected readonly vTeku = signal<string | undefined>(undefined);
  protected readonly napaka = signal<string | undefined>(undefined);

  protected readonly statusi = STATUSI;
  protected readonly opisStatusa = OPIS_STATUSA;
  protected readonly razredStatusa = razredStatusa;
  protected readonly evri = evri;
  protected readonly vCente = vCente;

  protected gumbi(status: StatusNarocila): Gumb[] {
    return GUMBI[status] ?? [];
  }

  protected nastaviStatus(dogodek: Event): void {
    this.status.set(vrednost(dogodek) as StatusNarocila | '');
  }

  protected async izvedi(narocilo: Narocilo, dejanje: DejanjeNarocila): Promise<void> {
    this.vTeku.set(narocilo.id);
    this.napaka.set(undefined);
    try {
      await this.narocilaApi.dejanje(narocilo.id, dejanje);
      this.narocila.reload();
    } catch (napaka) {
      this.napaka.set(sporociloNapake(napaka));
    } finally {
      this.vTeku.set(undefined);
    }
  }
}
