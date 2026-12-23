import { HStack, Stack, VStack } from '#lib/components/ui/stack/index.ts';
import { textSnippet } from '#lib/components/ui/test-utils.ts';
import { render } from 'vitest-browser-svelte';
import '../../../../app.css';

describe('Stack', () => {
  it('lays children out in a column', async () => {
    const { container } = await render(Stack, { children: textSnippet('a') });
    const element = container.firstElementChild as HTMLElement;
    expect(getComputedStyle(element).flexDirection).toBe('column');
  });

  it('applies the gap', async () => {
    const { container } = await render(Stack, { gap: 4, children: textSnippet('a') });
    expect((container.firstElementChild as HTMLElement).style.gap).toContain('* 4');
  });

  it('applies alignment and full width', async () => {
    const { container } = await render(Stack, {
      align: 'center',
      justify: 'between',
      fullWidth: true,
      children: textSnippet('a'),
    });
    const element = container.firstElementChild as HTMLElement;
    expect(element.classList.contains('items-center')).toBe(true);
    expect(element.classList.contains('justify-between')).toBe(true);
    expect(element.classList.contains('w-full')).toBe(true);
  });

  it('lays HStack children out in a row', async () => {
    const { container } = await render(HStack, { children: textSnippet('a') });
    const element = container.firstElementChild as HTMLElement;
    expect(getComputedStyle(element).flexDirection).toBe('row');
    expect(element.classList.contains('items-center')).toBe(true);
  });

  it('centers VStack children in a column', async () => {
    const { container } = await render(VStack, { children: textSnippet('a') });
    const element = container.firstElementChild as HTMLElement;
    expect(getComputedStyle(element).flexDirection).toBe('column');
    expect(element.classList.contains('items-center')).toBe(true);
  });
});
