<script lang="ts" module>
  import { textColors, type TextColor } from '#lib/components/ui/color.ts';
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
</script>

<script lang="ts">
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = Omit<HTMLAttributes<HTMLElement>, 'color'> & {
    tag?: TextTag;
    size?: TextSize;
    color?: TextColor;
    fontWeight?: TextWeight;
    children?: Snippet;
  };

  let {
    tag = 'p',
    size = 'base',
    color = 'default',
    fontWeight = 'normal',
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<svelte:element this={tag} class={cn(textVariants({ size, color, fontWeight }), className)} {...rest}>
  {@render children?.()}
</svelte:element>
