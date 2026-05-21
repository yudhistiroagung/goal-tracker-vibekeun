## Context

Currently, the pending task list component defaults the task rating to 3 and enables the "Mark Complete" button immediately. This leads to accidental submissions without deliberate rating. The goal is to enforce an explicit rating selection before allowing submission.

## Goals / Non-Goals

**Goals:**
- Ensure the "Mark Complete" button is disabled until a user interacts with the rating input.
- Provide a clear UI state indicating the button is disabled.
- Prevent accidental submissions with a default rating.

**Non-Goals:**
- Changing the backend rating logic or schema.
- Adding complex validation beyond requiring an explicit rating selection.

## Decisions

1. **State Management for Rating**:
   - Introduce or modify the component state tracking the rating. Initially, it should be `null` or `undefined` (or a specific "unrated" state) instead of defaulting to `3`.
   - *Alternative Considered*: Keeping the default as 3 but adding an `hasRated` boolean flag. *Decision*: Setting the initial rating to null/undefined is cleaner and inherently represents the absence of a rating.

2. **Button Disabled State**:
   - The "Mark Complete" button's `disabled` prop will be driven by the presence of a valid rating. E.g., `disabled={!rating}`.
   - Using standard UI disabled styles (opacity, unclickable).

## Risks / Trade-offs

- **Risk**: Existing automated tests might rely on the default rating of 3.
  - **Mitigation**: Update tests to explicitly set a rating before clicking the "Mark Complete" button.
