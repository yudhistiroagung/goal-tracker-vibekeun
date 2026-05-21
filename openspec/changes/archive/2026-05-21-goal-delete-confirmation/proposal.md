## Why

Users currently can delete an existing goal with a single click, which often leads to accidental deletions. We need a popup modal confirmation to prevent these accidental actions and give users a chance to confirm or cancel the deletion.

## What Changes

- Add a confirmation dialog/modal that appears when a user clicks the delete button for a goal.
- The dialog will prompt the user to confirm the deletion.
- If confirmed, the goal is deleted. If cancelled, the dialog closes and the goal remains intact.

## Capabilities

### New Capabilities

- None

### Modified Capabilities

- `goal-management`: The delete action for a goal will now require an intermediate confirmation step via a modal dialog before executing the deletion.

## Impact

- **UI**: The goal page (or goal list/detail view) where the delete button resides.
- **Components**: Introduction of an AlertDialog or similar modal component from the UI library (e.g., shadcn/ui).
- **State Management**: Local state to manage the visibility of the delete confirmation modal and the currently selected goal to delete.
