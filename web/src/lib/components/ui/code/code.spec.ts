import { Code } from '#lib/components/ui/code/index.ts';
import { textSnippet } from '#lib/components/ui/test-utils.ts';
import { render } from 'vitest-browser-svelte';

describe('Code', () => {
  it('renders a code element', async () => {
    const { container } = await render(Code, { children: textSnippet('npm install') });
    expect(container.querySelector('code')?.textContent).toBe('npm install');
  });

  it('merges custom classes', async () => {
    const { container } = await render(Code, { class: 'custom-class', children: textSnippet('x') });
    expect(container.querySelector('code')?.classList.contains('custom-class')).toBe(true);
  });
});
