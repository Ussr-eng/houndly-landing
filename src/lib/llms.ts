// /llms.txt: a plain-text map of the site for AI assistants (llmstxt.org format): the name, one
// summary line, a few plain facts, then the main pages with a line about each. Every text comes
// from the pages' own titles and descriptions, so it cannot drift from the site.

export interface LlmsLink {
  title: string;
  /** Absolute URL. */
  url: string;
  description: string;
}

export interface LlmsSection {
  title: string;
  links: LlmsLink[];
}

export interface LlmsInput {
  name: string;
  summary: string;
  facts: string[];
  sections: LlmsSection[];
}

/** One line of text: no line breaks, no markdown link brackets. */
function plain(text: string): string {
  return text.replace(/\s+/g, ' ').replace(/[[\]]/g, '').trim();
}

export function llmsTxt(input: LlmsInput): string {
  const lines = [`# ${plain(input.name)}`, '', `> ${plain(input.summary)}`, ''];
  for (const fact of input.facts) lines.push(`- ${plain(fact)}`);
  if (input.facts.length > 0) lines.push('');
  for (const section of input.sections) {
    if (section.links.length === 0) continue;
    lines.push(`## ${plain(section.title)}`, '');
    for (const link of section.links) {
      lines.push(`- [${plain(link.title)}](${link.url}): ${plain(link.description)}`);
    }
    lines.push('');
  }
  return lines.join('\n');
}
