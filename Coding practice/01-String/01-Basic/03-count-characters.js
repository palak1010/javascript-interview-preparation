// ==========================================
// Approach 1: Using For Loop and Object
// ==========================================

let inputString1 = "JavaScript Learn";

// Count total characters
let inputStringLen1 = inputString1.length;

// Count occurrence of each character
let counterObj1 = {};

for (let index = 0; index < inputString1.length; index++) {
  const element = inputString1[index];

  if (element in counterObj1) {
    counterObj1[element]++;
  } else {
    counterObj1[element] = 1;
  }
}

console.log("Approach 1: Using For Loop and Object");

console.table([
  {
    InputString: inputString1,
    TotalCharacters: inputStringLen1,
  },
]);

console.table(
  Object.entries(counterObj1).map(([character, count]) => ({
    Character: character === " " ? "[Space]" : character,
    Occurrence: count,
  })),
);
