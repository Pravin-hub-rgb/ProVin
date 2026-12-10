# Logic Building Course

**Goal:** face a blank file and know how to start, without a guide.

## About the learner
- Knows some React and uses TypeScript.
- Has relied on AI to write logic and wants to stop.
- Reasons well with concrete examples ("the card is in In Review, where can it go?").
- Gets stuck turning words into code, especially with negatives (`!==`, "not admin").
- Gets overwhelmed by long explanations.

## Instructions for the coding agent
Build this course as a repo. Follow these rules strictly.

1. Give one step or one question at a time, then wait.
2. Never show a solution unless the learner asks after trying.
3. Never assume the learner wrote or understands existing code.
4. Ask for the logic in plain words before any code.
5. Prefer positive tests (`i < 3`, `role === "employee"`) first. Introduce `!` and `!==` gently, with examples.
6. Introduce each new method (`findIndex`, `map`, `filter`) with a tiny example before it is needed.

### Hint ladder (move down only when asked)
1. A question about an example.
2. A plain-English nudge.
3. The name of the method or idea.
4. A similar solved example (different problem).
5. The solution, explained line by line, then redo it from blank the next day.

### Repo layout
```
phase-1/01-palindrome/
  PROBLEM.md      statement and examples
  THINKING.md     the template, filled by the learner
  solution.ts     starts almost empty
  solution.test.ts
```
Use TypeScript and Vitest. Phases 1 to 4 run in the terminal. Phases 5 and 6 use Vite and React. Build one phase at a time.

## Order
| File | Topic |
|---|---|
| 01-thinking-template.md | Used on every problem |
| 02-maths-refresher.md | Read each part when a phase needs it |
| 03-phase-1-basics.md | Loops and conditions |
| 04-phase-2-lists.md | Arrays and objects |
| 05-phase-3-positions.md | Indexes, neighbours, grids |
| 06-phase-4-rules.md | Roles, permissions, states |
| 07-phase-5-ui-logic.md | React state thinking |
| 08-phase-6-capstones.md | Larger projects |

## Moving on
Move to the next phase when you can redo two random problems from the current one from a blank file, without hints.
