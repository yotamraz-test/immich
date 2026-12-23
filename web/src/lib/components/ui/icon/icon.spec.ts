import { Icon } from '#lib/components/ui/icon/index.ts';
import { mdiHeart } from '@mdi/js';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';

describe('Icon', () => {
  it('draws the given path', async () => {
    const { container } = await render(Icon, { icon: mdiHeart });
    expect(container.querySelector('path')?.getAttribute('d')).toBe(mdiHeart);
  });

  it('is hidden from assistive technology without a title', async () => {
    const { container } = await render(Icon, { icon: mdiHeart });
    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('exposes the title as an image role', async () => {
    await render(Icon, { icon: mdiHeart, title: 'Favorite' });
    await expect.element(page.getByRole('img', { name: 'Favorite' })).toBeInTheDocument();
  });

  it('applies the size', async () => {
    const { container } = await render(Icon, { icon: mdiHeart, size: 32 });
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('width')).toBe('32');
    expect(svg?.getAttribute('height')).toBe('32');
  });

  it('applies custom classes', async () => {
    const { container } = await render(Icon, { icon: mdiHeart, class: 'custom-class' });
    expect(container.querySelector('svg')?.classList.contains('custom-class')).toBe(true);
  });
});
