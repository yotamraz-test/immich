import { colorVariables, type Color, type Size } from '#lib/components/ui/color.ts';
import { tv } from 'tailwind-variants';

export type ButtonColor = Color;
export type ButtonVariant = 'fill' | 'outline' | 'ghost';
export type ButtonSize = Size;
export type ButtonShape = 'rectangle' | 'round' | 'semi-round';

export const buttonVariants = tv({
  base: 'inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  variants: {
    color: colorVariables,
    variant: {
      fill: 'bg-(--c-bg,var(--c)) text-(color:--c-fg) hover:opacity-90',
      outline: 'border border-(--c) bg-transparent text-(color:--c) hover:bg-(--c)/10',
      ghost: 'bg-transparent text-(color:--c) hover:bg-(--c)/10',
    },
    size: {
      tiny: 'h-6 gap-1 px-2 text-xs',
      small: 'h-8 gap-1.5 px-3 text-sm',
      medium: 'h-10 gap-2 px-4 text-base',
      large: 'h-12 gap-1.5 px-6 text-lg',
      giant: 'h-14 gap-3 px-8 text-xl',
    },
    shape: {
      rectangle: 'rounded-lg',
      'semi-round': 'rounded-xl',
      round: 'rounded-full',
    },
    fullWidth: {
      true: 'w-full',
    },
  },
  defaultVariants: {
    color: 'primary',
    variant: 'fill',
    size: 'medium',
    shape: 'rectangle',
  },
});

export const buttonIconSizes: Record<ButtonSize, string> = {
  tiny: '14',
  small: '16',
  medium: '20',
  large: '24',
  giant: '28',
};

export const buttonSquareSizes: Record<ButtonSize, string> = {
  tiny: 'size-6',
  small: 'size-8',
  medium: 'size-10',
  large: 'size-12',
  giant: 'size-14',
};

export const buttonSpinnerSizes: Record<ButtonSize, ButtonSize> = {
  tiny: 'tiny',
  small: 'tiny',
  medium: 'small',
  large: 'medium',
  giant: 'large',
};
