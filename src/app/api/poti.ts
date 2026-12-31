export function potRestavracije(restavracijaId: string): string {
  return `/v1/restavracije/${encodeURIComponent(restavracijaId)}`;
}

export function potJedi(restavracijaId: string, jedId?: string): string {
  const jedi = `${potRestavracije(restavracijaId)}/jedi`;
  return jedId === undefined ? jedi : `${jedi}/${encodeURIComponent(jedId)}`;
}

export function potNarocila(narociloId: string): string {
  return `/v1/narocila/${encodeURIComponent(narociloId)}`;
}
