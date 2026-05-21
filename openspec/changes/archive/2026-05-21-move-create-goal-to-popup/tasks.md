## 1. UI Component Updates

- [x] 1.1 Identify the main Goal page component (where the list and form currently reside).
- [x] 1.2 Import `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`, and `DialogTrigger` from the `shadcn/ui` components directory.
- [x] 1.3 Add state management (`isOpen`, `setIsOpen`) to control the dialog visibility.
- [x] 1.4 Add an "Add goal" button at the top of the Goal page layout, wrapping it in `DialogTrigger` (or using it to trigger `setIsOpen(true)`).

## 2. Modal Integration

- [x] 2.1 Move the `CreateGoalForm` component out of the main page flow and into the `DialogContent`.
- [x] 2.2 Update `CreateGoalForm` to accept an `onSuccess` callback, or use an existing mechanism, to close the dialog (`setIsOpen(false)`) upon successful creation.

## 3. Layout Adjustments

- [x] 3.1 Verify that the goal list is positioned directly below the top header/button area and is immediately visible.
- [x] 3.2 Ensure the Goal page renders correctly without needing to scroll to see the list initially.
