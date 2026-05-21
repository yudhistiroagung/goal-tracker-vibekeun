## 1. UI State Management

- [x] 1.1 Update the pending task list component to initialize the rating state as null/undefined instead of 3.
- [x] 1.2 Modify the rating selector to correctly update this new state when a user selects a score.

## 2. Button State Updates

- [x] 2.1 Update the "Mark Complete" button to be disabled (`disabled={!rating}`) when no rating is selected.
- [x] 2.2 Ensure the button becomes enabled when a valid rating (1-5) is selected.

## 3. Testing and Verification

- [x] 3.1 Verify that tasks cannot be marked complete without a rating.
- [x] 3.2 Update any relevant unit or component tests to reflect the new explicit rating requirement.