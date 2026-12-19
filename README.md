# JSON Cleanup Sprint

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/lvu237it/makefun-json-cleanup-sprint/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/lvu237it/makefun-json-cleanup-sprint/reward.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for [make.fun competition: JSON Cleanup Sprint](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

## What it does

main.ts writes entry.txt containing a Node.js 22 JavaScript program that:
- reads a JSON array of objects from stdin
- keeps the first record for each id
- sorts surviving records by ascending numeric id (including negatives)
- preserves every field
- writes the resulting JSON array to stdout (no extra output)

## Run locally

Generate the entry text:

`ash
node --experimental-strip-types main.ts
`

The solution source is written to /output/entry.txt.

## License

MIT
