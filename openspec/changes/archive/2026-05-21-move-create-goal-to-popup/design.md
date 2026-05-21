## Context

The Goal page currently displays the goal creation form inline at the top of the page, which pushes the goal list out of view. We want to convert this inline form into a popup or modal dialog triggered by an "Add goal" button to improve the user experience.

## Goals / Non-Goals

**Goals:**
- Improve visibility of the goal list on the Goal page.
- Implement a modal dialog for the goal creation form using `shadcn/ui`.
- Add an "Add goal" button to trigger the modal dialog.

**Non-Goals:**
- Modifying the underlying data model or API for creating goals.
- Changing how the goal list is fetched or displayed (other than its position relative to the form).

## Decisions

- **Use `shadcn/ui` Dialog**: The project uses `shadcn/ui`. We will use the `Dialog` component to house the create goal form as a centered popup.
- **Component Restructuring**: We will wrap the existing goal creation form component within the `Dialog` structure and place the "Add goal" button at the top of the page.

## Risks / Trade-offs

- **Risk:** State management for the dialog closing after submission.
  - **Mitigation:** Ensure the form submission handler correctly updates the dialog's open state (using a controlled `open` state via `useState`) upon successful goal creation.
