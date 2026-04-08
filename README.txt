# JS-Assignment: Set 1

Name:- Amrit Kumar
Course:- Btech

## Approach and Complexity

1. **Problem 1 (Digit Gatekeeper)**: 
   - [cite_start]**Approach**: Used a `while` loop for the main range traversal[cite: 337, 338]. [cite_start]Digit extraction and prime checking are handled via nested `while` loops to maintain structural consistency[cite: 339, 340].
   - **Complexity**: O((R - L) * log(N)) where N is the average value of the numbers.

2. **Problem 2 (Roll-Seed Lock)**: 
   - **Approach**: Implemented a `while` loop that runs exactly 3 times to modify the value of N based on its parity[cite: 556, 557, 558]. Used the modulo operator to isolate the middle digit for the final validation[cite: 233, 563].
   - **Complexity**: O(1).

3. **Problem 3 (Mirror Corridor)**: 
   - **Approach**: Iterated from 0 to 10,000 using a `while` loop[cite: 578]. Palindrome status is checked by converting the number to a string and comparing it with its reversed version using `.split("").reverse().join("")`[cite: 438, 442, 447, 448].
   - **Complexity**: O(10000).

4. **Problem 4 (Fare Calculator)**: 
   - **Approach**: Used standard arithmetic and assignment operators to update the fare based on distance and delay[cite: 233, 587]. Applied `Math.ceil()` for final rounding to the nearest multiple of 5[cite: 256, 593].
   - **Complexity**: O(1).

5. **Problem 5 (Skipping Numbers)**: 
   - **Approach**: A `for` loop manages the increment of `m`[cite: 322, 324]. The logic skips any value of `m` divisible by `seed + 2` using the `%` operator until the target sum `N` is reached[cite: 607].
   - **Complexity**: O(m).

6. **Problem 6 (Contest Score Judge)**: 
   - **Approach**: Calculated the score using the specified formula[cite: 624]. Used a ternary operator to assign the "PASS/FAIL" status based on the 60-point threshold[cite: 632, 633].
   - **Complexity**: O(1).