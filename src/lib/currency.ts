export function formatZAR(amount: number): string {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function addVAT(amount: number): number {
  return amount * 1.15;
}

export function extractVAT(amountIncl: number): number {
  return amountIncl - amountIncl / 1.15;
}
