import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Length of the longest palindromic substring, Manacher's algorithm: O(n).
function longestPalindromeLength(line: string): number {
  const n = line.length;
  if (n === 0) return 0;

  let best = 1;

  // Odd-length palindromes: d1[i] = radius count centered at i.
  const d1 = new Array<number>(n).fill(0);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && line[i - k] === line[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) {
      l = i - k;
      r = i + k;
    }
    if (2 * d1[i] - 1 > best) best = 2 * d1[i] - 1;
  }

  // Even-length palindromes: d2[i] = radius count centered between i-1 and i.
  const d2 = new Array<number>(n).fill(0);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && line[i - k - 1] === line[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) {
      l = i - k - 1;
      r = i + k;
    }
    if (2 * d2[i] > best) best = 2 * d2[i];
  }

  return best;
}

// The grader mounts one test case at /input/<id>.in (the only file there)
// and takes the answers from /output/<id>.out. Local grading hands the same
// directories over as MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR instead.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith('.in')) continue;
  const text = readFileSync(join(inputDir, name), 'utf8');
  const lines = text.split('\n');
  // Every line ends with LF, so the piece after the last LF is not a line.
  if (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
  const answers = lines.map((line) => String(longestPalindromeLength(line)));
  writeFileSync(
    join(outputDir, name.replace(/\.in$/, '.out')),
    answers.join('\n') + (answers.length ? '\n' : ''),
  );
}
