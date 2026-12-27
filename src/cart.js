function total(prices, tva = 0.2) {
  const ht = prices.reduce((a, b) => a + b, 0);
  return Math.round(ht * (1 + tva) * 100) / 100;
}

module.exports = { total };
