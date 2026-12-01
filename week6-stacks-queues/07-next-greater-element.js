function nextGreaterElement(arr) {
  const result = [];
  const stack = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    while (stack.length > 0 && stack[stack.length - 1] <= arr[i]) {
      stack.pop();
    }

    if (stack.length === 0) {
      result[i] = -1;
    } else {
      result[i] = stack[stack.length - 1];
    }

    stack.push(arr[i]);
  }

  return result;
}

console.log(nextGreaterElement([4, 5, 2, 10]));
console.log(nextGreaterElement([1, 3, 2, 4]));
console.log(nextGreaterElement([5, 4, 3]));
console.log(nextGreaterElement([]));

// Time Complexity: O(n)
// Space Complexity: O(n)