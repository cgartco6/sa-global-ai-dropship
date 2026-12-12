import type { ScoredProduct } from './3-quality-value-auditor.agent';

export interface LocalisedCopy {
  title: string;
  subtitle: string;
  description_factual: string;
}

export async function factualCopyTranslatorAgent(
  product: ScoredProduct
): Promise<LocalisedCopy> {
  // In production this would call an LLM with strict factual constraints.
  // Here we generate deterministic, factual copy.
  const title = toTitle(product.keyword);
  const subtitle = `${product.supplierType === 'local' ? 'Ships from South Africa' : 'Global shipping'} · ${product.leadTimeDays} day${product.leadTimeDays > 1 ? 's' : ''} lead time`;

  const description_factual = [
    `Product: ${title}.`,
    `Category: ${product.category}.`,
    `Supplier: ${product.supplier}.`,
    `Landed cost: R${product.landedCost.toFixed(2)} (includes 15% VAT where applicable).`,
    `Ships in ${product.leadTimeDays} business days.`,
    product.supplierType === 'local'
      ? 'This item is stocked in South Africa and does not incur import duties.'
      : 'This item ships internationally. Import VAT and duties are included in the landed price at checkout for DDP orders.',
    `Quality score: ${Math.round(product.qualityScore)}/100. Value score: ${Math.round(product.valueScore)}/100.`,
  ].join(' ');

  return { title, subtitle, description_factual };
}

function toTitle(keyword: string) {
  return keyword.replace(/\b\w/g, (c) => c.toUpperCase());
}
