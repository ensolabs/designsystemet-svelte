<script lang="ts">
  import { Button, Combobox, Dialog, Heading } from '../../../../src';
  import Places from './Places.svelte';

  let value = $state<string[]>([]);
</script>

<Button command="show-modal" commandfor="combobox-dialog">Open Dialog</Button>
<Dialog id="combobox-dialog" style="overflow: visible">
  <Heading data-size="xs" style="margin-bottom: var(--ds-size-2)">Combobox i Dialog</Heading>
  <Combobox bind:value multiple label="Hvor går reisen?" portal={false} name="sted"><Places /></Combobox>
</Dialog>
