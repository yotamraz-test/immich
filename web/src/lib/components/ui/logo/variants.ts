import type { Size } from '#lib/components/ui/color.ts';
import { tv } from 'tailwind-variants';

export type LogoVariant = 'icon' | 'inline';
export type LogoSize = Size;

export const logoVariants = tv({
  base: 'inline-flex items-center gap-2',
  variants: {
    size: {
      tiny: 'h-6',
      small: 'h-9',
      medium: 'h-12',
      large: 'h-16',
      giant: 'h-24',
    },
  },
  defaultVariants: { size: 'medium' },
});
