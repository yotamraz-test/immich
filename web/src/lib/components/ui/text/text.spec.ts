import { textSnippet } from '#lib/components/ui/test-utils.ts';
import { Text } from '#lib/components/ui/text/index.ts';
import { render } from 'vitest-browser-svelte';

describe('Text', () => {
  it('renders a paragraph by default', async () => {
    const { container } = await render(Text, { children: textSnippet('Hello') });
    expect(container.querySelector('p')?.textContent).toBe('Hello');
  });

  it('renders the requested tag', async () => {
    const { container } = await render(Text, { tag: 'span', children: textSnippet('Hello') });
    expect(container.querySelector('p')).toBeNull();
    expect(container.querySelector('span')).not.toBeNull();
  });

  it('applies size, weight and color variants', async () => {
    const { container } = await render(Text, {
      size: 'small',
      fontWeight: 'medium',
      color: 'muted',
      children: textSnippet('Hello'),
    });
    const text = container.querySelector('p')!;
    expect(text.classList.contains('text-sm')).toBe(true);
    expect(text.classList.contains('font-medium')).toBe(true);
    expect(text.classList.contains('text-muted-foreground')).toBe(true);
  });

  it('merges custom classes', async () => {
    const { container } = await render(Text, { class: 'custom-class', children: textSnippet('Hello') });
    expect(container.querySelector('p')?.classList.contains('custom-class')).toBe(true);
  });
});
