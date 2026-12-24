import { readFileSync } from 'node:fs';

// Length of the longest palindromic substring, Manacher's algorithm: O(n).
function longestPalindromeLength(line) {
  const s = Array.from(line);
  const n = s.length;
  if (n === 0) return 0;

  let best = 1;

  // Odd-length palindromes: d1[i] = radius count centered at i.
  const d1 = new Array(n).fill(0);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) {
      l = i - k;
      r = i + k;
    }
    if (2 * d1[i] - 1 > best) best = 2 * d1[i] - 1;
  }

  // Even-length palindromes: d2[i] = radius count centered between i-1 and i.
  const d2 = new Array(n).fill(0);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) {
      l = i - k - 1;
      r = i + k;
    }
    if (2 * d2[i] > best) best = 2 * d2[i];
  }

  return best;
}

const input = readFileSync(0, 'utf8');
const lines = input.split('\n');
if (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
// Strip a trailing CR so CRLF input does not count it as a character.
const out = lines.map((line) =>
  String(longestPalindromeLength(line.replace(/\r$/, ''))),
);
process.stdout.write(out.join('\n') + (out.length ? '\n' : ''));
