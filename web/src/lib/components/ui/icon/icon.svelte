<script lang="ts">
  import { textColors, type TextColor } from '#lib/components/ui/color.ts';
  import { cn } from '#lib/utils/cn.ts';
  import type { SVGAttributes } from 'svelte/elements';

  type Props = Omit<SVGAttributes<SVGSVGElement>, 'color' | 'viewBox' | 'width' | 'height'> & {
    icon: string;
    size?: string | number;
    color?: TextColor;
    title?: string;
    viewBox?: string;
    flipped?: boolean;
  };

  let {
    icon,
    size = '1em',
    color = 'default',
    title,
    viewBox = '0 0 24 24',
    flipped = false,
    class: className,
    ...rest
  }: Props = $props();

  const hidden = $derived(rest['aria-hidden'] ?? (title ? undefined : true));
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  {viewBox}
  width={size}
  height={size}
  fill="currentColor"
  role={title ? 'img' : undefined}
  aria-label={title}
  {...rest}
  aria-hidden={hidden}
  class={cn('shrink-0', textColors[color], flipped && '-scale-x-100', className)}
>
  {#if title}
    <title>{title}</title>
  {/if}
  <path d={icon} />
</svg>
