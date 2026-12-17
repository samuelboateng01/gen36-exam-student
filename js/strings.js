function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function countVowels(text) {
  const vowels = "aeiou";
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (vowels.includes(text[i].toLowerCase())) {
      count = count + 1;
    }
  }
  return count;
}

function isPalindrome(word) {
  const lower = word.toLowerCase();
  let reversed = "";
  for (let i = lower.length - 1; i >= 0; i--) {
    reversed = reversed + lower[i];
  }
  return lower === reversed;
}

function initials(name) {
  const words = name.split(" ");
  let result = "";
  for (let i = 0; i < words.length; i++) {
    result = result + words[i].charAt(0).toUpperCase();
  }
  return result;
}

function repeatWord(word, times) {
  const parts = [];
  for (let i = 0; i < times; i++) {
    parts.push(word);
  }
  return parts.join("-");
}

export { capitalize, countVowels, isPalindrome, initials, repeatWord };