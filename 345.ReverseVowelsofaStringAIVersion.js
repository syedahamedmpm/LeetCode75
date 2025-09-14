// 345. Reverse Vowels of a String
// Given a string s, reverse only all the vowels in the string and return it.

// The vowels are 'a', 'e', 'i', 'o', and 'u', and they can appear in both lower and upper cases, more than once.

// Example 1:

// Input: s = "IceCreAm"

// Output: "AceCreIm"

// Explanation:

// The vowels in s are ['I', 'e', 'e', 'A']. On reversing the vowels, s becomes "AceCreIm".

// Example 2:

// Input: s = "leetcode"

// Output: "leotcede"

var reverseVowels = function (s) {
  const arr = s.split("");
  const vowels = new Set("aeiouAEIOU");

  // use two pointers
  for (let left = 0, right = arr.length - 1; left < right; ) {
    // move left until vowel found
    console.log("arr[left]", arr[left]);
    console.log("arr[right]", arr[right]);
    if (!vowels.has(arr[left])) {
      left++;
      continue;
    }

    // move right until vowel found
    if (!vowels.has(arr[right])) {
      right--;
      continue;
    }

    // swap vowels
    [arr[left], arr[right]] = [arr[right], arr[left]];

    // move both pointers inward
    left++;
    right--;
  }

  return arr.join("");
};

console.log(reverseVowels("IceCreAm")); // "AceCreIm"
console.log(reverseVowels("leetcode")); // "leotcede"
