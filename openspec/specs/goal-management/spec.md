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