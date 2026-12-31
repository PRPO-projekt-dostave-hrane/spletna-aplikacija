import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { Narocilo, NovaOcena, NovoNarocilo, Ocena } from './modeli';
import { potNarocila } from './poti';

export type DejanjeNarocila = 'sprejem' | 'zavrnitev' | 'preklic' | 'prevzem' | 'dostava';

/** Pisanje v naročila. Branje gre prek httpResource v komponentah. */
@Service()
export class NarocilaApi {
  private readonly http = inject(HttpClient);

  oddaj(narocilo: NovoNarocilo): Promise<Narocilo> {
    return firstValueFrom(this.http.post<Narocilo>('/v1/narocila', narocilo));
  }

  dejanje(narociloId: string, dejanje: DejanjeNarocila): Promise<Narocilo> {
    return firstValueFrom(this.http.post<Narocilo>(`${potNarocila(narociloId)}/${dejanje}`, null));
  }

  /** Isti ključ ob ponovnem poskusu prepreči dvojno plačilo. */
  placaj(narociloId: string, placilniKljuc: string): Promise<Narocilo> {
    return firstValueFrom(
      this.http.post<Narocilo>(`${potNarocila(narociloId)}/placilo`, null, {
        headers: { 'Idempotency-Key': placilniKljuc },
      }),
    );
  }

  oceni(narociloId: string, ocena: NovaOcena): Promise<Ocena> {
    return firstValueFrom(this.http.post<Ocena>(`${potNarocila(narociloId)}/ocena`, ocena));
  }
}
