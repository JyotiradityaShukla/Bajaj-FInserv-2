// Fibonacci
export const fibonacci = (n) => {
  const res = [0, 1];
  for (let i = 2; i < n; i++) {
    res.push(res[i - 1] + res[i - 2]);
  }
  return res.slice(0, n);
};

// Prime filter
export const getPrimes = (arr) => {
  const isPrime = (num) => {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  };
  return arr.filter(isPrime);
};

// HCF
const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);

export const hcf = (arr) => {
  return arr.reduce((acc, num) => gcd(acc, num));
};

// LCM
export const lcm = (arr) => {
  const lcmTwo = (a, b) => (a * b) / gcd(a, b);
  return arr.reduce((acc, num) => lcmTwo(acc, num));
};
