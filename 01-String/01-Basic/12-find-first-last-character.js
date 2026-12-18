// ==========================================
// Approach 1: Using Bracket Notation
// ==========================================

let inputString = "JavaScript Interview";

let firstChar = inputString[0];
let lastChar = inputString[inputString.length - 1];

console.log("First Character:", firstChar);
console.log("Last Character:", lastChar);

console.table([
  {
    Original: inputString,
    FirstCharacter: firstChar,
    LastCharacter: lastChar,
  },
]);

// Time Complexity: O(1)
// Space Complexity: O(1)
