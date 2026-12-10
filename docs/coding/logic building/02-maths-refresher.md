# Maths Refresher

## Index and length
4 items have indexes 0, 1, 2, 3. Last index = `length - 1`.
Valid index: `i >= 0 && i < length`.
Practice: for length 7, which of -1, 0, 6, 7 are valid?

## Off-by-one
From 2 to 5 inclusive is `5 - 2 + 1 = 4` numbers.
Practice: how many from 10 to 20?

## Remainder (`%`)
`7 % 3` is 1. Even number: `n % 2 === 0`.
Wrap forward: `(i + 1) % length`.
Wrap backward: `(i - 1 + length) % length`.
Practice: length 4, index 0, go back one.

## Division and rounding
Pages needed: `Math.ceil(items / pageSize)`.
Practice: 21 items, 10 per page.

## AND, OR, NOT
`&&` needs both true. `||` needs at least one. `!` flips.
`!(A && B)` equals `!A || !B`.
Practice: fill a true/false table for `isAdmin || i < 3`.

## Percentages
15% off 200: `200 * (1 - 0.15)` = 170.

## Sets
In both lists (intersection), in either (union), in the first only (difference).
