<script lang="ts" module>
  import { tv } from 'tailwind-variants';

  export type ContainerSize = 'tiny' | 'small' | 'medium' | 'large' | 'giant' | 'full';

  export const containerVariants = tv({
    base: 'w-full',
    variants: {
      size: {
        tiny: 'max-w-md',
        small: 'max-w-xl',
        medium: 'max-w-3xl',
        large: 'max-w-5xl',
        giant: 'max-w-7xl',
        full: 'max-w-full',
      },
      center: {
        true: 'mx-auto',
      },
    },
    defaultVariants: { size: 'medium' },
  });
</script>

<script lang="ts">
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLElement> & {
    size?: ContainerSize;
    center?: boolean;
    tag?: 'div' | 'section' | 'main' | 'article';
    children?: Snippet;
  };

  let { size = 'medium', center = false, tag = 'div', class: className, children, ...rest }: Props = $props();
</script>

<svelte:element this={tag} class={cn(containerVariants({ size, center }), className)} {...rest}>
  {@render children?.()}
</svelte:element>
