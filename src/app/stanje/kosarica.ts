import { Service, computed, signal } from '@angular/core';

import { Jed } from '../api/modeli';
import { vCente } from '../pomoc/denar';

export interface PostavkaKosarice {
  jed: Jed;
  kolicina: number;
}

/** Košarica stranke. Hkrati vsebuje jedi le ene restavracije, ker naročilo gre eni restavraciji. */
@Service()
export class Kosarica {
  private readonly _restavracijaId = signal<string | undefined>(undefined);
  private readonly _postavke = signal<PostavkaKosarice[]>([]);

  readonly restavracijaId = this._restavracijaId.asReadonly();
  readonly postavke = this._postavke.asReadonly();
  readonly steviloKosov = computed(() => this._postavke().reduce((s, p) => s + p.kolicina, 0));
  readonly skupajCenti = computed(() =>
    this._postavke().reduce((s, p) => s + vCente(p.jed.cena.znesek) * p.kolicina, 0),
  );

  dodaj(restavracijaId: string, jed: Jed): void {
    if (this._restavracijaId() !== restavracijaId) {
      this._restavracijaId.set(restavracijaId);
      this._postavke.set([]);
    }
    const obstojeca = this._postavke().find((p) => p.jed.id === jed.id);
    if (obstojeca) {
      this._postavke.update((postavke) =>
        postavke.map((p) => (p.jed.id === jed.id ? { ...p, kolicina: p.kolicina + 1 } : p)),
      );
    } else {
      this._postavke.update((postavke) => [...postavke, { jed, kolicina: 1 }]);
    }
  }

  zmanjsaj(jedId: string): void {
    this._postavke.update((postavke) =>
      postavke
        .map((p) => (p.jed.id === jedId ? { ...p, kolicina: p.kolicina - 1 } : p))
        .filter((p) => p.kolicina > 0),
    );
  }

  izprazni(): void {
    this._postavke.set([]);
    this._restavracijaId.set(undefined);
  }
}
