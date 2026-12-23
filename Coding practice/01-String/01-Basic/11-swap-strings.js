// ==========================================
// Comparison
// ==========================================

/*
| Approach                         | Time Complexity | Space Complexity |
| -------------------------------- | --------------- | ---------------- |
| Approach 1: Destructuring         | O(1)            | O(1)             |
*/

// ==========================================
// Approach 1: Using Destructuring
// ==========================================

let str1 = "JavaScript";
let str2 = "TypeScript";

[str1, str2] = [str2, str1];

console.table([
  {
    Approach: "Destructuring (After swap)",
    Str1: str1,
    Str2: str2,
  },
]);

// Time Complexity: O(1)
// Space Complexity: O(1)
