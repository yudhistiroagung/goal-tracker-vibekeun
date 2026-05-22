## Context

The application currently relies on Zustand with local storage persistence to manage user data (goals, tasks, etc.). This setup means that the user's progress is tied strictly to their current browser. To protect users against data loss and allow them to transfer data across devices, we need to implement a mechanism to export the entire state into a downloadable file and a way to restore that state from a file.

## Goals / Non-Goals

**Goals:**
- Provide a simple UI on the Settings page to export data as a JSON file.
- Provide a file input UI to select and import a JSON backup.
- Validate imported data to ensure it matches the expected Zustand state schema.
- Update the application state correctly when a valid backup is imported.

**Non-Goals:**
- Cloud synchronization or automated backups (this is strictly a manual file-based approach).
- Exporting in formats other than JSON (e.g., CSV, XML).
- Merging data (importing will fully overwrite the current state).

## Decisions

- **Data Format**: JSON.
  - *Rationale*: Zustand state serializes naturally to JSON, making it straightforward to export and import.
- **Validation Library**: Zod.
  - *Rationale*: The project already uses Zod for form validation. We can reuse it to validate the structure of the imported JSON file before overwriting the store to prevent app crashes from malformed data.
- **Import Strategy**: Full Overwrite.
  - *Rationale*: Merging goals and tasks can lead to complex conflict resolution (e.g., matching IDs, duplicate tasks). Overwriting is simple, predictable, and meets the primary "backup/restore" requirement.
- **State Management**: Zustand `setState`.
  - *Rationale*: We will add an `importData` action to the Zustand store that directly calls `set()` with the parsed JSON, which will then automatically persist to localStorage via the existing persistence middleware.

## Risks / Trade-offs

- **Risk:** User accidentally overwrites their current data with an old backup.
  - **Mitigation:** Display a confirmation dialog (e.g., using `shadcn/ui` AlertDialog) warning the user that their current data will be permanently overwritten before proceeding with the import.
- **Risk:** Malformed or malicious JSON file causes the app to crash.
  - **Mitigation:** Strict schema validation using Zod on the imported data before applying it to the store. If validation fails, display an error toast/message.