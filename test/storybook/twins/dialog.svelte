<!-- Svelte twins of packages/react/src/components/dialog/dialog.stories.tsx. -->
<script module lang="ts">
  import { Button, Dialog, Field, Heading, Label, Paragraph, EXPERIMENTAL_Suggestion as Suggestion } from '../../../src';
  import DialogNonModalRefStory from './dialog/DialogNonModalRef.svelte';
  import DialogWithFormStory from './dialog/DialogWithForm.svelte';
  import DialogWithOpenPropStory from './dialog/DialogWithOpenProp.svelte';
  import WithRefStory from './dialog/WithRef.svelte';

  export {
    Preview,
    WithRef,
    DeprecatedTriggerContext,
    DialogWithOpenProp,
    BackdropClosedbyAny,
    WithHeaderAndFooter,
    DialogWithForm,
    DialogWithMaxWidth,
    DialogWithSuggestion,
    DialogNonModal,
    DialogNonModalRef,
    DialogPlacementTop,
    DialogPlacementBottom,
    DialogPlacementLeft,
    DialogPlacementRight,
  };

  const DATA_PLACES = ['Sogndal', 'Oslo', 'Brønnøysund', 'Stavanger', 'Trondheim', 'Bergen', 'Lillestrøm'];
</script>

{#snippet Preview()}
  <Button command="show-modal" commandfor="dialog-preview">Open Dialog</Button>
  <Dialog id="dialog-preview" onClose={console.log}>
    <Heading style="margin-bottom: var(--ds-size-2)">Dialog header</Heading>
    <Paragraph style="margin-bottom: var(--ds-size-2)">
      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus
      sunt et.
    </Paragraph>
    <Paragraph data-size="sm">Dialog footer</Paragraph>
  </Dialog>
{/snippet}

{#snippet WithRef()}<WithRefStory />{/snippet}

{#snippet DeprecatedTriggerContext()}
  <Dialog.TriggerContext>
    <Dialog.Trigger>Open Dialog</Dialog.Trigger>
    <Dialog onClose={console.log}>
      <Heading style="margin-bottom: var(--ds-size-2)">Dialog header</Heading>
      <Paragraph style="margin-bottom: var(--ds-size-2)">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus
        sunt et.
      </Paragraph>
      <Paragraph data-size="sm">Dialog footer</Paragraph>
    </Dialog>
  </Dialog.TriggerContext>
{/snippet}

{#snippet DialogWithOpenProp()}<DialogWithOpenPropStory />{/snippet}

{#snippet BackdropClosedbyAny()}
  <Button command="show-modal" commandfor="dialog-closedby-any">Open Dialog</Button>
  <Dialog id="dialog-closedby-any" closedby="any">
    <Heading>Dialog med <code>closedby="any"</code> og en veldig lang tittel</Heading>
    <Paragraph>
      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus
      sunt et.
    </Paragraph>
    <Paragraph data-size="sm">Dialog footer</Paragraph>
  </Dialog>
{/snippet}

{#snippet WithHeaderAndFooter()}
  <Button command="show-modal" commandfor="dialog-header-footer">Open Dialog</Button>
  <Dialog id="dialog-header-footer">
    <Dialog.Block>
      <Paragraph data-size="sm">Her er det også divider</Paragraph>
      <Heading>Vi kan legge divider under header</Heading>
    </Dialog.Block>
    <Dialog.Block>
      <Paragraph style="margin-bottom: var(--ds-size-2)">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sodales eros justo. Aenean non mi ipsum. Cras
        viverra elit nec vulputate mattis. Nunc placerat euismod pulvinar. Sed nec fringilla nulla, sit amet ultricies
        ante. Morbi egestas venenatis massa, eu interdum leo rutrum eu. Nulla varius, mi ac feugiat lacinia, magna eros
        ullamcorper arcu, vel tincidunt erat leo nec tortor. Sed ut dui arcu. Morbi commodo ipsum hendrerit est imperdiet
        imperdiet. Etiam sed maximus nisi. Quisque posuere posuere orci, non egestas risus facilisis a. Vivamus non
        tempus felis, in maximus lorem. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos
        himenaeos.
      </Paragraph>
      <Paragraph>
        Etiam nec tincidunt est. Integer semper sodales efficitur. Pellentesque pellentesque varius leo id congue.
        Integer lacinia porttitor massa id euismod. Maecenas porta, magna nec interdum eleifend, risus magna condimentum
        neque, a gravida nisl risus a elit. Donec accumsan metus et lectus placerat varius. Donec tristique odio arcu.
        Donec cursus leo a dui auctor pulvinar. Sed in elit urna. Nunc vitae magna sed nibh elementum dignissim et ut
        massa.
      </Paragraph>
    </Dialog.Block>
    <Dialog.Block>Og over footer</Dialog.Block>
  </Dialog>
{/snippet}

{#snippet DialogWithForm()}<DialogWithFormStory />{/snippet}

{#snippet DialogWithMaxWidth()}
  <Button command="show-modal" commandfor="dialog-max-width">Open Dialog</Button>
  <Dialog id="dialog-max-width" style="max-width: 1200px">
    <Heading style="margin-bottom: var(--ds-size-2)">Dialog med en veldig lang bredde</Heading>
    <Paragraph>
      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus
      sunt et.
    </Paragraph>
  </Dialog>
{/snippet}

{#snippet DialogWithSuggestion()}
  <Button command="show-modal" commandfor="dialog-with-suggestion">Open Dialog</Button>
  <Dialog style="overflow: visible" id="dialog-with-suggestion">
    <Dialog.Block>
      <Heading>Dialog med suggestion</Heading>
    </Dialog.Block>
    <Dialog.Block>
      <Field>
        <Label>Velg en destinasjon</Label>
        <Suggestion>
          <Suggestion.Input />
          <Suggestion.Clear />
          <Suggestion.List>
            <Suggestion.Empty>Tomt</Suggestion.Empty>
            {#each DATA_PLACES as place (place)}
              <Suggestion.Option value={place}>
                {place}
                <div>Kommune</div>
              </Suggestion.Option>
            {/each}
          </Suggestion.List>
        </Suggestion>
      </Field>
    </Dialog.Block>
    <Dialog.Block>
      <Button variant="secondary" command="close" commandfor="dialog-with-suggestion">Avbryt</Button>
    </Dialog.Block>
  </Dialog>
{/snippet}

{#snippet DialogNonModal()}
  <Button command="--show-non-modal" commandfor="my-non-modal">Open Dialog</Button>
  <Dialog id="my-non-modal">
    <Heading>Non-modal dialog</Heading>
    <Paragraph>
      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis doloremque obcaecati assumenda odio ducimus
      sunt et.
    </Paragraph>
  </Dialog>
{/snippet}

{#snippet DialogNonModalRef()}<DialogNonModalRefStory />{/snippet}

{#snippet placed(placement: 'top' | 'bottom' | 'left' | 'right', text: string)}
  <Button command="show-modal" commandfor={`dialog-placement-${placement}`}>Open Dialog</Button>
  <Dialog id={`dialog-placement-${placement}`} {placement}>
    <Dialog.Block>
      <Paragraph>{text}</Paragraph>
    </Dialog.Block>
  </Dialog>
{/snippet}

{#snippet DialogPlacementTop()}{@render placed('top', 'This is a Dialog with placement="top"')}{/snippet}
{#snippet DialogPlacementBottom()}{@render placed('bottom', 'This is a Dialog with placement="bottom"')}{/snippet}
{#snippet DialogPlacementLeft()}{@render placed('left', 'This is a Dialog with placement="left"')}{/snippet}
{#snippet DialogPlacementRight()}{@render placed('right', 'This is a Dialog with placement="right"')}{/snippet}
