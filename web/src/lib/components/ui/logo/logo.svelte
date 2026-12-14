<script lang="ts">
  import immichLogo from '#lib/assets/immich-logo.svg';
  import { logoVariants, type LogoSize, type LogoVariant } from '#lib/components/ui/logo/variants.ts';
  import { cn } from '#lib/utils/cn.ts';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = HTMLAttributes<HTMLSpanElement> & {
    variant?: LogoVariant;
    size?: LogoSize;
  };

  let { variant = 'icon', size = 'medium', class: className, ...rest }: Props = $props();
</script>

<span class={cn(logoVariants({ size }), className)} {...rest}>
  <img src={immichLogo} alt="Immich logo" class="h-full w-auto" draggable="false" />
  {#if variant === 'inline'}
    <span class="text-[0.6em] leading-none font-semibold tracking-tight text-(--primary)" aria-hidden="true">
      immich
    </span>
  {/if}
</span>
