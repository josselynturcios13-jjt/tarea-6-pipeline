const { suma, resta, esPar } = require('./utils');

test('suma funciona', () => {
  expect(suma(2, 3)).toBe(5);
});

test('resta funciona', () => {
  expect(resta(5, 3)).toBe(2);
});

test('esPar funciona', () => {
  expect(esPar(4)).toBe(true);
});