<script lang="ts">
  import type { TextColor } from '#lib/components/ui/color.ts';
  import { type HeadingSize, type HeadingTag, headingVariants } from '#lib/components/ui/heading/variants.ts';
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = Omit<HTMLAttributes<HTMLHeadingElement>, 'color'> & {
    tag?: HeadingTag;
    size?: HeadingSize;
    color?: TextColor;
    children?: Snippet;
  };

  let { tag = 'h2', size = 'medium', color = 'default', class: className, children, ...rest }: Props = $props();
</script>

<svelte:element this={tag} class={cn(headingVariants({ size, color }), className)} {...rest}>
  {@render children?.()}
</svelte:element>
