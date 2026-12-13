import { textColors, type TextColor } from '#lib/components/ui/color.ts';
import { tv } from 'tailwind-variants';

export type HeadingSize = 'tiny' | 'small' | 'medium' | 'large' | 'giant' | 'title';
export type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export const headingVariants = tv({
  base: 'font-medium',
  variants: {
    color: textColors,
    size: {
      tiny: 'text-base',
      small: 'text-lg',
      medium: 'text-xl',
      large: 'text-2xl',
      giant: 'text-3xl',
      title: 'text-4xl',
    },
  },
  defaultVariants: { color: 'default', size: 'medium' },
});
