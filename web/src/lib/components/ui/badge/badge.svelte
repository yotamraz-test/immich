<script lang="ts">
  import { badgeVariants, type BadgeColor, type BadgeSize } from '#lib/components/ui/badge/variants.ts';
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'color'> & {
    color?: BadgeColor;
    size?: BadgeSize;
    children?: Snippet;
  };

  let { color = 'primary', size = 'small', class: className, children, ...rest }: Props = $props();
</script>

<span class={cn(badgeVariants({ color, size }), className)} {...rest}>
  {@render children?.()}
</span>
