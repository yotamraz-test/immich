<script lang="ts">
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLDivElement> & {
    children?: Snippet;
  };

  let { class: className, children, ...rest }: Props = $props();
</script>

<div class={cn('flex flex-col gap-1.5 p-4', className)} {...rest}>
  {@render children?.()}
</div>
