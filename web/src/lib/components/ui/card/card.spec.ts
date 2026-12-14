import {
  Card,
  CardBody,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#lib/components/ui/card/index.ts';
import { textSnippet } from '#lib/components/ui/test-utils.ts';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';

describe('Card', () => {
  it('renders children', async () => {
    await render(Card, { children: textSnippet('Content') });
    await expect.element(page.getByText('Content')).toBeVisible();
  });

  it('applies the secondary color and custom classes', async () => {
    const { container } = await render(Card, {
      color: 'secondary',
      class: 'custom-class',
      children: textSnippet('Content'),
    });
    const card = container.firstElementChild as HTMLElement;
    expect(card.classList.contains('bg-light-50')).toBe(true);
    expect(card.classList.contains('custom-class')).toBe(true);
  });

  it('exposes CardContent as an alias of CardBody', () => {
    expect(CardContent).toBe(CardBody);
  });

  it('renders the title as a heading', async () => {
    await render(CardTitle, { children: textSnippet('Title') });
    await expect.element(page.getByRole('heading', { level: 3, name: 'Title' })).toBeVisible();
  });

  it.each([
    { name: 'CardHeader', component: CardHeader },
    { name: 'CardBody', component: CardBody },
    { name: 'CardFooter', component: CardFooter },
    { name: 'CardDescription', component: CardDescription },
  ])('renders children in $name', async ({ component }) => {
    await render(component, { children: textSnippet('Inner') });
    await expect.element(page.getByText('Inner')).toBeVisible();
  });
});
