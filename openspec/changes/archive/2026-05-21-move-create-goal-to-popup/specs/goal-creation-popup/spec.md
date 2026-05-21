## ADDED Requirements

### Requirement: Modal based goal creation
The system SHALL present the goal creation form within a modal dialog rather than inline on the page.

#### Scenario: Opening the creation modal
- **WHEN** the user clicks the "Add goal" button on the Goal page
- **THEN** the goal creation modal dialog appears

#### Scenario: Closing the creation modal on success
- **WHEN** the user successfully submits the goal creation form inside the modal
- **THEN** the modal dialog closes automatically

#### Scenario: Goal list visibility
- **WHEN** the user visits the Goal page
- **THEN** the goal list is immediately visible below the "Add goal" button without requiring scrolling to bypass the creation form
