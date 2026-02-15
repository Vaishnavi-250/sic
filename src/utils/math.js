/**
 * Financial Calculation Utilities
 */

export const calculateSimpleInterest = (principal, rate, time) => {
  return (principal * rate * time) / 100;
};

export const calculateCompoundInterest = (principal, rate, time) => {
  // A = P(1 + r/100)^t
  // CI = A - P
  const amount = principal * Math.pow((1 + rate / 100), time);
  return amount - principal;
};

export const getYearlyBreakdown = (principal, rate, time, type = 'simple') => {
  const breakdown = [];
  const years = Math.ceil(time);

  for (let i = 1; i <= years; i++) {
    const currentYearTime = i > time ? time : i;
    let totalInterest, totalAmount;

    if (type === 'simple') {
      totalInterest = (principal * rate * currentYearTime) / 100;
      totalAmount = principal + totalInterest;
    } else {
      totalAmount = principal * Math.pow((1 + rate / 100), currentYearTime);
      totalInterest = totalAmount - principal;
    }

    breakdown.push({
      year: i,
      interest: Number(totalInterest.toFixed(2)),
      total: Number(totalAmount.toFixed(2)),
    });
  }

  return breakdown;
};

export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};
