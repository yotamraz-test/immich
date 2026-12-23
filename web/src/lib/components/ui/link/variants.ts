import { textColors, type TextColor } from '#lib/components/ui/color.ts';
import { tv } from 'tailwind-variants';

export type LinkColor = Extract<TextColor, 'primary' | 'secondary'> | 'default';

export const linkVariants = tv({
  base: 'underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none',
  variants: {
    color: {
      primary: textColors.primary,
      secondary: textColors.secondary,
      default: 'text-inherit',
    },
    underline: {
      true: 'underline',
    },
  },
  defaultVariants: { color: 'primary' },
});
