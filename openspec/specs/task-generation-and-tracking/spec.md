# Task Generation and Tracking

## Purpose
Define the requirements for automatic task generation from goal templates and user task completion.

## Requirements

### Requirement: Automatic task generation
The system SHALL automatically generate tasks from user goal templates based on their frequency and target dates.

#### Scenario: Generating daily tasks
- **WHEN** the application initializes and there is a daily goal template without a task for the current day
- **THEN** the system generates a new pending task for that goal for the current day

### Requirement: User can complete and score tasks
The system SHALL allow users to mark a task as complete and provide an achievement score from 1 to 5. The completion action MUST be disabled until the user explicitly selects a score.

#### Scenario: Task completion button disabled without score
- **WHEN** user selects a pending task but has not yet assigned a score
- **THEN** the button to mark the task complete is disabled

#### Scenario: Task completion with score
- **WHEN** user selects a pending task, assigns a score of 4, and marks it complete
- **THEN** the task status is updated to complete and the score is saved in the task record