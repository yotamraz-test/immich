<script lang="ts">
  import { linkVariants, type LinkColor } from '#lib/components/ui/link/variants.ts';
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes } from 'svelte/elements';

  type Props = Omit<HTMLAnchorAttributes, 'color'> & {
    color?: LinkColor;
    underline?: boolean;
    external?: boolean;
    children?: Snippet;
  };

  let {
    color = 'primary',
    underline = false,
    external = false,
    target,
    rel,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<a
  target={external ? '_blank' : target}
  rel={external ? 'noopener noreferrer' : rel}
  class={cn(linkVariants({ color, underline }), className)}
  {...rest}
>
  {@render children?.()}
</a>
