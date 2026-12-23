// ==========================================
// Comparison
// ==========================================

/*
| Approach                         | Time Complexity | Space Complexity |
| -------------------------------- | --------------- | ---------------- |
| Approach 1: Split + Length       | O(n)            | O(n)             |
| Approach 2: For Loop             | O(n)            | O(1)             |
*/

// ==========================================
// Approach 1: Using Built-in Methods
// ==========================================

let inputString = "javascript interview preparation";

let stringCount = inputString.split(" ").length;

console.log("Approach 1 - Total Words:", stringCount);

console.table([
  {
    Approach: "Split + Length",
    Input: inputString,
    TotalWords: stringCount,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(n)

// ==========================================
// Approach 2: Using For Loop
// ==========================================

let inputString2 = "javascript interview preparation";

let spaceExist = 1;

for (let index = 0; index < inputString2.length; index++) {
  const element = inputString2[index];

  if (element == " ") {
    spaceExist++;
  }
}

console.log("Approach 2 - Total Words:", spaceExist);

console.table([
  {
    Approach: "For Loop",
    Input: inputString2,
    TotalWords: spaceExist,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(1)
