export type StatusNarocila =
  | 'CAKA_NA_SPREJEM'
  | 'SPREJETO'
  | 'PLACANO'
  | 'V_DOSTAVI'
  | 'DOSTAVLJENO'
  | 'ZAVRNJENO'
  | 'PREKLICANO';

export const STATUSI: StatusNarocila[] = [
  'CAKA_NA_SPREJEM',
  'SPREJETO',
  'PLACANO',
  'V_DOSTAVI',
  'DOSTAVLJENO',
  'ZAVRNJENO',
  'PREKLICANO',
];

export const OPIS_STATUSA: Record<StatusNarocila, string> = {
  CAKA_NA_SPREJEM: 'Čaka na sprejem',
  SPREJETO: 'Sprejeto',
  PLACANO: 'Plačano',
  V_DOSTAVI: 'V dostavi',
  DOSTAVLJENO: 'Dostavljeno',
  ZAVRNJENO: 'Zavrnjeno',
  PREKLICANO: 'Preklicano',
};

/** CSS razred značke za status, npr. "status-v-dostavi". */
export function razredStatusa(status: StatusNarocila): string {
  return 'status status-' + status.toLowerCase().replaceAll('_', '-');
}

export interface Cena {
  znesek: string;
  valuta: 'EUR';
}

export interface Seznam<T> {
  items: T[];
}

export interface Restavracija {
  id: string;
  ime: string;
  kuhinja: string;
  naslov: string;
  povprecnaOcena?: number;
}

export interface Jed {
  id: string;
  ime: string;
  opis?: string;
  cena: Cena;
  razpolozljiva: boolean;
}

export interface NovaJed {
  ime: string;
  opis?: string;
  cena: Cena;
  razpolozljiva?: boolean;
}

export interface SpremembaJedi {
  ime?: string;
  opis?: string;
  cena?: Cena;
  razpolozljiva?: boolean;
}

export interface Postavka {
  jedId: string;
  ime: string;
  cena: Cena;
  kolicina: number;
}

export interface Narocilo {
  id: string;
  restavracijaId: string;
  status: StatusNarocila;
  postavke: Postavka[];
  skupaj: Cena;
  naslovDostave: string;
  ustvarjeno: string;
  transakcijaId?: string;
}

export interface NovaPostavka {
  jedId: string;
  kolicina: number;
}

export interface NovoNarocilo {
  restavracijaId: string;
  postavke: NovaPostavka[];
  naslovDostave: string;
}

export interface Ocena {
  narociloId: string;
  ocena: number;
  komentar?: string;
  ustvarjeno: string;
}

export interface NovaOcena {
  ocena: number;
  komentar?: string;
}

export interface NapakaVnosa {
  pointer?: string;
  detail?: string;
}

export interface Problem {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  errors?: NapakaVnosa[];
}
