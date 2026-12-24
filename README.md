# First to Pass: Longest Palindromic Substring

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/ljxpromax/makefun-longest-palindromic-substring/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/ljxpromax/makefun-longest-palindromic-substring/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Bounty: https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95

A Node 22 program (`main.ts`) that reads the test case from `/input/<id>.in`,
one string per line, and writes one integer per line to `/output/<id>.out`:
the length of the longest palindromic substring in that line.

Run it with:

```sh
node main.ts
```

It uses Manacher's algorithm, so each line is handled in linear time,
including empty lines, single characters, repeated characters, and lines of
several thousand characters.
