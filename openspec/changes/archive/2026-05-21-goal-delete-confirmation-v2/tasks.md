## 1. Setup

- [x] 1.1 Check if shadcn/ui `AlertDialog` component is installed. If not, run `npx shadcn@latest add alert-dialog` or equivalent command to add it to the project.

## 2. Core Implementation

- [x] 2.1 Locate the goal deletion component (e.g., in `src/features/goals/components/`).
- [x] 2.2 Import the `AlertDialog` components (`AlertDialog`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogContent`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogHeader`, `AlertDialogTitle`, `AlertDialogTrigger`) into the component containing the delete button.
- [x] 2.3 Wrap the existing delete button or replace its `onClick` handler to open the `AlertDialog` instead of immediately deleting the goal.
- [x] 2.4 Implement the confirmation logic: The "Continue/Delete" action within the `AlertDialog` should trigger the actual deletion of the goal.
- [x] 2.5 Ensure the modal closes properly upon both confirmation and cancellation.

## 3. Verification

- [x] 3.1 Test the goal deletion flow manually in the browser to ensure the modal appears when the delete button is clicked.
- [x] 3.2 Verify that clicking "Cancel" dismisses the modal without deleting the goal.
- [x] 3.3 Verify that clicking the confirmation action successfully deletes the goal.
