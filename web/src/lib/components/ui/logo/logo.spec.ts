import { Logo } from '#lib/components/ui/logo/index.ts';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';

describe('Logo', () => {
  it('renders the logo image', async () => {
    await render(Logo);
    await expect.element(page.getByRole('img', { name: 'Immich logo' })).toBeInTheDocument();
  });

  it('shows the wordmark for the inline variant only', async () => {
    const icon = await render(Logo, { variant: 'icon' });
    expect(icon.container.textContent?.trim()).toBe('');
    const inline = await render(Logo, { variant: 'inline' });
    expect(inline.container.textContent).toContain('immich');
  });

  it('applies the size variant', async () => {
    const { container } = await render(Logo, { size: 'giant' });
    expect(container.firstElementChild?.classList.contains('h-24')).toBe(true);
  });
});
