import { describe, expect, it } from 'vitest';
import { formatCnkiGbtCitation } from '../src/v2-gbt2025-cnki.js';

describe('dsh-source-cnki v2 GB/T 7714-2025 formatting', () => {
  it('defaults to GB/T 7714-2025 and truncates >3 authors with 等', () => {
    const out = formatCnkiGbtCitation({
      title: '人工智能与法学研究',
      authors: ['张三', '李四', '王五', '赵六'],
      journal: '法学研究',
      year: 2026,
      doi: '10.1000/cnki.2026',
    });
    expect(out.version).toBe('2025');
    expect(out.citation).toContain('张三, 李四, 王五, 等.');
    expect(out.citation).toContain('DOI:10.1000/cnki.2026');
  });
});
