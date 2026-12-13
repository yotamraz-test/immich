import { textSnippet } from '#lib/components/ui/test-utils.ts';
import { Text } from '#lib/components/ui/text/index.ts';
import { page } from 'vitest/browser';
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
    await render(Text, { size: 'small', fontWeight: 'medium', color: 'muted', children: textSnippet('Hello') });
    const text = page.getByText('Hello');
    await expect.element(text).toHaveClass('text-sm');
    await expect.element(text).toHaveClass('font-medium');
    await expect.element(text).toHaveClass('text-muted-foreground');
  });

  it('merges custom classes', async () => {
    await render(Text, { class: 'custom-class', children: textSnippet('Hello') });
    await expect.element(page.getByText('Hello')).toHaveClass('custom-class');
  });
});
