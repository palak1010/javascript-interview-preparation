// ==========================================
// Comparison
// ==========================================

/*
| Approach                         | Time Complexity | Space Complexity |
| -------------------------------- | --------------- | ---------------- |
| Approach 1: Split()              | O(n)            | O(n)             |
| Approach 2: For Loop             | O(n)            | O(n)             |
*/

// ==========================================
// Approach 1: Using Split()
// ==========================================

let inputString = "JavaScript";

let stringToArray = inputString.split("");

console.log("Approach 1:", stringToArray);

console.table(stringToArray);

// Time Complexity: O(n)
// Space Complexity: O(n)

// ==========================================
// Approach 2: Using For Loop
// ==========================================

let inputString2 = "JavaScript";

let loopArray = [];

for (let index = 0; index < inputString2.length; index++) {
  const element = inputString2[index];

  loopArray.push(element);
}

console.log("Approach 2:", loopArray);

console.table(loopArray);

// Time Complexity: O(n)
// Space Complexity: O(n)
