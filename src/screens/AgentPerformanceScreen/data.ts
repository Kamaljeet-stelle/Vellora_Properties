import type { AgentPerformance, PerformanceRow } from '../../types';
import { formatNumber } from '../../utils';

type Kpis = AgentPerformance['kpis'];

/** The four KPI tiles, worded like the website. */
export function buildKpis(k: Kpis) {
  return {
    leads: {
      value: String(k.leads),
      hint:
        k.leadsChange === null
          ? 'No earlier period to compare'
          : `${k.leadsChange > 0 ? '+' : ''}${k.leadsChange}% vs previous`,
    },
    responseRate: {
      value: `${k.responseRate}%`,
      hint: 'Leads you have followed up',
    },
    closed: { value: `${k.conversionRate}%`, hint: 'Leads marked closed' },
    views: {
      value: formatNumber(k.views),
      hint: `${k.leadsPerHundredViews} leads per 100 views`,
    },
  };
}

/** Bar width in % of the largest row (min 4% so empty bars stay visible). */
export function barPercents(rows: PerformanceRow[]): number[] {
  const max = Math.max(1, ...rows.map(r => r.value));
  return rows.map(r => Math.max(4, Math.round((r.value / max) * 100)));
}
