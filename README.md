# React + Vite Enterprise Template

A modern, highly opinionated, and scalable base template for building React web applications. This template is designed with developer experience (DX) and enterprise-grade performance in mind.

## 🚀 Tech Stack

- **Core**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite](https://vitejs.dev/)
- **Package Manager**: [Bun](https://bun.sh/)
- **Routing**: [TanStack Router](https://tanstack.com/router/latest) (Type-safe file-based routing)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **State Management**:
  - Client State: [Zustand](https://github.com/pmndrs/zustand)
  - Server State/Caching: [TanStack Query](https://tanstack.com/query/latest) (React Query)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Testing**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/)
- **Code Quality**: [Biome.js](https://biomejs.dev/) (Formatting & Linting) + [Husky](https://typicode.github.io/husky/) & [lint-staged](https://github.com/lint-staged/lint-staged) (Pre-commit hooks)

---

## 📦 Getting Started

### Prerequisites
Make sure you have [Bun](https://bun.sh/) installed on your machine.

### Installation

1. Clone or copy this template.
2. Install the dependencies:
   ```bash
   bun install
   ```

### Development

To start the local development server:
```bash
bun run dev
```
This will start Vite on `http://localhost:5173/`.

---

## 🛠️ Available Scripts

| Command | Description |
| :--- | :--- |
| `bun run dev` | Starts the Vite development server. |
| `bun run build` | Compiles TypeScript and builds the app for production. |
| `bun run preview` | Boots up a local server to preview the production build. |
| `bun run lint` | Runs Biome to check for linting errors. |
| `bun run format` | Runs Biome to automatically format code and organize imports. |
| `bun run test` | Runs the Vitest test suite. |
| `bun run test:ui` | Runs the Vitest test suite with a UI dashboard. |
| `bun run test:coverage` | Runs tests and generates a coverage report. |

---

## 📂 Project Structure

This project uses a **Feature-Based Architecture**. Instead of grouping files by their type (e.g., all hooks together, all components together), files are grouped by their domain/feature. This keeps the codebase highly scalable and maintainable.

```text
src/
├── assets/           # Static assets (images, fonts, global CSS)
├── components/       # Shared, global UI components (shadcn/ui lives in components/ui/)
├── config/           # Global configuration (e.g., environment variables, constants)
├── features/         # 🌟 Feature-based modules (keeps domain-related code together)
│   └── example/      # An example feature domain
│       ├── api/      # Feature-specific API requests & React Query hooks
│       ├── components# Feature-specific UI components
│       ├── schemas/  # Feature-specific Zod schemas
│       └── utils/    # Feature-specific utility functions
├── hooks/            # Global shared React hooks
├── lib/              # Third-party library configurations (e.g., tailwind `cn` utility)
├── routes/           # TanStack Router file-based route definitions (pages)
├── store/            # Global state management (Zustand slices)
├── test/             # Global test setup files
├── types/            # Global TypeScript type definitions
└── utils/            # Pure utility helper functions
```

### 🧠 Architectural Guidelines

1. **Features Directory (`src/features/*`)**:
   Whenever you are building a new part of the application (e.g., Authentication, Dashboard, User Profile), create a new folder inside `features/`. Keep everything strictly related to that feature inside its folder.
   
2. **Global vs Feature**:
   If a component, hook, or utility is used across *multiple* features, it belongs in the global `src/components/`, `src/hooks/`, or `src/utils/` folders. Otherwise, keep it inside the specific `feature/` folder.

3. **Routing (`src/routes/*`)**:
   We use TanStack Router for file-based routing. The `routes/` directory acts purely as the glue that ties feature components to specific URLs. Avoid putting complex business logic in the route files; instead, import your feature components here.
   - Run `bun run dev` or `bun run build` to auto-generate the `routeTree.gen.ts` file whenever you add/modify routes.

4. **Code Quality**:
   This project enforces code quality through Git Hooks. When you attempt to commit, `lint-staged` will automatically run Biome to format and lint your staged files. If there are errors, the commit will be blocked until they are resolved.

---

## 🎨 UI Components

This project is pre-configured with **shadcn/ui**.

To add a new component from shadcn/ui, run:
```bash
bunx shadcn@latest add <component-name>
```
*Example:* `bunx shadcn@latest add dialog`

The component will automatically be added to `src/components/ui/` and is ready to use.