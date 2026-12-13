<script lang="ts">
  import { type ContainerSize, containerVariants } from '#lib/components/ui/container/variants.ts';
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
