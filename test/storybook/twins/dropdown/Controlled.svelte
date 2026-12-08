<!-- The Controlled story: the native Popover API keeps `open`, shown on the trigger; the buttons close it. -->
<script lang="ts">
  import { Button, Dropdown } from '../../../../src';
  import ChevronDownIcon from '../icons/ChevronDownIcon.svelte';
  import ChevronUpIcon from '../icons/ChevronUpIcon.svelte';

  let dropdown = $state<HTMLElement>();
  let open = $state(false);

  $effect(() => {
    dropdown?.togglePopover(open);
  });
</script>

<Button popovertarget="dropdown-controlled">
  Dropdown
  {#if open}<ChevronUpIcon aria-hidden />{:else}<ChevronDownIcon aria-hidden />{/if}
</Button>
<Dropdown bind:ref={dropdown} id="dropdown-controlled" ontoggle={(event) => (open = (event as ToggleEvent).newState === 'open')}>
  <Dropdown.List>
    <Dropdown.Item>
      <Dropdown.Button onclick={() => (open = false)}>Trykk på meg lukker</Dropdown.Button>
    </Dropdown.Item>
    <Dropdown.Item>
      <Dropdown.Button onclick={() => (open = false)}>Eg lukker også</Dropdown.Button>
    </Dropdown.Item>
  </Dropdown.List>
</Dropdown>
