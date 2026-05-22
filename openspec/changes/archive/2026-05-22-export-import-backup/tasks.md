## 1. Store Updates

- [x] 1.1 Update `TrackerState` interface in `src/store/useTrackerStore.ts` to include `importData: (data: { goals: Goal[], tasks: Task[] }) => void`.
- [x] 1.2 Implement `importData` in the Zustand store to replace `goals` and `tasks` with the provided data.
- [x] 1.3 Create a Zod schema in a new utility file (e.g., `src/utils/backupSchema.ts`) to validate the structure of imported backup files (array of goals and array of tasks with correct types).

## 2. Settings Page UI

- [x] 2.1 Identify or create the Settings page component (`src/routes/settings.lazy.tsx` or similar).
- [x] 2.2 Add a new "Data Backup" section card to the Settings page.
- [x] 2.3 Implement the "Export Backup" button that triggers a download of a JSON file containing the current `goals` and `tasks` from the store.

## 3. Import Functionality & Validation

- [x] 3.1 Implement a hidden file input element triggered by an "Import Backup" button on the Settings page.
- [x] 3.2 Add a file reader utility to parse the uploaded JSON file.
- [x] 3.3 Validate the parsed JSON against the Zod schema. Show an error toast/message if validation fails.

## 4. Import Confirmation Flow

- [x] 4.1 Wrap the "Import Backup" action with an `AlertDialog` from `shadcn/ui` to warn the user about data overwrite.
- [x] 4.2 Connect the confirmation action of the dialog to the store's `importData` method.
- [x] 4.3 Test the full flow: export data, clear data/make changes, import data, and verify the app state is restored.