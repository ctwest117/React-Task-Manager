# TaskManager

TaskManager is a personal task board that displays to-dos as sticky notes. Home shows upcoming and high-priority work. Open the task board to search and manage all your tasks.

## Features

### Core

- Create, edit, delete, complete, and reopen tasks.
- Add a due date, priority, tags, and notes.
- Search by title, filter by tag, priority, or completion, and sort by creation date, due date, or priority.
- Keep tasks across refreshes using browser local storage.

### Stretch

- Preview the sticky-note card while creating or editing a task.
- Switch between light and dark themes and keep the setting across refreshes.
- See Due soon and Top priority lists on Home.

## Tech stack

React, React Router, Vite, Tailwind CSS, Vitest, and React Testing Library. React Context and a reducer manage shared task state.

## Setup

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create a production build.

## Running tests

```sh
npm test
```

Use `npm run test:watch` to rerun tests while editing.

## Manual test checklist

| Feature              | Steps                                                                      | Expected result                                                        | Pass?   |
| -------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------- |
| Create and edit      | Create a task with a name and due date, then edit its name from the board  | The card appears and shows the updated name after saving               | Pending |
| Form validation      | Submit without a task name, then submit with a name but without a due date | The browser blocks each submission and identifies the missing field    | Pending |
| Completion filter    | Complete a task and select Completed only                                  | The completed task appears in the filtered list and offers Reopen      | Pending |
| Refresh and deletion | Create a task, refresh, delete it, and refresh again                       | The task survives the first refresh and stays deleted after the second | Pending |
| Unknown route        | Visit `/does-not-exist` and select Open task board                         | The 404 page appears and the link returns to the board                 | Pending |
| Browser console      | Open Home, create a task, and refresh with DevTools open                   | No unexpected browser console errors appear                            | Pending |

## AI use

I used Codex for targeted UI suggestions, test debugging, and documentation. See the [AI use log](AI_USE_LOG.md). (It also made both md files entirely on its own)

## Screenshot or live demo

<!-- Add a task board screenshot or a deployed app link before submission. -->

https://codystaskmanager.netlify.app/
