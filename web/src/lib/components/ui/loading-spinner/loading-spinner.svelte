<script lang="ts">
  import { type LoadingSpinnerSize, loadingSpinnerVariants } from '#lib/components/ui/loading-spinner/variants.ts';
  import { cn } from '#lib/utils/cn.ts';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLSpanElement> & {
    size?: LoadingSpinnerSize;
  };

  let { size = 'medium', class: className, ...rest }: Props = $props();
</script>

<span role="status" aria-live="polite" {...rest} class={cn(loadingSpinnerVariants({ size }), className)}></span>
