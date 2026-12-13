import { tv } from 'tailwind-variants';

export type LinkColor = 'primary' | 'secondary' | 'default';

export const linkVariants = tv({
  base: 'underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none',
  variants: {
    color: {
      primary: 'text-(color:--primary)',
      secondary: 'text-(color:--secondary-foreground)',
      default: 'text-inherit',
    },
    underline: {
      true: 'underline',
    },
  },
  defaultVariants: { color: 'primary' },
});
