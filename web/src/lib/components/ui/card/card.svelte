<script lang="ts" module>
  import { tv } from 'tailwind-variants';

  export type CardColor = 'primary' | 'secondary';

  export const cardVariants = tv({
    base: 'flex flex-col overflow-hidden rounded-xl text-card-foreground',
    variants: {
      color: {
        primary: 'bg-card',
        secondary: 'bg-subtle',
      },
    },
    defaultVariants: { color: 'primary' },
  });
</script>

<script lang="ts">
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'color'> & {
    color?: CardColor;
    children?: Snippet;
  };

  let { color = 'primary', class: className, children, ...rest }: Props = $props();
</script>

<div class={cn(cardVariants({ color }), className)} {...rest}>
  {@render children?.()}
</div>
