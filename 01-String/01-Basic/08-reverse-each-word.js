// ==========================================
// Comparison
// ==========================================

/*
| Approach                         | Time Complexity | Space Complexity |
| -------------------------------- | --------------- | ---------------- |
| Approach 1: Nested For Loop      | O(n)            | O(n)             |
| Approach 2: Split + Map + Reverse| O(n)            | O(n)             |
*/

// ==========================================
// Approach 1: Using For Loop
// ==========================================

let inputString = "javascript interview preparation";

let splitInputString = inputString.split(" ");
let reverseString = "";

for (let index = 0; index < splitInputString.length; index++) {
  let word = splitInputString[index];
  let reversedWord = "";

  for (let i = word.length - 1; i >= 0; i--) {
    reversedWord += word[i];
  }

  reverseString += reversedWord + " ";
}

reverseString = reverseString.trim();

console.log("Approach 1:", reverseString);

console.table([
  {
    Approach: "For Loop",
    Original: inputString,
    Output: reverseString,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(n)

// ==========================================
// Approach 2: Using Built-in Methods
// ==========================================

let inputString2 = "javascript interview preparation";

let reverseString2 = inputString2
  .split(" ")
  .map((word) => word.split("").reverse().join(""))
  .join(" ");

console.log("Approach 2:", reverseString2);

console.table([
  {
    Approach: "Split + Map + Reverse",
    Original: inputString2,
    Output: reverseString2,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(n)
