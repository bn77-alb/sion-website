// Who can we place? Same rule as in the n8n workflow "SION – Website Forms".
// Eligible: Western Balkans citizen, EU/EEA citizen living in the EU/EEA or Western Balkans, living in Germany,
// or living in an EU/EEA country with a valid residence permit there.
// This only decides whether the application form continues – the final assessment is always done by a person.

/** @param now current month as 'YYYY-MM' (for tests) */
export function isEligible(eu: string[], wb: string[], citizen: string, residence: string, permit: string, until: string, now?: string): 'yes' | 'no' | 'expired' {
  // Western Balkans citizens: wherever they live (Westbalkanregelung). EU/EEA citizens: only if they live in the EU/EEA
  // or the Western Balkans – applications from elsewhere (e.g. 'German' citizens living in India) were mostly not real.
  if (wb.includes(citizen)) return 'yes';
  if (eu.includes(citizen)) return eu.includes(residence) || wb.includes(residence) ? 'yes' : 'no';
  if (residence === 'DE') return 'yes';
  if (eu.includes(residence) && permit === 'ja') {
    if (until) {
      const d = new Date();
      const current = now || `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (until < current) return 'expired';
    }
    return 'yes';
  }
  return 'no';
}
