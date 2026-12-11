export interface EmiResult {
  principal: number;
  monthlyEmi: number;
  totalInterest: number;
  totalPayable: number;
  principalPercent: number;
}

export function calculateEmi(
  price: number,
  downPayment: number,
  annualRatePercent: number,
  months: number
): EmiResult {
  const principal = Math.max(0, price - downPayment);
  if (principal === 0 || months <= 0) {
    return {
      principal: 0,
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayable: 0,
      principalPercent: 100,
    };
  }

  const r = annualRatePercent / 12 / 100;
  let monthlyEmi: number;

  if (r <= 0) {
    monthlyEmi = principal / months;
  } else {
    const factor = Math.pow(1 + r, months);
    monthlyEmi = (principal * r * factor) / (factor - 1);
  }

  const totalPayable = monthlyEmi * months;
  const totalInterest = Math.max(0, totalPayable - principal);
  const principalPercent =
    totalPayable > 0 ? Math.round((principal / totalPayable) * 100) : 100;

  return {
    principal: Math.round(principal),
    monthlyEmi: Math.round(monthlyEmi),
    totalInterest: Math.round(totalInterest),
    totalPayable: Math.round(totalPayable),
    principalPercent,
  };
}
