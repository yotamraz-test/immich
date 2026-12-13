<script lang="ts" module>
  import { colorVariables, type Color, type Size } from '#lib/components/ui/color.ts';
  import { tv } from 'tailwind-variants';

  export type ButtonColor = Color;
  export type ButtonVariant = 'fill' | 'outline' | 'ghost';
  export type ButtonSize = Size;
  export type ButtonShape = 'rectangle' | 'round' | 'semi-round';

  export const buttonVariants = tv({
    base: 'inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
    variants: {
      color: colorVariables,
      variant: {
        fill: 'bg-(--c-bg,var(--c)) text-(color:--c-fg) hover:opacity-90',
        outline: 'border border-(--c) bg-transparent text-(color:--c) hover:bg-(--c)/10',
        ghost: 'bg-transparent text-(color:--c) hover:bg-(--c)/10',
      },
      size: {
        tiny: 'h-6 gap-1 px-2 text-xs',
        small: 'h-8 gap-1.5 px-3 text-sm',
        medium: 'h-10 gap-2 px-4 text-sm',
        large: 'h-12 gap-2 px-6 text-base',
        giant: 'h-14 gap-3 px-8 text-lg',
      },
      shape: {
        rectangle: 'rounded-lg',
        'semi-round': 'rounded-xl',
        round: 'rounded-full',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      color: 'primary',
      variant: 'fill',
      size: 'medium',
      shape: 'rectangle',
    },
  });

  export const buttonIconSizes: Record<ButtonSize, string> = {
    tiny: '14',
    small: '16',
    medium: '20',
    large: '24',
    giant: '28',
  };
</script>

<script lang="ts">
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
  {:else if leadingIcon}
    <Icon icon={leadingIcon} size={iconSize} />
  {/if}
  {@render children?.()}
  {#if trailingIcon}
    <Icon icon={trailingIcon} size={iconSize} />
  {/if}
</svelte:element>
