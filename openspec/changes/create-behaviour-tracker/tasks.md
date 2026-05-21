## 1. Setup & Architecture

- [ ] 1.1 Configure Zustand store for goals, tasks, and analytics with persistence middleware
- [ ] 1.2 Setup base routes using TanStack Router for Dashboard, Goals, and Settings
- [ ] 1.3 Create a responsive layout wrapper switching between bottom navigation and desktop sidebar

## 2. Goal Management

- [ ] 2.1 Build the Goal creation form using React Hook Form, Zod, and shadcn/ui
- [ ] 2.2 Implement goal listing component to display created goals
- [ ] 2.3 Integrate form submission with Zustand store to persist new goals

## 3. Task Generation & Tracking

- [ ] 3.1 Implement a utility function to generate pending tasks from active goals based on frequency
- [ ] 3.2 Add a `useEffect` hook in the root layout to trigger task generation on app load
- [ ] 3.3 Create a Task List component to display pending tasks
- [ ] 3.4 Build a score input component (1-5 rating) for task completion
- [ ] 3.5 Implement task completion logic to update the store and record the score

## 4. Dashboard & Analytics

- [ ] 4.1 Create summary cards to display total completed tasks and average scores
- [ ] 4.2 Integrate `recharts` to build a trend graph for task scores over time
- [ ] 4.3 Assemble the Dashboard view combining summary cards and charts

## 5. UI Polish & Testing

- [ ] 5.1 Ensure mobile view has functional bottom tabs for easy navigation
- [ ] 5.2 Ensure desktop view utilizes the sidebar efficiently
- [ ] 5.3 Review UI components for simple and clean design matching shadcn standards
- [ ] 5.4 Test goal creation, task generation, and scoring flow
