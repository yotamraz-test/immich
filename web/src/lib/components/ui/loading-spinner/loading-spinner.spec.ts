import { LoadingSpinner } from '#lib/components/ui/loading-spinner/index.ts';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';

describe('LoadingSpinner', () => {
  it('exposes a status role', async () => {
    await render(LoadingSpinner);
    await expect.element(page.getByRole('status')).toBeInTheDocument();
  });

  it('applies the size variant', async () => {
    await render(LoadingSpinner, { size: 'giant' });
    await expect.element(page.getByRole('status')).toHaveClass('size-12');
  });

  it('animates', async () => {
    await render(LoadingSpinner);
    await expect.element(page.getByRole('status')).toHaveClass('animate-spin');
  });

  it('merges custom classes', async () => {
    await render(LoadingSpinner, { class: 'custom-class' });
    await expect.element(page.getByRole('status')).toHaveClass('custom-class');
  });
});
