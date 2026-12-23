// ==========================================
// Comparison
// ==========================================

/*
| Approach                         | Time Complexity | Space Complexity |
| -------------------------------- | --------------- | ---------------- |
| Approach 1: replaceAll()         | O(n)            | O(n)             |
| Approach 2: For Loop             | O(n)            | O(n)             |
*/

// ==========================================
// Approach 1: Using Built-in Methods
// ==========================================

let inputString = "javascript interview preparation";

let removeSpace = inputString.replaceAll(" ", "");

console.log("Approach 1:", removeSpace);

console.table([
  {
    Approach: "replaceAll()",
    Original: inputString,
    Output: removeSpace,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(n)

// ==========================================
// Approach 2: Using For Loop
// ==========================================

let inputString2 = "javascript interview preparation";

let noSpace = "";

for (let index = 0; index < inputString2.length; index++) {
  const element = inputString2[index];

  if (element != " ") {
    noSpace += element;
  }
}

console.log("Approach 2:", noSpace);

console.table([
  {
    Approach: "For Loop",
    Original: inputString2,
    Output: noSpace,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(n)
