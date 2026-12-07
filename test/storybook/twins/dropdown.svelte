<!-- Svelte twins of packages/react/src/components/dropdown/dropdown.stories.tsx. -->
<script module lang="ts">
  import { Button, Dialog, Dropdown } from '../../../src';
  import ControlledStory from './dropdown/Controlled.svelte';
  import LinkIcon from './icons/LinkIcon.svelte';

  export { Preview, DeprecatedTriggerContext, Icons, Controlled, WithNestedDialog, WithAdjacentDialog, WithNestedDropdown };

  const links = [
    { href: 'https://github.com/digdir/designsystemet', label: 'Github' },
    { href: 'https://designsystemet.no', label: 'Designsystemet.no' },
  ];
</script>

{#snippet items()}
  <Dropdown.Heading>First heading</Dropdown.Heading>
  <Dropdown.List>
    <Dropdown.Item><Dropdown.Button>Button 1.1</Dropdown.Button></Dropdown.Item>
    <Dropdown.Item><Dropdown.Button>Button 1.2</Dropdown.Button></Dropdown.Item>
  </Dropdown.List>
  <Dropdown.Heading>Second heading</Dropdown.Heading>
  <Dropdown.List>
    <Dropdown.Item><Dropdown.Button>Button 2.1</Dropdown.Button></Dropdown.Item>
    <Dropdown.Item><Dropdown.Button>Button 2.2</Dropdown.Button></Dropdown.Item>
  </Dropdown.List>
{/snippet}

{#snippet Preview()}
  <Button popovertarget="dropdown-preview">Dropdown</Button>
  <Dropdown placement="bottom-end" id="dropdown-preview">{@render items()}</Dropdown>
{/snippet}

{#snippet DeprecatedTriggerContext()}
  <Dropdown.TriggerContext>
    <Dropdown.Trigger>Dropdown</Dropdown.Trigger>
    <Dropdown placement="bottom-end">{@render items()}</Dropdown>
  </Dropdown.TriggerContext>
{/snippet}

{#snippet Icons()}
  <Button popovertarget="dropdown-icons">Dropdown</Button>
  <Dropdown id="dropdown-icons">
    <Dropdown.List>
      {#each links as { href, label } (href)}
        <Dropdown.Item>
          <Dropdown.Button>
            {#snippet child({ props })}
              <a {href} target="_blank" rel="noreferrer" {...props}><LinkIcon aria-hidden /> {label}</a>
            {/snippet}
          </Dropdown.Button>
        </Dropdown.Item>
      {/each}
    </Dropdown.List>
  </Dropdown>
{/snippet}

{#snippet Controlled()}<ControlledStory />{/snippet}

{#snippet WithNestedDialog()}
  <Button popovertarget="dropdown-nested-dialog">Dropdown</Button>
  <Dropdown id="dropdown-nested-dialog">
    <Dropdown.List>
      <Dropdown.Item>
        <Dropdown.Button command="show-modal" commandfor="nested-dialog">Dialog</Dropdown.Button>
        <Dialog id="nested-dialog">Min dialog</Dialog>
      </Dropdown.Item>
    </Dropdown.List>
  </Dropdown>
{/snippet}

{#snippet WithAdjacentDialog()}
  <Button popovertarget="dropdown-adjacent-dialog">Dropdown</Button>
  <Dropdown id="dropdown-adjacent-dialog">
    <Dropdown.List>
      <Dropdown.Item>
        <Dropdown.Button command="show-modal" commandfor="adjacent-modal">Dialog</Dropdown.Button>
      </Dropdown.Item>
    </Dropdown.List>
  </Dropdown>
  <Dialog id="adjacent-modal">Min dialog</Dialog>
{/snippet}

{#snippet WithNestedDropdown()}
  <Button popovertarget="dropdown-nested-dropdown">Dropdown</Button>
  <Dropdown id="dropdown-nested-dropdown">
    <Dropdown.List>
      <Dropdown.Item>
        <Button variant="tertiary" popovertarget="dropdown-nested">Dropdown</Button>
        <Dropdown id="dropdown-nested">
          <Dropdown.List>
            <Dropdown.Item><Dropdown.Button>Nested</Dropdown.Button></Dropdown.Item>
          </Dropdown.List>
        </Dropdown>
      </Dropdown.Item>
    </Dropdown.List>
  </Dropdown>
{/snippet}
