<script lang="ts" module>
  import { colorVariables, type Color } from '#lib/components/ui/color.ts';
  import { tv } from 'tailwind-variants';

  export type BadgeColor = Color;
  export type BadgeSize = 'tiny' | 'small' | 'medium' | 'large';

  export const badgeVariants = tv({
    base: 'inline-flex items-center gap-1 rounded-full bg-(--c-bg,var(--c)) font-medium whitespace-nowrap text-(color:--c-fg)',
    variants: {
      color: colorVariables,
      size: {
        tiny: 'px-1.5 py-px text-[10px]',
        small: 'px-2 py-0.5 text-xs',
        medium: 'px-2.5 py-0.5 text-sm',
        large: 'px-3 py-1 text-base',
      },
    },
    defaultVariants: { color: 'primary', size: 'small' },
  });
</script>

<script lang="ts">
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'color'> & {
    color?: BadgeColor;
    size?: BadgeSize;
    children?: Snippet;
  };

  let { color = 'primary', size = 'small', class: className, children, ...rest }: Props = $props();
</script>

<span class={cn(badgeVariants({ color, size }), className)} {...rest}>
  {@render children?.()}
</span>
