import { httpResource } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';

import { KatalogApi } from '../../api/katalog-api';
import { Jed, Seznam } from '../../api/modeli';
import { sporociloNapake } from '../../api/napake';
import { potJedi } from '../../api/poti';
import { vZnesek } from '../../pomoc/denar';
import { oznaceno, vrednost } from '../../pomoc/vnos';
import { GlavaRestavracije } from './glava-restavracije';
import { UrejanjeJedi } from './urejanje-jedi';

@Component({
  selector: 'app-urejanje-menija',
  imports: [GlavaRestavracije, UrejanjeJedi],
  templateUrl: './urejanje-menija.html',
})
export class UrejanjeMenija {
  readonly id = input.required<string>();

  private readonly katalogApi = inject(KatalogApi);

  protected readonly jedi = httpResource<Seznam<Jed>>(() => potJedi(this.id()));
  protected readonly seznam = computed(() =>
    this.jedi.hasValue() ? this.jedi.value().items : undefined,
  );

  protected readonly ime = signal('');
  protected readonly opis = signal('');
  protected readonly cena = signal('');
  protected readonly razpolozljiva = signal(true);
  protected readonly dodajam = signal(false);
  protected readonly napaka = signal<string | undefined>(undefined);

  protected readonly veljavnaCena = computed(() => vZnesek(this.cena()));
  protected readonly lahkoDodam = computed(
    () =>
      this.ime().trim().length > 0 &&
      this.ime().length <= 120 &&
      this.opis().length <= 500 &&
      this.veljavnaCena() !== undefined &&
      !this.dodajam(),
  );

  protected readonly vrednost = vrednost;
  protected readonly oznaceno = oznaceno;

  protected async dodaj(): Promise<void> {
    const znesek = this.veljavnaCena();
    if (znesek === undefined) {
      return;
    }
    this.dodajam.set(true);
    this.napaka.set(undefined);
    try {
      const opis = this.opis().trim();
      await this.katalogApi.dodajJed(this.id(), {
        ime: this.ime().trim(),
        opis: opis === '' ? undefined : opis,
        cena: { znesek, valuta: 'EUR' },
        razpolozljiva: this.razpolozljiva(),
      });
      this.ime.set('');
      this.opis.set('');
      this.cena.set('');
      this.razpolozljiva.set(true);
      this.jedi.reload();
    } catch (napaka) {
      this.napaka.set(sporociloNapake(napaka));
    } finally {
      this.dodajam.set(false);
    }
  }
}
