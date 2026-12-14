<script lang="ts">
  import type { TextColor } from '#lib/components/ui/color.ts';
  import { textVariants, type TextSize, type TextTag, type TextWeight } from '#lib/components/ui/text/variants.ts';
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
