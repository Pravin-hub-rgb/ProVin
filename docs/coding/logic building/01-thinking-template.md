# The Thinking Template

Fill this in for **every** problem, before coding. It grows as you go.

## Level 1 (Phase 1)
1. **In my words:** what goes in, what comes out?
2. **One example** worked by hand.
3. **Steps** in plain English.

## Level 2 (Phases 2 and 3), add:
4. **Three examples:** normal, first, last.
5. **Edge cases:** empty? one item? duplicates? out of range?

## Level 3 (Phase 4), add:
6. **Rules table:** who or what, and what is allowed.
7. **What should happen with unknown input?**

## Level 4 (Phases 5 and 6), add:
8. **State:** what is the smallest thing I must remember?
9. **Derived:** what can I calculate from it?
10. **Events:** what can the user do, and how does state change?
11. **Break it:** how could this go wrong?

## When you are blank
- Do the task by hand with real values. Say what your eyes and fingers did.
- Solve a smaller version (2 items instead of 100).
- Solve one case only (employee first, admin later).
- Write the ugly two-step version. Shorten it afterwards.

## Words to code
| You say | Code idea |
|---|---|
| "do this for each" | loop, `map` |
| "keep only the ones that" | `filter` |
| "find the one that" | `find` |
| "where is it" | `findIndex` |
| "is there any / are all" | `some` / `every` |
| "add them up, count them" | `reduce` or a loop |
| "look up by name" | object or `Map` |

## After solving
Write one line: *the trick here was ...*. Then redo it from blank two days later.
