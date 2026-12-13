<script lang="ts" module>
  import { tv } from 'tailwind-variants';

  export type LinkColor = 'primary' | 'secondary' | 'default';

  export const linkVariants = tv({
    base: 'underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none',
    variants: {
      color: {
        primary: 'text-(color:--primary)',
        secondary: 'text-(color:--secondary-foreground)',
        default: 'text-inherit',
      },
      underline: {
        true: 'underline',
      },
    },
    defaultVariants: { color: 'primary' },
  });
</script>

<script lang="ts">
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
