import { tv } from 'tailwind-variants';

export type CardColor = 'primary' | 'secondary';

export const cardVariants = tv({
  base: 'flex flex-col overflow-hidden rounded-2xl text-card-foreground shadow-sm',
  variants: {
    color: {
      primary: 'bg-card',
      secondary: 'bg-light-50 text-dark dark:bg-light-100 dark:text-white',
    },
  },
  defaultVariants: { color: 'primary' },
});

export const cardPartVariants = tv({
  slots: {
    header: 'flex flex-col gap-1.5 p-4',
    body: 'flex-1 p-4',
    footer: 'flex items-center p-4 pt-0',
    title: 'text-lg leading-none font-semibold',
    description: 'text-sm text-muted-foreground',
  },
});

export const cardParts = cardPartVariants();
