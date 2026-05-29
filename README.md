# TaskFlow — Interactive Todo App

A browser-based task manager built with vanilla HTML, CSS, and JavaScript. Tasks persist across page refreshes via `localStorage`.

## Features

- Create tasks via the text input
- Mark tasks complete / incomplete with a checkbox
- Delete individual tasks
- Filter tasks: **All**, **Active**, **Completed**
- Clear all completed tasks at once
- State persisted in `localStorage` — survives page refresh

## Requirements

- Node.js ≥ 16 (only for the dev server)

## Install & Run

```bash
npm install
npm start
```

The app will be available at **http://localhost:8080**

## Playwright Compatibility

- Uses semantic selectors: `input[type='text']`, `button`, `ul`, `li`
- No framework-specific data attributes
- State persisted via `localStorage` (key: `taskflow_todos`)
- Runs on port `8080`

## Architecture

Pure vanilla stack — no build step, no bundler, no framework.

| File        | Role                          |
|-------------|-------------------------------|
| `index.html`| Shell & semantic markup       |
| `style.css` | All styles (CSS variables)    |
| `app.js`    | State management & rendering  |

State is a plain JSON array stored in `localStorage`. Each todo has `{ id, text, completed, createdAt }`. The render function is called after every mutation, keeping UI and data in sync.
