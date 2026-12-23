// =================================
// Approach 1: Using Built-in Methods
// =================================

let palindromeString1 = "level";

let reversePalindrome1 = palindromeString1.split("").reverse().join("");

let result1 =
  palindromeString1 === reversePalindrome1 ? "Palindrome" : "Not Palindrome";

console.log("Approach 1: Using split(), reverse(), join()");

console.table([
  {
    OriginalString: palindromeString1,
    ReversedString: reversePalindrome1,
    Result: result1,
  },
]);

// =================================
// Approach 2: Using For Loop
// =================================

let palindromeString2 = "level";
let reversePalindrome2 = "";

for (let i = palindromeString2.length - 1; i >= 0; i--) {
  reversePalindrome2 += palindromeString2[i];
}

let result2 =
  palindromeString2 === reversePalindrome2 ? "Palindrome" : "Not Palindrome";

console.log("Approach 2: Using For Loop");

console.table([
  {
    OriginalString: palindromeString2,
    ReversedString: reversePalindrome2,
    Result: result2,
  },
]);
