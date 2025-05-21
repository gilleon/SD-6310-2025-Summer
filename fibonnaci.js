function fibonacciSequence(x) {
  if (x <= 0) return [];
  if (x === 1) return [0];
  const sequence = [0, 1];
  for (let i = 2; i < x; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

// Example usage:
console.log(fibonacciSequence(10)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

function isPrimeNumber(n) {
  if (n <= 1) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

// Example usage:
console.log(isPrimeNumber(7)); // true
console.log(isPrimeNumber(10)); // false
