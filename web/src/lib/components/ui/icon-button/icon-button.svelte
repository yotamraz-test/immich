<script lang="ts">
  import Button from '#lib/components/ui/button/button.svelte';
  import {
    buttonSquareSizes,
    type ButtonColor,
    type ButtonShape,
    type ButtonSize,
    type ButtonVariant,
  } from '#lib/components/ui/button/variants.ts';
  import { cn } from '#lib/utils/cn.ts';
  import type { HTMLButtonAttributes } from 'svelte/elements';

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

  let {
    icon,
    color = 'primary',
    variant = 'fill',
    size = 'medium',
    shape = 'round',
    loading = false,
    ref = $bindable(null),
    class: className,
    ...rest
  }: Props = $props();
</script>

<Button
  bind:ref
  {color}
  {variant}
  {size}
  {shape}
  {loading}
  leadingIcon={icon}
  class={cn(buttonSquareSizes[size], 'p-0', className)}
  {...rest}
/>
