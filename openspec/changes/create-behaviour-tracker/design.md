## Context

The user requires a behaviour tracker application to set goals and track habits. The current state is an empty React + Vite enterprise template. The system needs to support goal definition (frequency, target date) and automatically generate tasks for the user to complete and score (1-5). A mobile-friendly UI with bottom navigation and a desktop dashboard layout are required. The state management and data persistence are the main architectural concerns.

## Goals / Non-Goals

**Goals:**
- Provide a robust state management solution to handle the generation of tasks from defined goals.
- Establish a responsive design system with bottom tabs for mobile and a side-navigation/dashboard layout for desktop.
- Implement visual charting components for dashboard statistics.
- Allow users to rate their tasks with a 1-5 score.

**Non-Goals:**
- Authentication and multi-user synchronization (unless explicitly required, we'll focus on local-first or simple persistence for now).
- Advanced gamification features like badges or social sharing.
- Push notifications or background task generation.

## Decisions

1. **State Management & Persistence:**
   - *Decision:* Use `Zustand` with `persist` middleware for state management and local storage persistence.
   - *Rationale:* Zustand is already part of the template stack. For a client-side behaviour tracker without a backend requirement in the prompt, local persistence is the simplest and most effective way to store user goals and tasks.
   - *Alternative:* React Query + a Backend (e.g., Supabase). Rejected to keep the implementation simple and purely frontend as no backend details were provided.

2. **Task Generation Engine:**
   - *Decision:* A utility function that runs on app load (or within a React `useEffect` at the root layout) to check existing goals and generate pending tasks for the current day/week/month if they don't already exist.
   - *Rationale:* Ensures tasks are created just-in-time when the user opens the app, rather than needing a cron job or background service.

3. **UI Components & Charts:**
   - *Decision:* Use `shadcn/ui` for forms, buttons, and basic layout. Use `recharts` for the dashboard graphs.
   - *Rationale:* `shadcn/ui` is already in the stack and provides a clean, simple UI. `recharts` is a standard, easy-to-use charting library in the React ecosystem.
   - *Alternative:* Chart.js or D3. Recharts is more React-native and easier to implement quickly.

4. **Responsive Layout Strategy:**
   - *Decision:* A unified layout component that uses media queries (via Tailwind's `md:` or `lg:` prefixes) to switch between a bottom tab bar on small screens and a sidebar/dashboard view on larger screens.
   - *Rationale:* Matches the requirement of "mobile app friendly using bottom tab navigation and dashboard like design on desktop".

## Risks / Trade-offs

- **[Risk] Task generation on client side might miss periods if the app is not opened.**
  - *Mitigation:* The generation logic must calculate tasks retroactively based on the last opened date and the goal frequency, ensuring no gaps in the tracker.
- **[Risk] Local storage limit.**
  - *Mitigation:* Text data for tasks and goals is small. For a personal tracker, local storage is sufficient for a long time. If it grows, we can implement an export/import feature or migrate to IndexedDB later.

## Migration Plan

Not applicable as this is a new application.

## Open Questions

- Should we include a feature to export/import data to prevent data loss if the browser clears local storage?
- Are there specific types of graphs required for the dashboard (e.g., bar chart vs line chart)? (Will default to a bar chart for daily scores and a line chart for trend analysis).
