# KELI JEANS — Code Rules & Conventions

## Project

React 18 + TypeScript + Vite + Tailwind CSS e-commerce for the Bosnian market.
All UI text is in **Bosnian** language.

## Architecture

- `src/components/` — reusable UI components
- `src/pages/` — route-level page components
- `src/hooks/` — custom React hooks (`use` prefix)
- `src/context/` — React context providers
- Components use **named exports** (not default)
- Pages are lazy-loaded via `React.lazy()` in App.tsx

## TypeScript

- Strict mode enabled (`strict: true`, `noUnusedLocals`, `noUnusedParameters`)
- Use explicit types for props interfaces — define above component
- Prefer `interface` over `type` for component props
- No `any` — use proper types or `unknown`
- Don't import `React` — JSX transform handles it (react-jsx)
- Remove unused imports immediately

## React

- Functional components only — no class components (except ErrorBoundary)
- Use `useState`, `useEffect`, `useCallback`, `useMemo`, `useRef` appropriately
- Memoize expensive computations and callbacks where it matters
- Don't define components inside other components — extract to module level or separate file
- Event handlers: `handle` prefix for component-level, `on` prefix for callback props
- Cleanup effects: always return cleanup for subscriptions, observers, timers

## Styling (Tailwind CSS)

- Brand palette:
  - `#0F0F10` — primary dark (text, buttons)
  - `#D90429` — accent red (sale badges, errors, urgency)
  - `#7A7A7A` — secondary gray (descriptions)
  - `#B0B0B0` — light gray (placeholders, muted)
  - `#E5E5E5` — borders
  - `#F5F5F5` / `#F9F9F9` — light backgrounds
- Typography: uppercase + tracking for labels, `font-light` for body text
- No inline `style={}` — use Tailwind classes
- Use responsive prefixes: `md:`, `lg:`, `xl:`
- Animations: use Tailwind's `transition-*` and custom keyframes in tailwind.config.js

## Imports

- Group imports: React → third-party → components → hooks → context → types
- Use `.tsx` extension in import paths (Vite config allows it)
- No circular imports

## File Naming

- Components: PascalCase (`ProductCard.tsx`)
- Hooks: camelCase with `use` prefix (`useFocusTrap.ts`)
- Context: PascalCase with `Context` suffix (`CartContext.tsx`)
- Pages: PascalCase with `Page` suffix (`ShopPage.tsx`)

## Performance

- Lazy-load pages with `React.lazy()` + `Suspense`
- Use `loading="lazy"` on all images
- Don't create new objects/arrays in render — extract to constants or useMemo
- Use `useCallback` for handlers passed as props to child components

## Accessibility

- All interactive elements must have visible focus states
- Images: meaningful `alt` text
- Buttons: `aria-label` when no visible text
- Modals: `role="dialog"`, `aria-modal="true"`, `aria-label`
- Use focus trapping in modals (`useFocusTrap` hook)

## Don'ts

- Don't use `console.log` in production code (only in ErrorBoundary)
- Don't use `// eslint-disable` comments
- Don't use `!important` in Tailwind
- Don't hardcode URLs — use route constants or Link component
- Don't nest ternaries more than 2 levels deep
