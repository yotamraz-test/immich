<script lang="ts">
  import { cn } from '#lib/utils/cn.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLElement> & {
    children?: Snippet;
  };

  let { class: className, children, ...rest }: Props = $props();
</script>

<code class={cn('rounded-md bg-(--muted) px-1.5 py-0.5 font-mono text-sm', className)} {...rest}>
  {@render children?.()}
</code>
