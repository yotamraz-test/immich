<script lang="ts">
  import { cardParts } from '#lib/components/ui/card/variants.ts';
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLParagraphElement> & {
    children?: Snippet;
  };

  let { class: className, children, ...rest }: Props = $props();
</script>

<p class={cn(cardParts.description(), className)} {...rest}>
  {@render children?.()}
</p>
