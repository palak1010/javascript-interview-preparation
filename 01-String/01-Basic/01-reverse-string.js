// =================================
// Approach 1: Using For Loop
// =================================

let str1 = "Palak";
let reversedString1 = "";

for (let i = str1.length - 1; i >= 0; i--) {
  reversedString1 += str1[i];
}

console.log("Approach 1: Using For Loop");

console.table([
  {
    OriginalString: str1,
    ReversedString: reversedString1,
  },
]);

// =================================
// Approach 2: Using Built-in Methods
// =================================

let str2 = "Palak";

let reversedString2 = str2.split("").reverse().join("");

console.log("Approach 2: Using split(), reverse(), join()");

console.table([
  {
    OriginalString: str2,
    ReversedString: reversedString2,
  },
]);
