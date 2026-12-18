// ==========================================
// Approach 1: Using replace()
// ==========================================

let inputString = "JavaScript Interview";
let oldChar = "a";
let newChar = "o";

let newString = inputString.replace(oldChar, newChar);

console.log("Original String:", inputString);
console.log("Updated String:", newString);

console.table([
  {
    Original: inputString,
    Updated: newString,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(n)
