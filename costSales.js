function findMaxProfitByStep(sales, costs, stepSize) {
  if (sales.length === 0 || stepSize <= 0) return null;

  let maxProfit = -Infinity;
  let bestPeriod = "";

  // Outer loop jumps by stepSize (e.g., 2, 3, 4...)
  for (let i = 0; i < sales.length; i += stepSize) {
    let periodSales = 0;
    let periodCosts = 0;

    // Inner loop sums the days inside the current step
    for (let j = i; j < i + stepSize && j < sales.length; j++) {
      periodSales += sales[j];
      periodCosts += costs[j];
    }

    const currentProfit = periodSales - periodCosts;

    if (currentProfit > maxProfit) {
      maxProfit = currentProfit;
      bestPeriod = `Days ${i + 1}-${Math.min(i + stepSize, sales.length)}`;
    }
  }

  return { bestPeriod, maxProfit };
}

const sales = [100, 140, 180, 120, 200, 190];
const costs = [40, 50, 70, 45, 80, 75];
const result = findMaxProfitByStep(sales, costs, 2);
console.log(`Best period: ${result.bestPeriod}, Max profit: ${result.maxProfit}`)