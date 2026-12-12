function lengthOfLongestString(s) {
  const lastIndex = new Map(); //last position of each character seen so far
  let left = 0;
  let best = 0;

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];

    if(lastIndex.has(ch) && lastIndex.get(ch) >= left) {
      left = lastIndex.get(ch) + 1; // move left to just after the last occurrence of ch
    }
    lastIndex.set(ch, i);
    best = Math.max(best, i - left + 1);
  }
  return best;
}

console.log(lengthOfLongestString('abcabcbb')); // 3
console.log(lengthOfLongestString('bbbbb'));    // 1
console.log(lengthOfLongestString('pwwkew'));   // 3
console.log(lengthOfLongestString('abba'));     // 2