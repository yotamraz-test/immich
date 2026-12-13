<script lang="ts">
  import { type CardColor, cardVariants } from '#lib/components/ui/card/variants.ts';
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
