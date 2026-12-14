import { textColors } from '#lib/components/ui/color.ts';
import { tv } from 'tailwind-variants';

export type TextSize = 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'giant' | 'title';
export type TextWeight = 'light' | 'normal' | 'medium' | 'semi-bold' | 'bold';
export type TextTag = 'p' | 'span' | 'div' | 'label' | 'small' | 'strong' | 'em';

export const textVariants = tv({
  variants: {
    color: textColors,
    size: {
      tiny: 'text-xs',
      small: 'text-sm',
      base: 'text-base',
      // alias of base, kept for API parity
      medium: 'text-base',
      large: 'text-lg',
      giant: 'text-xl',
      title: 'text-2xl',
    },
    fontWeight: {
      light: 'font-light',
      normal: 'font-normal',
      medium: 'font-medium',
      'semi-bold': 'font-semibold',
      bold: 'font-bold',
    },
  },
  defaultVariants: { color: 'default', size: 'base', fontWeight: 'normal' },
});
