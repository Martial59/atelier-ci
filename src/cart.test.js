const { total } = require('./cart');

test('calcule le total TTC', () => {
  expect(total([50, 50])).toBe(120);
});

test('panier vide', () => {
  expect(total([])).toBe(0);
});
