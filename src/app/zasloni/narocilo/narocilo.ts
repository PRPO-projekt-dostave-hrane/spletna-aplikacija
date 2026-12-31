import { DatePipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  Narocilo,
  OPIS_STATUSA,
  Ocena,
  Restavracija,
  StatusNarocila,
  razredStatusa,
} from '../../api/modeli';
import { NarocilaApi } from '../../api/narocila-api';
import { sporociloNapake } from '../../api/napake';
import { potNarocila, potRestavracije } from '../../api/poti';
import { evri, vCente } from '../../pomoc/denar';
import { novUuid } from '../../pomoc/uuid';
import { vrednost } from '../../pomoc/vnos';

const RAZLAGA: Record<StatusNarocila, string> = {
  CAKA_NA_SPREJEM: 'Restavracija še ni potrdila naročila.',
  SPREJETO: 'Restavracija je sprejela naročilo. Plačaj ga, da ga pripravijo in pošljejo.',
  PLACANO: 'Naročilo je plačano. Restavracija ga pripravlja.',
  V_DOSTAVI: 'Dostavljalec je na poti.',
  DOSTAVLJENO: 'Naročilo je dostavljeno. Dober tek!',
  ZAVRNJENO: 'Restavracija je naročilo zavrnila.',
  PREKLICANO: 'Naročilo je preklicano.',
};

@Component({
  selector: 'app-narocilo',
  imports: [RouterLink, DatePipe],
  templateUrl: './narocilo.html',
})
export class NarociloPodrobnosti {
  readonly id = input.required<string>();

  private readonly narocilaApi = inject(NarocilaApi);

  protected readonly narocilo = httpResource<Narocilo>(() => potNarocila(this.id()));
  protected readonly podatki = computed(() =>
    this.narocilo.hasValue() ? this.narocilo.value() : undefined,
  );

  private readonly restavracija = httpResource<Restavracija>(() => {
    const narocilo = this.podatki();
    return narocilo ? potRestavracije(narocilo.restavracijaId) : undefined;
  });
  protected readonly imeRestavracije = computed(() =>
    this.restavracija.hasValue() ? this.restavracija.value().ime : undefined,
  );

  protected readonly vTeku = signal(false);
  protected readonly napaka = signal<string | undefined>(undefined);

  /** Ostane enak ob ponovnem poskusu, zato ponovljeno plačilo ne zaračuna dvakrat. */
  private readonly placilniKljuc = novUuid();

  protected readonly ocena = signal(5);
  protected readonly komentar = signal('');
  protected readonly oddanaOcena = signal<Ocena | undefined>(undefined);

  protected readonly opisStatusa = OPIS_STATUSA;
  protected readonly razlaga = RAZLAGA;
  protected readonly razredStatusa = razredStatusa;
  protected readonly evri = evri;
  protected readonly vCente = vCente;
  protected readonly vrednost = vrednost;
  protected readonly zvezdice = [5, 4, 3, 2, 1];

  protected lahkoPreklice(status: StatusNarocila): boolean {
    return status === 'CAKA_NA_SPREJEM' || status === 'SPREJETO';
  }

  protected nastaviOceno(dogodek: Event): void {
    this.ocena.set(Number(vrednost(dogodek)));
  }

  protected async placaj(): Promise<void> {
    await this.izvedi(() => this.narocilaApi.placaj(this.id(), this.placilniKljuc));
  }

  protected async preklici(): Promise<void> {
    if (confirm('Res želiš preklicati naročilo?')) {
      await this.izvedi(() => this.narocilaApi.dejanje(this.id(), 'preklic'));
    }
  }

  protected async oceni(): Promise<void> {
    this.vTeku.set(true);
    this.napaka.set(undefined);
    try {
      const komentar = this.komentar().trim();
      this.oddanaOcena.set(
        await this.narocilaApi.oceni(this.id(), {
          ocena: this.ocena(),
          komentar: komentar === '' ? undefined : komentar,
        }),
      );
    } catch (napaka) {
      this.napaka.set(sporociloNapake(napaka));
    } finally {
      this.vTeku.set(false);
    }
  }

  private async izvedi(dejanje: () => Promise<Narocilo>): Promise<void> {
    this.vTeku.set(true);
    this.napaka.set(undefined);
    try {
      this.narocilo.set(await dejanje());
    } catch (napaka) {
      this.napaka.set(sporociloNapake(napaka));
    } finally {
      this.vTeku.set(false);
    }
  }
}
