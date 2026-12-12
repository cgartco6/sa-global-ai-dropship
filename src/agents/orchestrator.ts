import { trendHunterAgent } from './1-trend-hunter.agent';
import { localFirstSourcerAgent } from './2-local-first-sourcer.agent';
import { qualityValueAuditorAgent } from './3-quality-value-auditor.agent';
import { factualCopyTranslatorAgent } from './4-factual-copy-translator.agent';
import { complianceGuardAgent } from './5-compliance-guard.agent';
import { growthMarketerAgent } from './6-growth-marketer.agent';
import { supabase } from '@/lib/supabase';

export async function runPipeline() {
  const trends = await trendHunterAgent();
  const sourced = await localFirstSourcerAgent(trends);
  const scored = await qualityValueAuditorAgent(sourced);

  for (const product of scored) {
    const copy = await factualCopyTranslatorAgent(product);
    const compliant = await complianceGuardAgent({ ...product, ...copy });

    if (!compliant.approved) continue;

    const { error } = await supabase.from('products').upsert({
      id: compliant.id,
      slug: compliant.slug,
      title: compliant.title,
      subtitle: compliant.subtitle,
      description_factual: compliant.description_factual,
      price_zar: compliant.price_zar,
      image_url: compliant.image_url,
      local_ship: compliant.local_ship,
      compliance_flags: compliant.compliance_flags,
      trend_score: compliant.trend_score,
      status: 'active',
      updated_at: new Date().toISOString(),
    });

    if (error) console.error('Upsert error', error.message);
  }

  await growthMarketerAgent(scored);

  return {
    trendsFound: trends.length,
    sourced: sourced.length,
    approved: scored.length,
  };
}
