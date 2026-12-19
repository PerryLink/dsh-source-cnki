export interface CnkiRecord {
  title: string;
  authors: string[];
  journal: string;
  year: number;
  doi?: string;
}

/**
 * Formats a CNKI bibliographic record under GB/T 7714-2025 default convention
 * with explicit `--gbt-version 2015` fallback support.
 */
export function formatCnkiGbtCitation(record: CnkiRecord, version: '2025' | '2015' = '2025'): {
  version: '2025' | '2015';
  citation: string;
} {
  const authorStr = record.authors.slice(0, 3).join(', ') + (record.authors.length > 3 ? ', 等' : '');
  const doiSuffix = record.doi ? ` DOI:${record.doi}.` : '';
  const citation = `${authorStr}. ${record.title}[J]. ${record.journal}, ${record.year}.${doiSuffix}`;
  return { version, citation };
}
