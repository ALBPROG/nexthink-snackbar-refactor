# Refactor Notes

This refactor focused on improving the `SnackBar` component for readability, maintainability, and scalability while keeping the existing behavior and respecting the assignment constraints.

## Goal

The main goal was to make the component easier to understand, easier to update, and safer to extend in the future without changing `SnackBar.types.ts`.

## Variant styling approach

`SnackBar.tsx` keeps rendering logic focused on structure and behavior, while `Snackbar.variants.ts` defines the available visual style presets for each variant.

I kept `classNames` as an injected styling dependency because `SnackBarProps` already requires it and the assignment explicitly restricted changes to `SnackBar.types.ts`. Rather than changing the public type contract, I expanded and cleaned up `Snackbar.variants.ts` so the defined variants are more complete and aligned with the allowed variant values.

## Files Updated

- `snackbar/SnackBar.tsx`
- `snackbar/SnackBar.variants.ts`

## What Changed

### `SnackBar.tsx`

#### 1. Removed unused state
The original component used:
- `idx`
- `HasAnnouncements`

These values were not actually needed for the current behavior. Removing them made the component simpler and reduced noise.

#### 2. Improved naming
I renamed values like:
- `IsVisible` → `isVisible`
- `CloseSnackBar` → `handleClose`

This makes the code easier to read and follows common React naming conventions.

#### 3. Simplified visibility handling
The original code checked:

`IsVisible === false || IsVisible === null`

Since the state only needs to track whether the snackbar is visible, I simplified this to a single boolean check:

`if (!isVisible) return null;`

This improves readability and keeps the logic focused.

#### 4. Simplified announcement/message logic
The original implementation used:
- state for the announcement index
- a helper function to build the message text

I changed this to derive the displayed values directly:

- `activeAnnouncement`
- `overlineText`
- `messageText`

This makes the data flow easier to understand and avoids unnecessary indirection.

#### 5. Reused close logic
The original code handled closing in more than one place. I replaced that with a shared `handleClose` function so the close behavior is defined once.

This improves maintainability and reduces duplication.

#### 6. Kept `super_large` as a dedicated layout
I kept `super_large` as a separate render path because it uses a different structure:
- header
- larger message layout
- dedicated dismiss action placement

I kept the other variants on a shared layout because they mainly differ in styling, not structure.

This keeps the component readable without over-abstracting it.

#### 7. Added accessibility improvements
I added or improved:
- `role="status"`
- `aria-live="polite"`
- `aria-atomic="true"`
- `type="button"` on dismiss buttons
- clearer `aria-label="Dismiss notification"`

For the icon-only close button, I wrapped the visible `✕` in:

`<span aria-hidden="true">✕</span>`

This keeps the accessible name tied to the button label rather than the visual symbol.

### `SnackBar.variants.ts`

#### 1. Added missing `content` support for `super_large`
The `SnackBarClasses` type includes a `content` key, but the original `super_large` variant did not define it.

I added it so the variant object is more complete and consistent.

#### 2. Added `dark` and `light` variants
`SnackBar.types.ts` allows:
- `default`
- `dark`
- `light`
- `super_large`
- `compact`

The original variants file only defined:
- `default`
- `super_large`
- `compact`

I added `dark` and `light` so the supported variant values are aligned with the type definition. This improves scalability and makes the component set more complete.

#### 3. Improved focus styles for keyboard accessibility
I updated the `close` classes to give the dismiss button visible focus states.

This helps keyboard users understand which control is focused and improves accessibility.

#### 4. Improved interactive target sizing
For icon-based dismiss buttons, I added classes such as:
- `inline-flex`
- `min-h-*`
- `min-w-*`
- `items-center`
- `justify-center`
- `leading-none`

These changes help keep the icon centered and make the dismiss action easier to target.

#### 5. Improved compact readability
I adjusted the compact variant styles to make the small dismiss button and supporting text more usable and easier to read.

## Why I Did Not Over-Abstract Further

I considered making the component more DRY by unifying everything into one render path or extracting more helpers, but I intentionally kept the structure practical for the size of the component.

For this refactor, I chose:
- one dedicated path for `super_large`
- one shared path for the other layout-compatible variants

This keeps the component easier to review and avoids unnecessary complexity.

I also chose not to introduce `useMemo`, `useCallback`, or additional component files because the current logic is small and inexpensive. In this case, readability and simplicity were more valuable than premature optimization.

## Accessibility Notes

This refactor improves accessibility by:
- announcing snackbar content through a polite live region
- improving the dismiss button semantics
- adding visible keyboard focus styles
- improving small interactive target sizes

These updates move the component closer to accessible UI best practices, especially for keyboard and screen-reader users.

## Performance Notes

This component does not perform expensive work, so I focused on practical performance improvements rather than micro-optimizations.

Examples:
- removed unnecessary state
- removed duplicate close logic
- simplified derived values
- kept rendering straightforward

I intentionally avoided premature optimization where it would add complexity without real benefit.

## Result

The refactor improves the component by making it:

- easier to read
- easier to maintain
- easier to extend with new variants
- more consistent with the existing type contract
- more accessible for keyboard and assistive technology users

At the same time, it keeps the solution practical for a production codebase and within the scope of the assignment.
