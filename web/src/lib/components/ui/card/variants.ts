import { tv } from 'tailwind-variants';

export type CardColor = 'primary' | 'secondary';

export const cardVariants = tv({
  base: 'flex flex-col overflow-hidden rounded-xl text-card-foreground',
  variants: {
    color: {
      primary: 'bg-card',
      secondary: 'bg-subtle',
    },
  },
  defaultVariants: { color: 'primary' },
});
