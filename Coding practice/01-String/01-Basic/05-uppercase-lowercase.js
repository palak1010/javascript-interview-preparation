// ==========================================
// Comparison
// ==========================================

/*
| Approach                  | Time Complexity | Space Complexity |
| ------------------------- | --------------- | ---------------- |
| Approach 1: Built-in       | O(n)            | O(n)             |
| Approach 2: For loop       | O(n)            | O(n)             |
*/

// ==========================================
// Approach 1: Using Built-in Methods
// ==========================================

let inputString = "JavaScript Interview";

let upperCaseString = inputString.toUpperCase();
let lowerCaseString = inputString.toLowerCase();

console.log("Approach 1 - Uppercase:", upperCaseString);
console.log("Approach 1 - Lowercase:", lowerCaseString);

console.table([
  {
    Approach: "Built-in Methods",
    Original: inputString,
    Uppercase: upperCaseString,
    Lowercase: lowerCaseString,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(n)

// ==========================================
// Approach 2: Using For Loop and ASCII Codes
// ==========================================

let inputString2 = "JavaScript Interview";

let upperCaseString2 = "";
let lowerCaseString2 = "";

for (let i = 0; i < inputString2.length; i++) {
  let char = inputString2[i];
  let code = char.charCodeAt(0);

  // Convert lowercase to uppercase
  if (code >= 97 && code <= 122) {
    upperCaseString2 += String.fromCharCode(code - 32);
  } else {
    upperCaseString2 += char;
  }

  // Convert uppercase to lowercase
  if (code >= 65 && code <= 90) {
    lowerCaseString2 += String.fromCharCode(code + 32);
  } else {
    lowerCaseString2 += char;
  }
}

console.log("Approach 2 - Uppercase:", upperCaseString2);
console.log("Approach 2 - Lowercase:", lowerCaseString2);

console.table([
  {
    Approach: "For Loop + ASCII",
    Original: inputString2,
    Uppercase: upperCaseString2,
    Lowercase: lowerCaseString2,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(n)
