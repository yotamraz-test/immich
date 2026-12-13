import type { Size } from '#lib/components/ui/color.ts';
import { tv } from 'tailwind-variants';

export type LoadingSpinnerSize = Size;

export const loadingSpinnerVariants = tv({
  base: 'inline-block shrink-0 animate-spin rounded-full border-current border-t-transparent',
  variants: {
    size: {
      tiny: 'size-3.5 border-2',
      small: 'size-4 border-2',
      medium: 'size-6 border-2',
      large: 'size-8 border-3',
      giant: 'size-12 border-4',
    },
  },
  defaultVariants: { size: 'medium' },
});
