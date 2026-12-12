import type { SourcedProduct } from './2-local-first-sourcer.agent';

export interface ScoredProduct extends SourcedProduct {
  price_zar: number;
  margin: number;
  landedCost: number;
  qualityScore: number;
  valueScore: number;
}

export async function qualityValueAuditorAgent(
  products: SourcedProduct[]
): Promise<ScoredProduct[]> {
  return products
    .map((p) => {
      const landedCost = p.cost_zar * 1.15; // VAT + freight buffer
      const targetMargin = p.supplierType === 'local' ? 1.65 : 1.9;
      const price_zar = Math.round(landedCost * targetMargin);

      const qualityScore =
        70 + p.demandScore * 0.2 - p.competitionScore * 0.1;
      const valueScore =
        p.demandScore * 0.6 +
        (100 - p.competitionScore) * 0.3 +
        qualityScore * 0.1;

      return {
        ...p,
        landedCost,
        price_zar,
        margin: (price_zar - landedCost) / price_zar,
        qualityScore: Math.min(100, qualityScore),
        valueScore: Math.min(100, valueScore),
      };
    })
    .filter((p) => p.margin >= 0.35 && p.qualityScore >= 65)
    .sort((a, b) => b.valueScore - a.valueScore);
}
