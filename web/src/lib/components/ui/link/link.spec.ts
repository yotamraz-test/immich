import { Link } from '#lib/components/ui/link/index.ts';
import { textSnippet } from '#lib/components/ui/test-utils.ts';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';

describe('Link', () => {
  it('renders an anchor with the href', async () => {
    await render(Link, { href: '/albums', children: textSnippet('Albums') });
    await expect.element(page.getByRole('link', { name: 'Albums' })).toHaveAttribute('href', '/albums');
  });

  it('opens external links in a new tab safely', async () => {
    await render(Link, { href: 'https://immich.app', external: true, children: textSnippet('Immich') });
    const link = page.getByRole('link', { name: 'Immich' });
    await expect.element(link).toHaveAttribute('target', '_blank');
    await expect.element(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('does not set a target for internal links', async () => {
    await render(Link, { href: '/albums', children: textSnippet('Albums') });
    await expect.element(page.getByRole('link', { name: 'Albums' })).not.toHaveAttribute('target');
  });

  it('underlines when requested', async () => {
    await render(Link, { href: '/albums', underline: true, children: textSnippet('Albums') });
    await expect.element(page.getByRole('link', { name: 'Albums' })).toHaveClass('underline');
  });
});
