import type { ScoredProduct } from './3-quality-value-auditor.agent';

export async function growthMarketerAgent(products: ScoredProduct[]) {
  const top = products.slice(0, 3);
  for (const p of top) {
    console.log(`[MARKETING KIT] ${p.keyword}`);
    console.log(`- TikTok hook: “Load-shedding hit? This ${p.keyword} keeps you going.”`);
    console.log(`- Meta primary text: “SA-stocked ${p.keyword}. Delivered in ${p.leadTimeDays} days. R${p.price_zar}.”`);
    console.log(`- Google Search headline: “${p.keyword} | Local Stock | ZAR Pricing”`);
    console.log('---');
  }
  // In production: push creatives to Meta/TikTok/Google APIs.
}
