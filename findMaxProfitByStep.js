function findMaxProfitByStep(sales, costs, stepSize) {
  console.log("Finding max profit with findMaxProfitByStep function...");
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


function calculateTwoDaysProfits(sales, costs) {
  console.log("Calculating two-day profit with calculateTwoDaysProfits function...");
  const twoDaysProfits = [];
  for(let i=0; i< sales.length; i +=2) {
    const dayProfit = (sales [i] || 0 ) - (costs[i] || 0)
    const day2Profit = (sales [i + 1] || 0 ) - (costs[i + 1] || 0)
    twoDaysProfits.push({
      period: `Days ${i+1} + ${i+2}`,
      profit: Number((dayProfit + day2Profit).toFixed(2))
    })
    console.log(`Two-day period: Days ${i+1} + ${i+2}, Profit: ${dayProfit + day2Profit}`);
    //find the best 2-day period
    const bestperiod = twoDaysProfits.reduce((best, current ) => current.profit > best.profit ? current : best );
    console.log(bestperiod)
  }
}


const sales2 = [10.50, 6.50, 12.00, 8.00]
const cost2 = [3.20, 2.00, 3.70, 2.250]
calculateTwoDaysProfits(sales2, cost2)
  