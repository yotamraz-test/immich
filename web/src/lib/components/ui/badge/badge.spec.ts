import { Badge } from '#lib/components/ui/badge/index.ts';
import { textSnippet } from '#lib/components/ui/test-utils.ts';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';

describe('Badge', () => {
  it('renders its children', async () => {
    await render(Badge, { children: textSnippet('New') });
    await expect.element(page.getByText('New')).toBeVisible();
  });

  it('applies the size variant', async () => {
    const { container } = await render(Badge, { size: 'large', children: textSnippet('New') });
    expect(container.firstElementChild?.classList.contains('text-base')).toBe(true);
  });

  it('merges custom classes', async () => {
    const { container } = await render(Badge, { class: 'custom-class', children: textSnippet('New') });
    expect(container.firstElementChild?.classList.contains('custom-class')).toBe(true);
  });
});
