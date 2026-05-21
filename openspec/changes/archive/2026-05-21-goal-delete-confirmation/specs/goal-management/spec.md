## ADDED Requirements

### Requirement: User must confirm before deleting a goal
The system SHALL require the user to explicitly confirm their intent to delete a goal via a modal dialog before the goal is actually removed from the system.

#### Scenario: User confirms goal deletion
- **WHEN** user clicks the "Delete" button on a goal
- **THEN** the system shows a confirmation modal dialog
- **WHEN** the user clicks "Confirm" or "Delete" in the modal
- **THEN** the system deletes the goal and closes the modal

#### Scenario: User cancels goal deletion
- **WHEN** user clicks the "Delete" button on a goal
- **THEN** the system shows a confirmation modal dialog
- **WHEN** the user clicks "Cancel" in the modal or dismisses it
- **THEN** the system closes the modal and the goal remains unchanged
