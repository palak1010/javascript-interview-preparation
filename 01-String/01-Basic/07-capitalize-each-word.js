// ==========================================
// Comparison
// ==========================================

/*
| Approach                         | Time Complexity | Space Complexity |
| -------------------------------- | --------------- | ---------------- |
| Approach 1: Built-in Methods     | O(n)            | O(n)             |
| Approach 2: ASCII + For Loop     | O(n)            | O(n)             |
*/

// ==========================================
// Approach 1: Using Built-in Methods
// ==========================================

let inputString = "javascript interview preparation";

let capitalizedString = inputString
  .split(" ")
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

console.log("Approach 1:", capitalizedString);

console.table([
  {
    Approach: "Built-in Methods",
    Original: inputString,
    Output: capitalizedString,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(n)

// ==========================================
// Approach 2: Using ASCII Code + For Loop
// ==========================================

let inputString2 = "javascript interview preparation";

let splitInputString = inputString2.split(" ");
let capitalizeString = "";

for (let index = 0; index < splitInputString.length; index++) {
  const element = splitInputString[index].toLowerCase();

  let firstCharCode = element.charCodeAt(0);

  capitalizeString +=
    String.fromCharCode(firstCharCode - 32) + element.slice(1) + " ";
}

capitalizeString = capitalizeString.trim();

console.log("Approach 2:", capitalizeString);

console.table([
  {
    Approach: "ASCII Code + For Loop",
    Original: inputString,
    Output: capitalizeString,
  },
]);

// Time Complexity: O(n)
// Space Complexity: O(n)
