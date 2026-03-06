# Advent of Code 2024 – Day 2 - Solution

This repo contains a JavaScript solution to the Advent of Code 2024 Day 2 challenge

## The Problem

Each report contains a sequence of numbers. A report is considered SAFE if:

* The sequence is strictly increasing or strictly decreasing.
* The difference between adjacent numbers is between **1 and 3 inclusive**.
(Otherwise, a report is UNSAFE)

## The Approach

The basic algorithm iterates through each report and:


Part 1:
1. Calculates the difference between adjacent numbers.
2. Checks that the difference is between 1 and 3 inclusive.
3. Ensures the direction, whether increasing or decreasing does not change.

If all conditions are true, the report is counted as SAFE.

Part 2:
Introduces a new dampener with a new condition, a report is counted as safe if removing one item from the report results in a sequence that satisfies the part 1 rule (since the part 1 rule doesn't require a minimum number of characters)
1. Checks if a report is already safe
2. If not, removes one item at a time
3. If the now modified sequence becomes safe, the report is updated to be counted as safe

This is a brute force approach, but it works!

## How to Run and Test

```bash
node index.js
```

With my specific input.txt, my answers were 670 for part 1, and 700 for part 2