import { describe, expect, it } from 'vitest';
import { escapeHtml } from './escapeHtml';

describe('escapeHtml', () => {
  it('escapes &, <, >, ", and \'', () => {
    expect(escapeHtml(`<script>alert("xss" & 'test')</script>`)).toBe(
      '&lt;script&gt;alert(&quot;xss&quot; &amp; &#39;test&#39;)&lt;/script&gt;'
    );
  });

  it('leaves safe strings unchanged', () => {
    expect(escapeHtml('South Bopal SB-03 (Highland Core)')).toBe('South Bopal SB-03 (Highland Core)');
  });
});
