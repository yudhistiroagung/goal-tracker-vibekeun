## Why

Currently, the application stores data locally using Zustand persistence (likely in localStorage or similar). If a user clears their browser data or switches devices, their tracking data is lost. Adding an export/import backup feature allows users to safely backup their goals, tasks, and analytics data, and restore it later or on another device, ensuring data safety and portability.

## What Changes

- Add a new "Data Backup" or "Export/Import" section on the Settings page.
- Add an "Export Backup" button that downloads a JSON file containing the user's current data state.
- Add an "Import Backup" button that allows users to upload a JSON backup file to restore their data.
- Ensure the application state updates properly after a successful import.
- Validate the imported JSON file to prevent corrupted data from breaking the application.

## Capabilities

### New Capabilities
- `data-backup`: Introduce functionality to export the current application state to a JSON file and import a JSON file to restore the application state.

### Modified Capabilities

## Impact

- **UI/UX**: The Settings page will include new buttons and potentially a file picker for the import functionality.
- **Codebase**: The Zustand store will need methods to export its full state and to safely overwrite its state from an imported object. A new component will be added to the Settings page.
- **Data Validation**: We will need a schema (e.g., using Zod) to validate the imported JSON structure.