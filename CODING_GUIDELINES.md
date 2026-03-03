# Enterprise Coding Guidelines & Standards

## 1. File Structure
- **`/src/app`**: Next.js App Router pages and layouts. Keep logic here minimal; forward to services or components.
- **`/src/components`**: Reusable UI components.
  - `/ui`: Shadcn/Tailwind primitive components.
  - `/shared`: Cross-feature components (e.g., Layouts, Navbars).
  - `/features`: Feature-specific components (e.g., `DashboardWidget`, `FundCard`).
- **`/src/lib`**: Utility functions, formatting, and constants.
- **`/src/services`**: Business logic, API calls, and data transformations.
- **`/src/types`**: TypeScript type definitions and interfaces.

## 2. TypeScript
- Use strict mode.
- Avoid `any`. Use `unknown` if the type is truly unknown, or define a proper interface.
- Favor `interface` over `type` for object shapes to allow extending.
- Use explicit return types for functions, especially API handlers and shared utilities.

## 3. Styling (Tailwind + Shadcn)
- Use standard Tailwind utility classes.
- Extract complex, repeated class combinations into grouped constants using `cva` (class variance authority) or `cn` utility.
- Avoid custom CSS unless absolutely necessary. Rely on Tailwind's config file (`tailwind.config.ts`) for custom colors, fonts, and spacing.
- Ensure responsive design using `sm:`, `md:`, `lg:` prefixes.

## 4. Components
- Use React Server Components (RSC) by default.
- Use `"use client"` only when necessary (e.g., interactivity, hooks like `useState`, `useEffect`, event listeners).
- Keep components small and focused on a single responsibility.
- Use descriptive prop names.

## 5. API & Data Fetching
- Use Next.js Server Actions for mutations (form submissions).
- Use React Server Components for data fetching where possible, or `route.ts` API endpoints for client-side fetches.
- Always handle errors gracefully and return standardized API responses (e.g., `{ success: boolean, data?: any, error?: string }`).

## 6. Enterprise Aesthetics
- Follow the predefined color palette (branding colors).
- Ensure high contrast and accessibility (a11y) standards.
- Use loading skeletons instead of blank screens or simple spinners for better UX.

## 7. Version Control (Git)
- Meaningful commit messages: `<type>(<scope>): <subject>` (e.g., `feat(funds): add fund discovery page`).
- Small, focused commits.
