<script lang="ts">
  import Stack from '#lib/components/ui/stack/stack.svelte';
  import type { ComponentProps } from 'svelte';

  type Props = Omit<ComponentProps<typeof Stack>, 'direction'>;

  let { align = 'center', ...rest }: Props = $props();
</script>

<Stack direction="column" {align} {...rest} />
