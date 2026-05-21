# Goal Management

## Purpose
Define the requirements for creating and managing user goal templates.

## Requirements

### Requirement: User can create a goal template
The system SHALL allow users to create a goal template containing a name, frequency (daily, weekly, monthly, one-time), and a target date (day and hours).

#### Scenario: Successful goal creation
- **WHEN** user submits the goal creation form with valid name, frequency, and target date
- **THEN** the system saves the new goal template to the store

#### Scenario: Validation failure on goal creation
- **WHEN** user submits the goal creation form with missing name
- **THEN** the system shows a validation error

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