# Phase 3: Positions and Neighbours (template level 2)

## One row
1. Item after the given one, or `null` at the end
2. Item before it, or `null` at the start
3. Both neighbours, skipping missing ones. Index 0 of 4 → [1]
4. All positions except mine. Index 2 of 4 → [0, 1, 3]
5. Positions within 2 steps, excluding mine
6. Next and previous with wrap-around (carousel)
7. Rotate a list right by k: [1,2,3,4], 1 → [4,1,2,3]

## Windows and pages
8. Page 2 of a list, 3 per page
9. Total number of pages
10. Four items, show three at a time, "next" slides by one with wrap-around
11. Page buttons: current page plus one on each side, inside bounds

## Pairs
12. Is the list sorted?
13. Longest run of the same value: "aabbbc" → 3
14. Two numbers that add to a target

## Grids
15. Print a 3x3 grid with coordinates
16. Up, down, left, right neighbours of a cell, inside bounds
17. Does any row, column or diagonal of a 3x3 board match?
18. Seat map: find k free seats side by side in a row

**Checkpoint:** 10 and 16 from blank.
