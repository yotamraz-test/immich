<script lang="ts" module>
  import { tv } from 'tailwind-variants';

  export type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

  export const stackVariants = tv({
    base: 'flex',
    variants: {
      direction: {
        column: 'flex-col',
        row: 'flex-row',
      },
      align: {
        start: 'items-start',
        center: 'items-center',
        end: 'items-end',
        stretch: 'items-stretch',
        baseline: 'items-baseline',
      },
      justify: {
        start: 'justify-start',
        center: 'justify-center',
        end: 'justify-end',
        between: 'justify-between',
        around: 'justify-around',
        evenly: 'justify-evenly',
      },
      wrap: {
        true: 'flex-wrap',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: { direction: 'column' },
  });
</script>

<script lang="ts">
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
