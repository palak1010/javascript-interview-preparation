// ==========================================
// Approach 1: Using ASCII Code
// ==========================================

let inputString = "javascript interview preparation";

let firstChar = inputString[0];
let code = firstChar.charCodeAt(0);

let capitalizedString = String.fromCharCode(code - 32) + inputString.slice(1);

console.log("Capitalized String:", capitalizedString);

// Time Complexity: O(n)
// Space Complexity: O(n)
