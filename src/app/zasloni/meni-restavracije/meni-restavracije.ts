import { httpResource } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { Jed, Restavracija, Seznam } from '../../api/modeli';
import { NarocilaApi } from '../../api/narocila-api';
import { sporociloNapake } from '../../api/napake';
import { potJedi, potRestavracije } from '../../api/poti';
import { evri, vCente } from '../../pomoc/denar';
import { vrednost } from '../../pomoc/vnos';
import { Kosarica } from '../../stanje/kosarica';
import { MojaNarocila } from '../../stanje/moja-narocila';

@Component({
  selector: 'app-meni-restavracije',
  imports: [RouterLink],
  templateUrl: './meni-restavracije.html',
})
export class MeniRestavracije {
  readonly id = input.required<string>();

  private readonly router = inject(Router);
  private readonly narocilaApi = inject(NarocilaApi);
  private readonly mojaNarocila = inject(MojaNarocila);
  protected readonly kosarica = inject(Kosarica);

  protected readonly restavracija = httpResource<Restavracija>(() => potRestavracije(this.id()));
  protected readonly jedi = httpResource<Seznam<Jed>>(() => potJedi(this.id()));
  protected readonly podatki = computed(() =>
    this.restavracija.hasValue() ? this.restavracija.value() : undefined,
  );
  protected readonly seznamJedi = computed(() =>
    this.jedi.hasValue() ? this.jedi.value().items : undefined,
  );

  /** Košarica velja le, če vsebuje jedi te restavracije. */
  protected readonly postavke = computed(() =>
    this.kosarica.restavracijaId() === this.id() ? this.kosarica.postavke() : [],
  );
  protected readonly drugaRestavracija = computed(
    () => this.kosarica.postavke().length > 0 && this.kosarica.restavracijaId() !== this.id(),
  );
  protected readonly skupaj = computed(() =>
    this.postavke().reduce((s, p) => s + vCente(p.jed.cena.znesek) * p.kolicina, 0),
  );

  protected readonly naslov = signal('');
  protected readonly oddajam = signal(false);
  protected readonly napaka = signal<string | undefined>(undefined);
  protected readonly lahkoOddam = computed(
    () =>
      this.postavke().length > 0 &&
      this.naslov().trim().length > 0 &&
      this.naslov().length <= 200 &&
      !this.oddajam(),
  );

  protected readonly evri = evri;
  protected readonly vCente = vCente;
  protected readonly vrednost = vrednost;

  protected kolicina(jedId: string): number {
    return this.postavke().find((p) => p.jed.id === jedId)?.kolicina ?? 0;
  }

  protected async oddaj(): Promise<void> {
    this.oddajam.set(true);
    this.napaka.set(undefined);
    try {
      const narocilo = await this.narocilaApi.oddaj({
        restavracijaId: this.id(),
        naslovDostave: this.naslov().trim(),
        postavke: this.postavke().map((p) => ({ jedId: p.jed.id, kolicina: p.kolicina })),
      });
      this.mojaNarocila.dodaj(narocilo.id);
      this.kosarica.izprazni();
      await this.router.navigate(['/narocila', narocilo.id]);
    } catch (napaka) {
      this.napaka.set(sporociloNapake(napaka));
    } finally {
      this.oddajam.set(false);
    }
  }
}
