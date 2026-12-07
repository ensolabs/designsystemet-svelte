<!-- Svelte twins of packages/react/src/components/popover/popover.stories.tsx. -->
<script module lang="ts">
  import { Button, Paragraph, Popover } from '../../../src';
  import TrashIcon from './icons/TrashIcon.svelte';
  import ControlledStory from './popover/Controlled.svelte';
  import VariantsStory from './popover/Variants.svelte';

  export { Preview, DeprecatedTriggerContext, Interactive, DottedUnderline, Variants, Controlled };
</script>

{#snippet Preview()}
  <Button popovertarget="popover-preview">Mine varsler</Button>
  <Popover placement="top" id="popover-preview">Du har ingen varsler</Popover>
{/snippet}

{#snippet DeprecatedTriggerContext()}
  <Popover.TriggerContext>
    <Popover.Trigger>Mine varsler</Popover.Trigger>
    <Popover placement="top">Du har ingen varsler</Popover>
  </Popover.TriggerContext>
{/snippet}

{#snippet Interactive()}
  <Button popovertarget="popover-interactive" data-color="danger" aria-label="Slett rad"><TrashIcon title="Slett rad" /></Button>
  <Popover id="popover-interactive" data-color="danger">
    <Paragraph>Er du sikker på at du vil slette raden? Handlingen kan ikke angres.</Paragraph>
    <div style="display: flex; gap: var(--ds-size-2); margin-top: var(--ds-size-2)">
      <Button data-size="sm">Ja, slett den</Button>
      <Button data-size="sm" variant="tertiary">Avbryt</Button>
    </div>
  </Popover>
{/snippet}

{#snippet text(value: string)}{value}{/snippet}

{#snippet DottedUnderline()}
  <!-- React renders "Vi bruker", " ", the button, " " and the rest as five DOM nodes, and Chrome places each text node
       on its own 1/64 px grid: as one text, the button and the popover under it land 1/64 px apart. -->
  <Paragraph
    >{@render text('Vi bruker')}{@render text(' ')}<button type="button" data-popover="inline" popovertarget="popover-dotted-underline"
      >design tokens</button
    >{@render text(' ')}{@render text('for å sikre at vi har en konsistent design.')}</Paragraph
  >
  <Popover id="popover-dotted-underline" data-color="neutral">
    <Paragraph>
      <strong style="display: block">Design tokens</strong>
      Design tokens er en samling av variabler som definerer designet i et designsystem.
    </Paragraph>
  </Popover>
{/snippet}

{#snippet Variants()}<VariantsStory />{/snippet}

{#snippet Controlled()}<ControlledStory />{/snippet}
