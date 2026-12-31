const ZAPIS_ZNESKA = /^\d{1,8}\.\d{2}$/;

/** "9.50" → 950. Računamo v centih, da se izognemo napakam zaokroževanja. */
export function vCente(znesek: string): number {
  return Math.round(Number(znesek) * 100);
}

/** 1900 → "19,00 €". */
export function evri(centi: number): string {
  return `${(centi / 100).toFixed(2).replace('.', ',')} €`;
}

/** Vnos uporabnika ("9,5" ali "9.50") pretvori v zapis iz pogodbe ("9.50"); neveljaven vnos vrne undefined. */
export function vZnesek(vnos: string): string | undefined {
  const besedilo = vnos.trim().replace(',', '.');
  if (besedilo === '') {
    return undefined;
  }
  const stevilo = Number(besedilo);
  if (!Number.isFinite(stevilo) || stevilo < 0) {
    return undefined;
  }
  const znesek = stevilo.toFixed(2);
  return ZAPIS_ZNESKA.test(znesek) ? znesek : undefined;
}
