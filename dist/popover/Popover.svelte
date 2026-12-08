<!--
  Content that floats next to its trigger: a Popover.Trigger in the same Popover.TriggerContext, or any button with
  `popovertarget` set to its `id`. designsystemet-web places it. A click on the trigger opens it and calls `onOpen`; a
  click on the trigger or outside, or Escape, closes it and calls `onClose`. Opening or closing it with the native
  Popover API (`showPopover()`, `hidePopover()`, `togglePopover()`) does the same. As in React:
  - With `open`, it is controlled: those call `onOpen`/`onClose`, and it stays as `open` says unless the parent
    changes `open`.
  - With `bind:open`, Svelte's controlled form, they call `onOpen`/`onClose` and then update the bound `open`.
-->
<script lang="ts">
  import { untrack } from 'svelte';
  import { createAttachmentKey } from 'svelte/attachments';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { ChildSnippet, DefaultProps } from '../types';
  import { getPopoverContext, type Placement } from './context';

  type Props = DefaultProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'popover'> & {
      id?: string;
      placement?: Placement;
      open?: boolean;
      variant?: 'default' | 'tinted';
      onOpen?: () => void;
      onClose?: () => void;
      /** Whether to enable auto placement. Default `true`. Rendered as `data-autoplacement`, as in React. */
      autoPlacement?: boolean;
      child?: ChildSnippet;
      ref?: HTMLElement;
    };

  let {
    id,
    class: className = '',
    onClose,
    onOpen,
    open = $bindable(),
    // The parent's `open` itself: after `open = …`, it has the new value only if the parent bound `open`.
    open: parentOpen,
    variant,
    placement = 'top',
    autoPlacement = true,
    child,
    children,
    ref = $bindable(),
    ...rest
  }: Props = $props();

  const IS_DROPDOWN = /(?:^|\s)ds-dropdown(?:\s|$)/;
  // With `child`, the popover element reaches the effect below through an attachment in the props.
  const refKey = createAttachmentKey();
  const attachRef = (el: HTMLElement) => {
    ref = el;
    return () => void (ref = undefined);
  };
  const context = getPopoverContext();

  let internalOpen = $state(false);
  const controlledOpen = $derived(open ?? internalOpen);

  const setOpen = (value: boolean) => {
    internalOpen = value;
    if (value) onOpen?.();
    else onClose?.();
    if (open === undefined) return;
    open = value;
    // Not bound (or the parent kept its value): stay at `open`, as React does.
    if (parentOpen !== value) open = parentOpen;
  };

  $effect(() => {
    const popover = ref;
    const isOpen = controlledOpen;
    return untrack(() => {
      const trigger = `[popovertarget="${popover?.id}"],[commandfor="${popover?.id}"]`;
      const handleClick = (event: MouseEvent) => {
        const el = event.target as Element | null;
        const isTrigger = el?.closest?.(trigger);
        const isOutside = !isTrigger && !popover?.contains(el);
        if (isTrigger) event.preventDefault();
        if (isOpen && (isTrigger || isOutside)) setOpen(false);
        else if (!isOpen && isTrigger) setOpen(true);
      };
      const handleKeydown = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && isOpen && isTopLayer(popover)) {
          event.preventDefault();
          document.querySelector<HTMLElement>(trigger)?.focus?.();
          setOpen(false);
        }
      };
      // Keep state in sync when using the native Popover API, e.g. `showPopover()` or `hidePopover()`.
      const handleToggle = (event: Event) => {
        const next = (event as ToggleEvent).newState === 'open';
        if (next !== isOpen) setOpen(next); // Skip toggle events caused by this effect
        else internalOpen = next;
      };
      // Skip if the DOM already matches, e.g. after `showPopover({ source })`, to keep the native source.
      if (popover && isPopoverOpen(popover) !== isOpen) {
        popover.togglePopover?.(isOpen);
        if (isOpen) popover.dispatchEvent(new CustomEvent('ds-toggle-source', { bubbles: true, composed: true, detail: document.querySelector(trigger) }));
      }
      popover?.addEventListener('toggle', handleToggle);
      document.addEventListener('click', handleClick, true);
      document.addEventListener('keydown', handleKeydown);
      return () => {
        popover?.removeEventListener('toggle', handleToggle);
        document.removeEventListener('click', handleClick, true);
        document.removeEventListener('keydown', handleKeydown);
      };
    });
  });

  $effect(() => {
    if (id) context.popoverId = id;
  });

  // Polyfill || native support
  const isPopoverOpen = (el: Element) => el.classList.contains(':popover-open') || el.matches(':popover-open');

  const isTopLayer = (checkElement: HTMLElement | undefined) => {
    if (!checkElement) return false;
    const { x, y, width, height } = checkElement.getBoundingClientRect();
    const topElement = document.elementFromPoint(x + width / 2, y + height / 2);
    for (let el = topElement; el; el = el.parentElement) {
      if (checkElement === el) return true;
      if (el instanceof HTMLDialogElement && el.open) return false;
      if (el.classList.contains(':popover-open')) return false;
      if (el.matches(':popover-open')) return false;
    }
    return false;
  };

  const attrs = $derived({
    class: [typeof className === 'string' && IS_DROPDOWN.test(className) ? undefined : 'ds-popover', className],
    id: id || context.popoverId,
    popover: 'manual' as const,
    'data-placement': placement,
    'data-variant': variant,
    'data-autoplacement': autoPlacement,
    ...rest,
  });
</script>

{#if child}
  {@render child({ props: { ...attrs, [refKey]: attachRef } })}
{:else}
  <div bind:this={ref} {...attrs}>{@render children?.()}</div>
{/if}
