import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { Jed, NovaJed, SpremembaJedi } from './modeli';
import { potJedi } from './poti';

/** Pisanje v katalog. Branje gre prek httpResource v komponentah. */
@Service()
export class KatalogApi {
  private readonly http = inject(HttpClient);

  dodajJed(restavracijaId: string, jed: NovaJed): Promise<Jed> {
    return firstValueFrom(this.http.post<Jed>(potJedi(restavracijaId), jed));
  }

  async spremeniJed(restavracijaId: string, jedId: string, sprememba: SpremembaJedi): Promise<Jed> {
    // Katalog sprejme spremembo le z If-Match, zato najprej preberemo trenutno verzijo (ETag).
    const trenutna = await firstValueFrom(
      this.http.get<Jed>(potJedi(restavracijaId, jedId), { observe: 'response' }),
    );
    const etag = trenutna.headers.get('ETag') ?? '';
    return firstValueFrom(
      this.http.patch<Jed>(potJedi(restavracijaId, jedId), sprememba, {
        headers: { 'If-Match': etag },
      }),
    );
  }

  async izbrisiJed(restavracijaId: string, jedId: string): Promise<void> {
    await firstValueFrom(this.http.delete(potJedi(restavracijaId, jedId)));
  }
}
