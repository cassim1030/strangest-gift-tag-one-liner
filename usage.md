# Usage — gift tag

Run: `MAKEFUN_OUTPUT_DIR=/output node main.ts`

main.ts stores the selected 114-character sentence as a constant, creates the output directory ($MAKEFUN_OUTPUT_DIR, default /output), and writes entry.txt with a trailing newline. No dependencies, no file reading, no network.

Validation: run twice with MAKEFUN_OUTPUT_DIR set; entry.txt byte-identical both runs. SHA-256: 8d35763857ba90964458de66d9146f19f0b59c15f9af03be389e27aea09832dd
