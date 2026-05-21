## Why

Users need a simple and intuitive way to set personal goals and track their progress over time. This behaviour tracker app solves the problem of goal management by allowing users to define templates for goals (daily, weekly, monthly, or one-time) and automatically generating actionable tasks. The immediate feedback through self-scoring and visual dashboard statistics will help users build positive habits.

## What Changes

- Introduce a goal creation system that acts as a template with configurable frequency and target dates.
- Introduce an automated task generation engine based on user-defined goals.
- Introduce a task completion system where users can score their achievement (1-5).
- Build a responsive dashboard displaying statistics (graphs, numbers) to visualize progress.
- Implement a responsive UI (mobile-friendly with bottom tab navigation, dashboard-style on desktop) focusing on a clean and simple design.

## Capabilities

### New Capabilities
- `goal-management`: Handles the creation, reading, updating, and deleting of goals with configurable name, frequency, and target date.
- `task-generation-and-tracking`: Automatically generates tasks from goals and handles task completion with user achievement scoring (1-5).
- `dashboard-analytics`: Calculates and visualizes user progress through graphs and numbers based on task scores.
- `responsive-navigation`: Manages the application navigation structure, ensuring a mobile-first bottom tab layout and desktop dashboard layout.

### Modified Capabilities
- 

## Impact

- **New UI Components**: Goal creation forms, task list items, score input components, dashboard charts, and responsive navigation layouts.
- **State Management**: Will require a robust state management approach (Zustand/React Query) to track goals, generated tasks, and analytics data.
- **Data Persistence**: Requires local or remote storage to persist user goals and task completion scores.
