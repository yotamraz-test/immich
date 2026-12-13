import { Container } from '#lib/components/ui/container/index.ts';
import { textSnippet } from '#lib/components/ui/test-utils.ts';
import { render } from 'vitest-browser-svelte';

describe('Container', () => {
  it('applies the size', async () => {
    const { container } = await render(Container, { size: 'large', children: textSnippet('x') });
    expect(container.firstElementChild?.classList.contains('max-w-5xl')).toBe(true);
  });

  it('centers when requested', async () => {
    const { container } = await render(Container, { center: true, children: textSnippet('x') });
    expect(container.firstElementChild?.classList.contains('mx-auto')).toBe(true);
  });

  it('does not center by default', async () => {
    const { container } = await render(Container, { children: textSnippet('x') });
    expect(container.firstElementChild?.classList.contains('mx-auto')).toBe(false);
  });
});
