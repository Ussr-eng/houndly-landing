import { describe, expect, it } from 'vitest';
import { llmsTxt } from '../src/lib/llms';

describe('llms.txt', () => {
  it('writes the name, the summary, the facts and the pages by section', () => {
    const text = llmsTxt({
      name: 'Within24',
      summary: 'On-call for the whole team at one price.',
      facts: ['Starter: €49 a month for the whole team.'],
      sections: [
        {
          title: 'Product',
          links: [
            { title: 'Pricing', url: 'https://example.com/pricing/', description: 'Two plans.' },
          ],
        },
        { title: 'Empty', links: [] },
      ],
    });
    expect(text).toBe(
      [
        '# Within24',
        '',
        '> On-call for the whole team at one price.',
        '',
        '- Starter: €49 a month for the whole team.',
        '',
        '## Product',
        '',
        '- [Pricing](https://example.com/pricing/): Two plans.',
        '',
      ].join('\n'),
    );
  });

  it('keeps every entry on one line and free of link brackets', () => {
    const text = llmsTxt({
      name: 'Within24',
      summary: 'Two\nlines',
      facts: [],
      sections: [
        {
          title: 'Guides',
          links: [{ title: 'A [draft] guide', url: 'https://example.com/g/', description: 'x\ny' }],
        },
      ],
    });
    expect(text).toContain('> Two lines');
    expect(text).toContain('- [A draft guide](https://example.com/g/): x y');
  });
});
