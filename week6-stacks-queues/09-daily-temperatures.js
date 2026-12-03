function dailyTemperatures(temperatures) {
  const result = new Array(temperatures.length).fill(0);
  const stack = [];

  for (let i = 0; i < temperatures.length; i++) {
    while (
      stack.length > 0 &&
      temperatures[i] > temperatures[stack[stack.length - 1]]
    ) {
      const previousIndex = stack.pop();
      result[previousIndex] = i - previousIndex;
    }

    stack.push(i);
  }

  return result;
}

console.log(
  dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])
);

console.log(dailyTemperatures([30, 40, 50, 60]));
console.log(dailyTemperatures([90, 80, 70]));

// Time Complexity: O(n)
// Space Complexity: O(n)