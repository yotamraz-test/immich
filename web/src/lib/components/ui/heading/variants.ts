import { textColors } from '#lib/components/ui/color.ts';
import { tv } from 'tailwind-variants';

export type HeadingSize = 'tiny' | 'small' | 'medium' | 'large' | 'giant' | 'title';
export type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export const headingVariants = tv({
  base: 'leading-none tracking-tight',
  variants: {
    color: textColors,
    size: {
      tiny: 'text-sm md:text-base',
      small: 'text-lg md:text-xl',
      medium: 'text-xl md:text-2xl',
      large: 'text-3xl md:text-4xl',
      giant: 'text-4xl md:text-5xl',
      title: 'text-5xl md:text-6xl',
    },
  },
  defaultVariants: { color: 'default', size: 'medium' },
});
