import { HttpErrorResponse } from '@angular/common/http';

import { Problem } from './modeli';

/**
 * Iz napake HTTP naredi sporočilo za uporabnika. Storitve vračajo Problem Details,
 * zato najprej vzamemo opis prve napake vnosa, nato detail in title.
 */
export function sporociloNapake(napaka: unknown): string {
  if (!(napaka instanceof HttpErrorResponse)) {
    return 'Prišlo je do nepričakovane napake.';
  }
  if (napaka.status === 0) {
    return 'Strežnik ni dosegljiv. Preveri, ali storitve tečejo.';
  }
  const problem = napaka.error as Problem | null;
  if (problem && typeof problem === 'object') {
    const sporocilo = problem.errors?.[0]?.detail ?? problem.detail ?? problem.title;
    if (sporocilo) {
      return sporocilo;
    }
  }
  return `Zahteva ni uspela (${napaka.status}).`;
}
