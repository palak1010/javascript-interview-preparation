// ==========================================
// Comparison
// ==========================================

/*
| Approach                         | Time Complexity | Space Complexity |
| -------------------------------- | --------------- | ---------------- |
| Approach 1: Ternary Operator     | O(1)            | O(1)             |
| Approach 2: Length Property      | O(1)            | O(1)             |
*/

// ==========================================
// Approach 1: Using Ternary Operator
// ==========================================

let inputString = "";

let emptyString = inputString != "" ? "is not empty" : "empty";

console.log(`String is ${emptyString}`);

// Time Complexity: O(1)
// Space Complexity: O(1)

// ==========================================
// Approach 2: Using Length Property
// ==========================================

let inputString2 = "";

if (inputString2.length === 0) {
  console.log("String is empty");
} else {
  console.log("String is not empty");
}

// Time Complexity: O(1)
// Space Complexity: O(1)
