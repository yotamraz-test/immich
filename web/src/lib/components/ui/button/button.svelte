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
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';

  type Props = Omit<HTMLButtonAttributes, 'color'> & {
    color?: ButtonColor;
    variant?: ButtonVariant;
    size?: ButtonSize;
    shape?: ButtonShape;
    fullWidth?: boolean;
    loading?: boolean;
    leadingIcon?: string;
    trailingIcon?: string;
    href?: string;
    target?: string;
    rel?: string;
    ref?: HTMLElement | null;
    children?: Snippet;
  };

  let {
    color = 'primary',
    variant = 'fill',
    size = 'medium',
    shape = 'rectangle',
    fullWidth = false,
    loading = false,
    leadingIcon,
    trailingIcon,
    href,
    type = 'button',
    disabled = false,
    ref = $bindable(null),
    class: className,
    children,
    ...rest
  }: Props = $props();

  const iconSize = $derived(buttonIconSizes[size]);
  const classes = $derived(cn(buttonVariants({ color, variant, size, shape, fullWidth }), className));
  const isDisabled = $derived(disabled || loading);
  const isLink = $derived(!!href && !isDisabled);

  const spinnerSizes: Record<ButtonSize, ButtonSize> = {
    tiny: 'tiny',
    small: 'tiny',
    medium: 'small',
    large: 'medium',
    giant: 'large',
  };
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
    <LoadingSpinner size={spinnerSizes[size]} />
  {:else if leadingIcon}
    <Icon icon={leadingIcon} size={iconSize} />
  {/if}
  {@render children?.()}
  {#if trailingIcon}
    <Icon icon={trailingIcon} size={iconSize} />
  {/if}
</svelte:element>
