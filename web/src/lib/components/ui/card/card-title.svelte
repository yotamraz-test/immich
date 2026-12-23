<script lang="ts">
  import { cardParts } from '#lib/components/ui/card/variants.ts';
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLHeadingElement> & {
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    children?: Snippet;
  };

  let { tag = 'h3', class: className, children, ...rest }: Props = $props();
</script>

<svelte:element this={tag} class={cn(cardParts.title(), className)} {...rest}>
  {@render children?.()}
</svelte:element>
