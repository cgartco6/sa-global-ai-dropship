import type { TrendSignal } from './1-trend-hunter.agent';

export interface SourcedProduct {
  id: string;
  keyword: string;
  category: string;
  supplier: string;
  supplierType: 'local' | 'global';
  cost_zar: number;
  moq: number;
  leadTimeDays: number;
  image_url: string;
  demandScore: number;
  competitionScore: number;
}

const LOCAL_SUPPLIERS = [
  'Parcelninja (SA)',
  'Dropstore (SA)',
  'The KPS Group (SA)',
  'Eazeorder (SA)',
  'Brandly (SA)',
];

const GLOBAL_SUPPLIERS = ['CJdropshipping', 'AliExpress Standard'];

export async function localFirstSourcerAgent(
  trends: TrendSignal[]
): Promise<SourcedProduct[]> {
  return trends.map((trend, i) => {
    const local = i % 3 !== 0; // 2/3 local first for demo
    const supplier = local
      ? LOCAL_SUPPLIERS[i % LOCAL_SUPPLIERS.length]
      : GLOBAL_SUPPLIERS[i % GLOBAL_SUPPLIERS.length];

    return {
      id: `prod_${trend.keyword.replace(/\s+/g, '_')}`,
      keyword: trend.keyword,
      category: trend.category,
      supplier,
      supplierType: local ? 'local' : 'global',
      cost_zar: local ? 180 + i * 20 : 120 + i * 15,
      moq: local ? 1 : 1,
      leadTimeDays: local ? 3 : 14,
      image_url: `https://images.unsplash.com/photo-${[
        '1558618666-fcd25c85cd64',
        '1602143407151-7111542de6e8',
        '1583511655857-d19b40a7a54e',
        '1587300003388-59208cc962cb',
        '1558002038-1055907df827',
      ][i % 5]}?w=800&q=80`,
      demandScore: trend.demandScore,
      competitionScore: trend.competitionScore,
    };
  });
}
