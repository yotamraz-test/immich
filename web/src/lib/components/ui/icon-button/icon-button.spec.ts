import { IconButton } from '#lib/components/ui/icon-button/index.ts';
import { mdiClose } from '@mdi/js';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';

describe('IconButton', () => {
  it('is named by its aria-label', async () => {
    await render(IconButton, { icon: mdiClose, 'aria-label': 'Close' });
    await expect.element(page.getByRole('button', { name: 'Close' })).toBeVisible();
  });

  it('draws the icon path', async () => {
    const { container } = await render(IconButton, { icon: mdiClose, 'aria-label': 'Close' });
    expect(container.querySelector(':scope svg path')?.getAttribute('d')).toBe(mdiClose);
  });

  it('calls onclick when clicked', async () => {
    const onclick = vi.fn();
    await render(IconButton, { icon: mdiClose, 'aria-label': 'Close', onclick });
    await page.getByRole('button', { name: 'Close' }).click();
    expect(onclick).toHaveBeenCalledOnce();
  });

  it('is disabled while loading', async () => {
    await render(IconButton, { icon: mdiClose, 'aria-label': 'Close', loading: true });
    await expect.element(page.getByRole('button', { name: 'Close' })).toBeDisabled();
  });

  it('applies the size variant', async () => {
    await render(IconButton, { icon: mdiClose, 'aria-label': 'Close', size: 'small' });
    await expect.element(page.getByRole('button', { name: 'Close' })).toHaveClass('size-8');
  });
});
