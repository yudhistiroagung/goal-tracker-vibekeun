## Why

The current layout of the Goal page places the "create goal" form at the top and the goal list underneath. This layout hides the list of goals and forces the user to scroll before they can see all the goals. Moving the "create goal" form to a separate screen or popup and replacing it with an "Add goal" button will improve the user experience by making the list immediately visible.

## What Changes

- Add an "Add goal" button at the top of the Goal page.
- Move the existing "create goal" form into a modal/popup (e.g., using `shadcn/ui` Dialog or Sheet) triggered by the "Add goal" button.
- Ensure the goal list is displayed prominently without requiring the user to scroll past the form.

## Capabilities

### New Capabilities
- `goal-creation-popup`: Introduce a modal/popup interface for creating goals.

### Modified Capabilities

## Impact

- **UI/UX**: The goal page layout will change. Users will interact with a modal/popup for creating goals instead of an inline form.
- **Codebase**: Changes to the goal page component, requiring a modal component and state management for its visibility.
