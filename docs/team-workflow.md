# Team Workflow & UI Rules

1. **Priorities & Defaults:** Supported priorities are `Low`, `Medium`, and `High`. New tasks default to `Medium` priority and `Todo` status unless chosen otherwise.
2. **High-Priority Completion Rule:** A task with `High` priority cannot be marked `Done` unless it has a non-empty completion/blocker note (at least 10 characters). Show a clear inline validation message if blocked.
3. **Persistence & Filtering:** Persist tasks in `localStorage` under key `sprint_tasks_v1`. Support filtering by status (`All`, `Todo`, `In Progress`, `Done`) and priority (`All`, `Low`, `Medium`, `High`).
4. **Styling & Dependencies:** Use CSS custom properties from `src/styles/tokens.css` rather than hardcoding hex colors in components. Do not install extra npm packages.
5. **Accessibility:** Keep `<label>` elements paired with inputs via `htmlFor`/`id` and use clear button labels.
