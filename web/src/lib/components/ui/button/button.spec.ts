import { Button } from '#lib/components/ui/button/index.ts';
import { textSnippet } from '#lib/components/ui/test-utils.ts';
import { mdiPlus } from '@mdi/js';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';
import '../../../../app.css';

describe('Button', () => {
  it('renders its children as a button', async () => {
    await render(Button, { children: textSnippet('Save') });
    const button = page.getByRole('button', { name: 'Save' });
    await expect.element(button).toBeVisible();
    await expect.element(button).toHaveAttribute('type', 'button');
  });

  it('calls onclick when clicked', async () => {
    const onclick = vi.fn();
    await render(Button, { children: textSnippet('Save'), onclick });
    await page.getByRole('button', { name: 'Save' }).click();
    expect(onclick).toHaveBeenCalledOnce();
  });

  it('does not call onclick when disabled', async () => {
    const onclick = vi.fn();
    await render(Button, { children: textSnippet('Save'), onclick, disabled: true });
    const button = page.getByRole('button', { name: 'Save' });
    await expect.element(button).toBeDisabled();
    expect(onclick).not.toHaveBeenCalled();
  });

  it('is disabled and shows a spinner while loading', async () => {
    await render(Button, { children: textSnippet('Save'), loading: true });
    await expect.element(page.getByRole('button', { name: 'Save' })).toBeDisabled();
    await expect.element(page.getByRole('status')).toBeVisible();
  });

  it('renders a leading icon', async () => {
    const { container } = await render(Button, { children: textSnippet('Add'), leadingIcon: mdiPlus });
    expect(container.querySelector(':scope svg path')?.getAttribute('d')).toBe(mdiPlus);
  });

  it('applies full width and extra classes', async () => {
    await render(Button, { children: textSnippet('Save'), fullWidth: true, class: 'custom-class' });
    const button = page.getByRole('button', { name: 'Save' });
    await expect.element(button).toHaveClass('w-full');
    await expect.element(button).toHaveClass('custom-class');
  });

  it('applies the shape and size variants', async () => {
    await render(Button, { children: textSnippet('Save'), shape: 'round', size: 'large' });
    const button = page.getByRole('button', { name: 'Save' });
    await expect.element(button).toHaveClass('rounded-full');
    await expect.element(button).toHaveClass('h-12');
  });

  it('renders a link when href is provided', async () => {
    await render(Button, { children: textSnippet('Docs'), href: '/docs' });
    await expect.element(page.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs');
  });
});
