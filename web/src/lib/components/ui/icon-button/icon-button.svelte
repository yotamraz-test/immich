<script lang="ts">
  import {
    buttonIconSizes,
    buttonVariants,
    type ButtonColor,
    type ButtonShape,
    type ButtonSize,
    type ButtonVariant,
  } from '#lib/components/ui/button/variants.ts';
  import Icon from '#lib/components/ui/icon/icon.svelte';
  import LoadingSpinner from '#lib/components/ui/loading-spinner/loading-spinner.svelte';
  import { cn } from '#lib/utils/cn.ts';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { tv } from 'tailwind-variants';

  type Props = Omit<HTMLButtonAttributes, 'color'> & {
    icon: string;
    'aria-label': string;
    color?: ButtonColor;
    variant?: ButtonVariant;
    size?: ButtonSize;
    shape?: ButtonShape;
    loading?: boolean;
    href?: string;
    target?: string;
    rel?: string;
    ref?: HTMLElement | null;
  };

  const squareSizes = tv({
    variants: {
      size: {
        tiny: 'size-6',
        small: 'size-8',
        medium: 'size-10',
        large: 'size-12',
        giant: 'size-14',
      },
    },
  });

  let {
    icon,
    color = 'primary',
    variant = 'fill',
    size = 'medium',
    shape = 'round',
    loading = false,
    href,
    type = 'button',
    disabled = false,
    ref = $bindable(null),
    class: className,
    ...rest
  }: Props = $props();

  const classes = $derived(
    cn(buttonVariants({ color, variant, size, shape }), squareSizes({ size }), 'p-0', className),
  );
  const isDisabled = $derived(disabled || loading);
  const isLink = $derived(!!href && !isDisabled);
</script>

<svelte:element
  this={isLink ? 'a' : 'button'}
  bind:this={ref}
  href={isLink ? href : undefined}
  type={isLink ? undefined : type}
  disabled={isLink ? undefined : isDisabled}
  class={classes}
  {...rest}
>
  {#if loading}
    <LoadingSpinner size="tiny" />
  {:else}
    <Icon {icon} size={buttonIconSizes[size]} />
  {/if}
</svelte:element>
