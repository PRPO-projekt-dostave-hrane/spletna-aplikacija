import { evri, vCente, vZnesek } from './denar';

describe('denar', () => {
  it('pretvori znesek v cente in nazaj v prikaz', () => {
    expect(vCente('9.50')).toBe(950);
    expect(evri(1900)).toBe('19,00 €');
  });

  it('vnos z vejico ali piko pretvori v zapis iz pogodbe', () => {
    expect(vZnesek('9,5')).toBe('9.50');
    expect(vZnesek(' 12.30 ')).toBe('12.30');
  });

  it('neveljaven vnos zavrne', () => {
    expect(vZnesek('')).toBeUndefined();
    expect(vZnesek('abc')).toBeUndefined();
    expect(vZnesek('-1')).toBeUndefined();
    expect(vZnesek('123456789')).toBeUndefined();
  });
});
