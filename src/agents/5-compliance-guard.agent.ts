import type { ScoredProduct } from './3-quality-value-auditor.agent';
import type { LocalisedCopy } from './4-factual-copy-translator.agent';
import { isRestricted } from '@/lib/compliance-rules';

export interface ComplianceResult extends ScoredProduct, LocalisedCopy {
  approved: boolean;
  compliance_flags: string[];
}

export async function complianceGuardAgent(
  product: ScoredProduct & LocalisedCopy
): Promise<ComplianceResult> {
  const flags: string[] = [];

  if (isRestricted(product.keyword)) {
    return {
      ...product,
      approved: false,
      compliance_flags: ['Restricted / regulated product'],
    };
  }

  if (product.category === 'load-shedding') {
    flags.push(
      'Battery products must carry CE/FCC/IEC certification and stay within 100Wh for air freight.'
    );
  }

  if (product.supplierType === 'global') {
    flags.push(
      'Import VAT (15%) and standard customs duties apply under SARS 2026 rules. DDP price shown.'
    );
  }

  return { ...product, approved: true, compliance_flags: flags };
}
