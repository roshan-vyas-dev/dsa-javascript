function isBalanced(str) {
  const stack = [];

  const pairs = {
    ")": "(",
    "]": "[",
    "}": "{",
  };

  for (let i = 0; i < str.length; i++) {
    const char = str[i];

    if (char === "(" || char === "[" || char === "{") {
      stack.push(char);
    } else if (char === ")" || char === "]" || char === "}") {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log(isBalanced("()"));
console.log(isBalanced("({[]})"));
console.log(isBalanced("(]"));
console.log(isBalanced("([)]"));
console.log(isBalanced("((("));

// Time Complexity: O(n)
// Space Complexity: O(n)