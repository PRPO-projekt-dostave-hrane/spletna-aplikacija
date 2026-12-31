import { novUuid } from './uuid';

describe('novUuid', () => {
  it('vrne UUID različice 4', () => {
    expect(novUuid()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it('vsakič vrne drugačen UUID', () => {
    expect(novUuid()).not.toBe(novUuid());
  });
});
