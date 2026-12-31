import { TestBed } from '@angular/core/testing';

import { Jed } from '../api/modeli';
import { Kosarica } from './kosarica';

const margherita: Jed = {
  id: 'j-1',
  ime: 'Margherita',
  cena: { znesek: '9.50', valuta: 'EUR' },
  razpolozljiva: true,
};
const tiramisu: Jed = {
  id: 'j-2',
  ime: 'Tiramisu',
  cena: { znesek: '5.00', valuta: 'EUR' },
  razpolozljiva: true,
};

describe('Kosarica', () => {
  let kosarica: Kosarica;

  beforeEach(() => {
    kosarica = TestBed.inject(Kosarica);
  });

  it('ista jed dvakrat poveča količino in sešteje ceno v centih', () => {
    kosarica.dodaj('r-1', margherita);
    kosarica.dodaj('r-1', margherita);
    kosarica.dodaj('r-1', tiramisu);

    expect(kosarica.postavke().length).toBe(2);
    expect(kosarica.steviloKosov()).toBe(3);
    expect(kosarica.skupajCenti()).toBe(2400);
  });

  it('zmanjšanje na nič odstrani postavko', () => {
    kosarica.dodaj('r-1', margherita);
    kosarica.zmanjsaj('j-1');

    expect(kosarica.postavke()).toEqual([]);
  });

  it('jed iz druge restavracije izprazni košarico', () => {
    kosarica.dodaj('r-1', margherita);
    kosarica.dodaj('r-2', tiramisu);

    expect(kosarica.restavracijaId()).toBe('r-2');
    expect(kosarica.postavke().map((p) => p.jed.id)).toEqual(['j-2']);
  });
});
