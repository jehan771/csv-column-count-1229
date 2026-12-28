# CSV Column Count

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/jehan771/csv-column-count-1229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/jehan771/csv-column-count-1229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Counts the number of CSV fields on each line of the input using a literal
byte scanner: a double quote toggles the in-quote flag (a doubled quote
while the flag is on is consumed as a literal), commas outside quotes are
field boundaries, and the flag resets at every LF. Output is one plain
decimal field count per line.

The implementation is a single linear pass over the input buffer with
manual digit emission into a preallocated output buffer — no regex, no
per-field string building.

## Run

Requires Node.js 22+.

```sh
node main.ts
```

Reads the single file `/input/<id>.in` and writes `/output/<id>.out`.
For local testing only, when `/input` does not exist, explicit paths may
be given: `node main.ts <input> <output>`.
