// ==========================================
// Approach 1: Using For Loop and indexOf()
// ==========================================

let inputString1 = "JavaScript Learn";

const vowels1 = ["a", "e", "i", "o", "u"];

let vowelCount1 = 0;
let consonantCount1 = 0;

for (let index = 0; index < inputString1.length; index++) {
  const element = inputString1[index].toLowerCase();

  if (vowels1.indexOf(element) !== -1) {
    vowelCount1++;
  } else if (element >= "a" && element <= "z") {
    consonantCount1++;
  }
}

console.log("Approach 1: Using For Loop and indexOf()");

console.table([
  {
    InputString: inputString1,
    Vowels: vowelCount1,
    Consonants: consonantCount1,
  },
]);

// ==========================================
// Approach 2: Using For...of and includes()
// ==========================================

let inputString2 = "JavaScript Learn";

const vowels2 = ["a", "e", "i", "o", "u"];

let vowelCount2 = 0;
let consonantCount2 = 0;

for (let element of inputString2.toLowerCase()) {
  if (vowels2.includes(element)) {
    vowelCount2++;
  } else if (element >= "a" && element <= "z") {
    consonantCount2++;
  }
}

console.log("Approach 2: Using For...of and includes()");

console.table([
  {
    InputString: inputString2,
    Vowels: vowelCount2,
    Consonants: consonantCount2,
  },
]);

// ==========================================
// Approach 3: Using Reduce()
// ==========================================

let inputString3 = "JavaScript Learn";

const vowels3 = ["a", "e", "i", "o", "u"];

let result3 = inputString3
  .toLowerCase()
  .split("")
  .reduce(
    (acc, element) => {
      if (vowels3.includes(element)) {
        acc.vowels++;
      } else if (element >= "a" && element <= "z") {
        acc.consonants++;
      }

      return acc;
    },
    { vowels: 0, consonants: 0 },
  );

console.log("Approach 3: Using Reduce()");

console.table([
  {
    InputString: inputString3,
    Vowels: result3.vowels,
    Consonants: result3.consonants,
  },
]);

// ==========================================
// Comparison
// ==========================================

/*
| Approach | Time Complexity | Space Complexity |
| -------- | --------------- | ---------------- |
| For loop | O(n)            | O(1)             |
| For...of | O(n)            | O(1)             |
| Reduce   | O(n)            | O(n)             |
*/
