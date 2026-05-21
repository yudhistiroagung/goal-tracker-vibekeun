## 1. Setup & Architecture

- [x] 1.1 Configure Zustand store for goals, tasks, and analytics with persistence middleware
- [x] 1.2 Setup base routes using TanStack Router for Dashboard, Goals, and Settings
- [x] 1.3 Create a responsive layout wrapper switching between bottom navigation and desktop sidebar

## 2. Goal Management

- [x] 2.1 Build the Goal creation form using React Hook Form, Zod, and shadcn/ui
- [x] 2.2 Implement goal listing component to display created goals
- [x] 2.3 Integrate form submission with Zustand store to persist new goals

## 3. Task Generation & Tracking

- [x] 3.1 Implement a utility function to generate pending tasks from active goals based on frequency
- [x] 3.2 Add a `useEffect` hook in the root layout to trigger task generation on app load
- [x] 3.3 Create a Task List component to display pending tasks
- [x] 3.4 Build a score input component (1-5 rating) for task completion
- [x] 3.5 Implement task completion logic to update the store and record the score

## 4. Dashboard & Analytics

- [x] 4.1 Create summary cards to display total completed tasks and average scores
- [x] 4.2 Integrate `recharts` to build a trend graph for task scores over time
- [x] 4.3 Assemble the Dashboard view combining summary cards and charts

## 5. UI Polish & Testing

- [x] 5.1 Ensure mobile view has functional bottom tabs for easy navigation
- [x] 5.2 Ensure desktop view utilizes the sidebar efficiently
- [x] 5.3 Review UI components for simple and clean design matching shadcn standards
- [x] 5.4 Test goal creation, task generation, and scoring flow
