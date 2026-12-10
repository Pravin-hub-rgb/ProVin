# Phase 4: Rules, Roles and States (template level 3)

Draw the rules as a table before coding.

1. Ticket price by age and weekday (invent the table)
2. Traffic light: given a colour, return the next
3. Order status: placed → packed → shipped → delivered; cancel only before shipped
4. Can this user edit this post? (author or admin)
5. Which menu items does each role see?
6. Password checker returning **all** failed rules
7. Login that locks after 3 wrong tries, and resets on success
8. Vending machine: insert coins, pick item, give change
9. **Board moves, from blank.** `allowedMoves(role, status)`:
   - Columns: todo, in_progress, in_review, done
   - Employee: one step back or forward, never into done
   - Admin: any column except the current one
   - Unknown role: nothing
10. Solve 9 again using a lookup table instead of index maths
11. Add a "manager" role who can approve (in_review → done) but cannot reopen
12. Add a "blocked" status reachable from in_progress only. Which solution was easier to change?

> Open question for 9: may an employee move a task out of done? The neighbour logic allows done → in_review. Decide and write a test for it.

Note: in the learner's real app, My Board is employee-only. The admin case here is practice.

**Checkpoint:** 3 and 9 from blank.
