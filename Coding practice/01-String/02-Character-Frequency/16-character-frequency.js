// ==========================================
// Comparison
// ==========================================

/*
| Approach                         | Time Complexity | Space Complexity |
| -------------------------------- | --------------- | ---------------- |
| Approach 1: Split + Reduce       | O(n)            | O(n)             |
| Approach 2: For Loop + Object    | O(n)            | O(k)             |
*/

// ==========================================
// Approach 1: Using Split() + Reduce()
// ==========================================

let inputString = "javascript";

let frequencyObj = inputString.split("").reduce((acc, char) => {
  acc[char] = (acc[char] || 0) + 1;
  return acc;
}, {});

console.log("Approach 1:", JSON.stringify(frequencyObj));

console.table(frequencyObj);

// Time Complexity: O(n)
// Space Complexity: O(n)

// ==========================================
// Approach 2: Using For Loop + Object
// ==========================================

let inputString2 = "javascript";

let inputObj = {};

for (let index = 0; index < inputString2.length; index++) {
  const element = inputString2[index];

  if (Object.hasOwn(inputObj, element)) {
    ++inputObj[element];
  } else {
    inputObj[element] = 1;
  }
}

console.log("Approach 2:", JSON.stringify(inputObj));

console.table(inputObj);

// Time Complexity: O(n)
// Space Complexity: O(k)
// k = number of unique characters
