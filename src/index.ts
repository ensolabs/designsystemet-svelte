// Designsystemet for Svelte 5: the components of @digdir/designsystemet-react@1.24.1, with the same names and markup.

// The behaviour layer, as @digdir/designsystemet-react loads it. It checks for a browser, so it is safe on a server.
import '@digdir/designsystemet-web';

export type { ChildSnippet, Content, DefaultProps, Size } from './types';

// The custom element types used in props and refs, as React re-exports them.
export type {
  DSBreadcrumbsElement,
  DSErrorSummaryElement,
  DSFieldElement,
  DSPaginationElement,
  DSSuggestionElement,
  DSTabElement,
  DSTabListElement,
  DSTabPanelElement,
  DSTabsElement,
} from '@digdir/designsystemet-web';

export { default as Alert } from './alert/Alert.svelte';
export { default as Avatar } from './avatar/Avatar.svelte';
export { default as AvatarStack } from './avatar-stack/AvatarStack.svelte';
/** @deprecated `AvatarStack` is no longer experimental. Use `AvatarStack` instead. */
export { default as EXPERIMENTAL_AvatarStack } from './avatar-stack/AvatarStack.svelte';
export { Badge, BadgePosition } from './badge';
export { Breadcrumbs, BreadcrumbsItem, BreadcrumbsLink, BreadcrumbsList } from './breadcrumbs';
export { default as Button } from './button/Button.svelte';
export { Card, CardBlock } from './card';
export { default as Checkbox } from './checkbox/Checkbox.svelte';
export { Chip, ChipButton, ChipCheckbox, ChipRadio, ChipRemovable } from './chip';
export { Combobox, ComboboxEmpty, ComboboxOption, type ComboboxItem, type ComboboxOptionProps } from './combobox';
export { Details, DetailsContent, DetailsSummary } from './details';
// Deprecated upstream (v2): DialogTrigger and DialogTriggerContext. Use a Button with `command="show-modal"` (or
// `command="--show-non-modal"`) and `commandfor` set to the dialog's `id`.
export { Dialog, DialogBlock, DialogTrigger, DialogTriggerContext } from './dialog';
export { default as Divider } from './divider/Divider.svelte';
// Deprecated upstream (v2): DropdownTrigger and DropdownTriggerContext. Use a Button with `popovertarget` set to the
// dropdown's `id`.
export { Dropdown, DropdownButton, DropdownHeading, DropdownItem, DropdownList, DropdownTrigger, DropdownTriggerContext } from './dropdown';
export { ErrorSummary, ErrorSummaryHeading, ErrorSummaryItem, ErrorSummaryLink, ErrorSummaryList } from './error-summary';
export { Field, FieldAffix, FieldAffixes, FieldCounter, FieldDescription } from './field';
export { Fieldset, FieldsetDescription, FieldsetLegend } from './fieldset';
export { EXPERIMENTAL_FileUpload } from './file-upload';
export { default as Heading } from './heading/Heading.svelte';
export { default as Input } from './input/Input.svelte';
export { default as Label } from './label/Label.svelte';
export { default as Link } from './link/Link.svelte';
export { List, ListItem, ListOrdered, ListUnordered } from './list';
export { Pagination, PaginationButton, PaginationItem, PaginationList } from './pagination';
export { default as Paragraph } from './paragraph/Paragraph.svelte';
// Deprecated upstream (v2): PopoverTrigger and PopoverTriggerContext. Use a Button with `popovertarget` set to the
// popover's `id`; for an inline trigger, a <button> with `data-popover="inline"`.
export { Popover, PopoverTrigger, PopoverTriggerContext, type Placement } from './popover';
export { default as Radio } from './radio/Radio.svelte';
// Deprecated upstream (v2): Search and its parts. Use Input with `type="search"` in a Field; see
// https://designsystemet.no/en/blog/search-is-being-removed-what-should-you-do
export { Search, SearchButton, SearchClear, SearchInput } from './search';
export { Select, SelectOptgroup, SelectOption } from './select';
export { default as Skeleton } from './skeleton/Skeleton.svelte';
export { default as SkipLink } from './skip-link/SkipLink.svelte';
export { default as Spinner } from './spinner/Spinner.svelte';
export {
  EXPERIMENTAL_Suggestion,
  EXPERIMENTAL_SuggestionClear,
  EXPERIMENTAL_SuggestionEmpty,
  EXPERIMENTAL_SuggestionInput,
  EXPERIMENTAL_SuggestionList,
  EXPERIMENTAL_SuggestionOption,
  EXPERIMENTAL_SuggestionToggle,
  type EventBeforeMatch,
  type Filter,
  type SuggestionItem,
} from './suggestion';
export { default as Switch } from './switch/Switch.svelte';
export { Table, TableBody, TableCell, TableFoot, TableHead, TableHeaderCell, TableRow } from './table';
export { Tabs, TabsList, TabsPanel, TabsTab } from './tabs';
export { default as Tag } from './tag/Tag.svelte';
export { default as Textarea } from './textarea/Textarea.svelte';
export { default as Textfield } from './textfield/Textfield.svelte';
export { ToggleGroup, ToggleGroupItem } from './toggle-group';
export { default as Tooltip } from './tooltip/Tooltip.svelte';
export { omit } from './utilities/omit';
export { pagination, type PaginationButtonProps, type PaginationOptions } from './utilities/pagination';
export { RovingFocusItem, RovingFocusRoot } from './utilities/roving-focus';
export { synchronizedAnimation } from './utilities/synchronized-animation';
export { useCheckboxGroup, type GetCheckboxProps, type UseCheckboxGroupProps } from './utilities/use-checkbox-group.svelte';
export { useDebounceCallback } from './utilities/use-debounce-callback.svelte';
export { useIsomorphicLayoutEffect } from './utilities/use-isomorphic-layout-effect.svelte';
export { useMediaQuery, type UseMediaQueryOptions } from './utilities/use-media-query.svelte';
export { usePagination, type UsePaginationProps } from './utilities/use-pagination.svelte';
export { useRadioGroup, type GetRadioProps, type UseRadioGroupProps } from './utilities/use-radio-group.svelte';
export { useSynchronizedAnimation } from './utilities/use-synchronized-animation.svelte';
export { default as ValidationMessage } from './validation-message/ValidationMessage.svelte';
