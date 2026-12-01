# Design: Internal financial-records app: dashboard, searchable table, sort, drill-down, pagination vs virtualization, URL vs server vs component state

Day 12 · asked at Microsoft. Spend 45 minutes, out loud. Draw the diagram in `diagrams/day-12-financial-dashboard.excalidraw` (VS Code Excalidraw extension) or on paper and add a photo.

## 1. Requirements (5 min)

- Functional: what the user can do
- Non-functional: scale, latency, devices, offline, accessibility, i18n
- Out of scope:

## 2. Architecture (10 min)

Components and what talks to what. Server vs client components, where state lives.

## 3. Data model and state (10 min)

- Entities and their shapes
- Client state vs server state vs URL state
- Caching and normalization

## 4. API / interface (5 min)

- Endpoints or GraphQL queries, pagination style (cursor vs offset)
- Transport: REST, WebSocket, SSE
- Component props for the key components

## 5. Optimizations (10 min)

- Performance: virtualization, code splitting, prefetching, image strategy, Core Web Vitals
- Reliability: retries with backoff, optimistic updates and rollback, offline
- Accessibility: keyboard, focus, live regions
- Security: XSS, auth tokens, CSP

## 6. Trade-offs I'd mention (5 min)

-

## After the session

- What I missed:
- Rating (1–5):
