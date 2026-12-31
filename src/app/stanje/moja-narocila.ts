import { Service, signal } from '@angular/core';

const KLJUC = 'dostava-hrane.moja-narocila';

/**
 * ID-ji naročil, ki jih je oddala ta stranka. API strank ne loči,
 * zato si jih zapomnimo v brskalniku.
 */
@Service()
export class MojaNarocila {
  private readonly _ids = signal<string[]>(preberi());

  readonly ids = this._ids.asReadonly();

  dodaj(narociloId: string): void {
    const ids = [narociloId, ...this._ids().filter((id) => id !== narociloId)];
    this._ids.set(ids);
    shrani(ids);
  }

  odstrani(narociloId: string): void {
    const ids = this._ids().filter((id) => id !== narociloId);
    this._ids.set(ids);
    shrani(ids);
  }
}

function preberi(): string[] {
  try {
    const vrednost: unknown = JSON.parse(localStorage.getItem(KLJUC) ?? '[]');
    return Array.isArray(vrednost) ? vrednost.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function shrani(ids: string[]): void {
  try {
    localStorage.setItem(KLJUC, JSON.stringify(ids));
  } catch {
    // Brez shrambe (npr. zasebno okno) seznam velja le do osvežitve strani.
  }
}
