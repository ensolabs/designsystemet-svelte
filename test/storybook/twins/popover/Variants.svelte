<!-- The Variants story: every colour and variant, opened once mounted with the native Popover API. -->
<script lang="ts">
  import { onMount } from 'svelte';
  import { Button, Popover } from '../../../../src';

  const VariantsMap: Record<string, { 'data-color': string; variant?: 'tinted' }> = {
    neutralDefault: { 'data-color': 'neutral' },
    neutralTinted: { 'data-color': 'neutral', variant: 'tinted' },
    dangerDefault: { 'data-color': 'danger' },
    dangerTinted: { 'data-color': 'danger', variant: 'tinted' },
    infoDefault: { 'data-color': 'info' },
    infoTinted: { 'data-color': 'info', variant: 'tinted' },
    warningDefault: { 'data-color': 'warning' },
    warningTinted: { 'data-color': 'warning', variant: 'tinted' },
  };

  const popovers: HTMLElement[] = $state([]);

  // Child effects run first, so each Popover is already in sync with the closed DOM.
  onMount(() => {
    for (const popover of popovers) popover.togglePopover(true);
  });
</script>

{#each Object.entries(VariantsMap) as [key, props], index (key)}
  <Button popovertarget={`popover-${key}`}>popover</Button>
  <Popover id={`popover-${key}`} bind:ref={popovers[index]} placement={index >= 4 ? 'bottom' : 'top'} autoPlacement={false} {...props}
    >{key}</Popover
  >
{/each}
