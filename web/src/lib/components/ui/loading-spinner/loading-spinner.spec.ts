import { LoadingSpinner } from '#lib/components/ui/loading-spinner/index.ts';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';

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
