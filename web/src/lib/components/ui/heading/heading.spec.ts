import { Heading } from '#lib/components/ui/heading/index.ts';
import { textSnippet } from '#lib/components/ui/test-utils.ts';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';

describe('Heading', () => {
  it('renders a level two heading by default', async () => {
    await render(Heading, { children: textSnippet('Title') });
    await expect.element(page.getByRole('heading', { level: 2, name: 'Title' })).toBeVisible();
  });

  it('renders the requested heading level', async () => {
    await render(Heading, { tag: 'h1', children: textSnippet('Title') });
    await expect.element(page.getByRole('heading', { level: 1, name: 'Title' })).toBeVisible();
  });

  it('applies the size variant and custom classes', async () => {
    await render(Heading, { size: 'large', class: 'font-semibold', children: textSnippet('Title') });
    const heading = page.getByRole('heading', { name: 'Title' });
    await expect.element(heading).toHaveClass('text-3xl');
    await expect.element(heading).toHaveClass('font-semibold');
  });
});
