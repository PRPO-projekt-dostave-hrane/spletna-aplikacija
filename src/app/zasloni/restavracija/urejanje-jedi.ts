import { Component, computed, inject, input, linkedSignal, output, signal } from '@angular/core';

import { KatalogApi } from '../../api/katalog-api';
import { Jed } from '../../api/modeli';
import { sporociloNapake } from '../../api/napake';
import { vZnesek } from '../../pomoc/denar';
import { vrednost } from '../../pomoc/vnos';

@Component({
  selector: 'app-urejanje-jedi',
  template: `
    <div class="vrstica-seznama" [class.neaktivna]="!jed().razpolozljiva">
      <div class="raztegni">
        <strong>{{ jed().ime }}</strong>
        @if (jed().opis) {
          <p class="tiho">{{ jed().opis }}</p>
        }
      </div>
      <label class="vrstica">
        <input
          class="kratko"
          type="text"
          inputmode="decimal"
          aria-label="Cena v €"
          [value]="cena()"
          (input)="cena.set(vrednost($event))"
        />
        €
      </label>
      @if (cenaSpremenjena()) {
        <button class="gumb majhen poln" [disabled]="vTeku()" (click)="shraniCeno()">Shrani</button>
      }
      <button class="gumb majhen drugoten" [disabled]="vTeku()" (click)="preklopiRazpolozljivost()">
        {{ jed().razpolozljiva ? 'Ni na voljo' : 'Na voljo' }}
      </button>
      <button class="gumb majhen nevaren" [disabled]="vTeku()" (click)="izbrisi()">Izbriši</button>
    </div>
    @if (napaka(); as napaka) {
      <p class="napaka">{{ napaka }}</p>
    }
  `,
})
export class UrejanjeJedi {
  readonly restavracijaId = input.required<string>();
  readonly jed = input.required<Jed>();
  readonly spremenjena = output<void>();

  private readonly katalogApi = inject(KatalogApi);

  /** Ko pride nova verzija jedi, se polje ponastavi na njeno ceno. */
  protected readonly cena = linkedSignal(() => this.jed().cena.znesek.replace('.', ','));
  protected readonly veljavnaCena = computed(() => vZnesek(this.cena()));
  protected readonly cenaSpremenjena = computed(() => {
    const znesek = this.veljavnaCena();
    return znesek !== undefined && znesek !== this.jed().cena.znesek;
  });
  protected readonly vTeku = signal(false);
  protected readonly napaka = signal<string | undefined>(undefined);
  protected readonly vrednost = vrednost;

  protected async shraniCeno(): Promise<void> {
    const znesek = this.veljavnaCena();
    if (znesek !== undefined) {
      await this.izvedi(() =>
        this.katalogApi.spremeniJed(this.restavracijaId(), this.jed().id, {
          cena: { znesek, valuta: 'EUR' },
        }),
      );
    }
  }

  protected async preklopiRazpolozljivost(): Promise<void> {
    await this.izvedi(() =>
      this.katalogApi.spremeniJed(this.restavracijaId(), this.jed().id, {
        razpolozljiva: !this.jed().razpolozljiva,
      }),
    );
  }

  protected async izbrisi(): Promise<void> {
    if (confirm(`Res želiš izbrisati jed ${this.jed().ime}?`)) {
      await this.izvedi(() => this.katalogApi.izbrisiJed(this.restavracijaId(), this.jed().id));
    }
  }

  private async izvedi(dejanje: () => Promise<unknown>): Promise<void> {
    this.vTeku.set(true);
    this.napaka.set(undefined);
    try {
      await dejanje();
      this.spremenjena.emit();
    } catch (napaka) {
      this.napaka.set(sporociloNapake(napaka));
    } finally {
      this.vTeku.set(false);
    }
  }
}
