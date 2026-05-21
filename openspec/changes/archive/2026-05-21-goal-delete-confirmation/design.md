## Context

Currently, the goal page allows users to delete goals. However, doing so with a single click is error-prone, potentially leading to accidental deletion of goals. To improve the user experience and prevent accidental data loss, a confirmation step is required.

## Goals / Non-Goals

**Goals:**
- Provide a confirmation dialog when a user attempts to delete a goal.
- Ensure the goal is only deleted if the user explicitly confirms the action.
- Prevent accidental deletions.

**Non-Goals:**
- Implementing undo functionality (e.g., a "toast" with an undo button) after the deletion. This change strictly focuses on pre-deletion confirmation.
- Modifying other goal management features like creation or editing.

## Decisions

- **Use shadcn/ui AlertDialog Component**: We will use the existing `AlertDialog` component (or add it if not present) from our UI library (shadcn/ui) instead of a standard `window.confirm`. 
  - *Rationale*: It provides a consistent look and feel matching the rest of the application, and it is accessible out-of-the-box.
  - *Alternatives considered*: Native `window.confirm` (rejected due to poor UX and styling limitations) or a custom modal (rejected because we already have a standardized UI library).

- **Component Integration**: We will integrate the `AlertDialog` directly into the component that renders the delete button (e.g., `GoalCard` or `GoalListItem`).
  - *Rationale*: Keeps the state (whether the dialog is open or not) local to the component that needs it, avoiding unnecessary global state or prop drilling.

## Risks / Trade-offs

- **Risk**: The `AlertDialog` component might not be installed yet.
  - *Mitigation*: The implementation task will include checking and running `npx shadcn@latest add alert-dialog` if necessary.
- **Trade-off**: Adding a confirmation step adds friction to the deletion process.
  - *Mitigation*: This is intentional to prevent data loss. The dialog will be simple and quick to interact with.
