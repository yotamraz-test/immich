<script lang="ts">
  import { type StackAlign, type StackJustify, stackVariants } from '#lib/components/ui/stack/variants.ts';
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLElement> & {
    direction?: 'column' | 'row';
    gap?: number;
    align?: StackAlign;
    justify?: StackJustify;
    wrap?: boolean;
    fullWidth?: boolean;
    tag?: 'div' | 'section' | 'ul' | 'ol' | 'nav' | 'header' | 'footer' | 'main' | 'article' | 'aside';
    children?: Snippet;
  };

  let {
    direction = 'column',
    gap = 2,
    align,
    justify,
    wrap,
    fullWidth,
    tag = 'div',
    class: className,
    style,
    children,
    ...rest
  }: Props = $props();
</script>

<svelte:element
  this={tag}
  class={cn(stackVariants({ direction, align, justify, wrap, fullWidth }), className)}
  style:gap="calc(var(--spacing) * {gap})"
  {style}
  {...rest}
>
  {@render children?.()}
</svelte:element>
