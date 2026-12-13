<script lang="ts" module>
  import type { Size } from '#lib/components/ui/color.ts';
  import { tv } from 'tailwind-variants';

  export type LogoVariant = 'icon' | 'inline';
  export type LogoSize = Size;

  export const logoVariants = tv({
    base: 'inline-flex items-center gap-2',
    variants: {
      size: {
        tiny: 'h-6',
        small: 'h-9',
        medium: 'h-12',
        large: 'h-16',
        giant: 'h-24',
      },
    },
    defaultVariants: { size: 'medium' },
  });
</script>

<script lang="ts">
  import immichLogo from '#lib/assets/immich-logo.svg';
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
    <span class="text-[0.6em] leading-none font-semibold tracking-tight text-(color:--primary)" aria-hidden="true">
      immich
    </span>
  {/if}
</span>
