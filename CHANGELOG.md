# Changelog

Versions follow Designsystemet: version `x.y.z` of this package matches Digdir's `x.y.z`. A fix to the port alone is released as `x.y.z-fix.N` for the same Designsystemet release.

## 1.25.0

Matches Designsystemet 1.25.0 (and the changes of 1.24.0 and 1.24.1).

- `Popover` and `Suggestion.List` render `autoPlacement` as `data-autoplacement`, as React does since 1.25.0.
- `AvatarStack` is stable. `EXPERIMENTAL_AvatarStack` stays as a deprecated alias of the same component.
- `Popover` and `Dropdown` stay in step with the native Popover API (`showPopover()`, `hidePopover()`, `togglePopover()`) when not given `open`, as React's do: they call `onOpen`/`onClose` (and update `bind:open`), and skip toggling when the element already has the wanted state.
- `Combobox` no longer renders inline SVG icons; Designsystemet's CSS draws them. The arrow has `ds-combobox__arrow--open` or `--closed`, and the read-only padlock is gone from the label.
- `ToggleGroup.Item`: attributes passed to it now override `data-variant`, as in React.
- The custom element types (`DSTabsElement`, `DSFieldElement` and the others) are re-exported from `@digdir/designsystemet-web`, as React does.
- Deprecated upstream, still here until Designsystemet 2: `Popover.Trigger` and `Popover.TriggerContext`, `Dropdown.Trigger` and `Dropdown.TriggerContext`, `Dialog.Trigger` and `Dialog.TriggerContext`, and `Search` with its parts. See the comments in `src/index.ts` for what replaces each.
- The twins follow Digdir's 1.24.1 stories (1.25.0 changed none): triggers are now `popovertarget` and `command`/`commandfor` buttons, with a `DeprecatedTriggerContext` story for each of the three; `Table`'s new `SortableWithBorder`.
- Test setup: the jsdom stand-in for the Popover API now marks open popovers so `:popover-open` checks see them, as Popover now reads that state.

## 1.23.0

The first version, matching Designsystemet 1.23.0.

- Every component, compound part and hook of `@digdir/designsystemet-react` 1.23.0, under the same names, including the deprecated `Combobox`, `useMediaQuery`, `useDebounceCallback` and `RovingFocus*`.
- Controlled state as in Digdir's components (Details, Tabs, ToggleGroup, Dialog, Popover, Suggestion, Combobox), with `bind:` as Svelte's form of it.
- All 295 of Digdir's Storybook stories match Digdir's React components: in jsdom, as server-rendered HTML, and in Chrome by HTML, layout and colour. All 75 of Digdir's play functions pass for both. One difference remains (`autofocus` in server-rendered HTML; see the README).
- Published to npm by the Release workflow, with provenance. Every build of `main` is also on the `dist` branch.
- A daily check for new Designsystemet releases, which opens an issue for each.
