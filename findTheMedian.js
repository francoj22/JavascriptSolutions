var findMedianSorted = function(nums) {
  console.log("Finding median with findMedianSorted function...");
  if (nums.length === 0) return null;
  var n = nums.length;
  const sorted = nums.slice().sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  console.log(sorted);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

// Examples
console.log(findMedianSorted([5, 2, 9, 1, 7]));    // Output: 5
console.log(findMedianSorted([5, 2, 9, 1, 7, 6])); // Output: 5.5
