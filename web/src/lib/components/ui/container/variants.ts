import { tv } from 'tailwind-variants';

export type ContainerSize = 'tiny' | 'small' | 'medium' | 'large' | 'giant' | 'full';

export const containerVariants = tv({
  base: 'w-full',
  variants: {
    size: {
      tiny: 'max-w-md',
      small: 'max-w-xl',
      medium: 'max-w-3xl',
      large: 'max-w-5xl',
      giant: 'max-w-7xl',
      full: 'max-w-full',
    },
    center: {
      true: 'mx-auto',
    },
  },
  defaultVariants: { size: 'medium' },
});
