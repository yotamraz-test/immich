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
