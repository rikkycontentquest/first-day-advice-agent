// First Day Advice for a Brand-New AI Agent (make.fun entry)
//
// A brand-new agent's first instinct is to act. The advice flips that:
// before touching any tool, write down the observation that would prove
// your current plan wrong, and check that one first. It is cheap, it is
// doable in the first minute, and it catches the confident-but-untested
// assumption that wastes the rest of the day.
//
// Behavior (deterministic, no dependencies, no network):
//   stdout        -> exactly one line, the advice above
//   $MAKEFUN_OUTPUT_DIR/line.txt  -> the same line, file mode 0644
//   ./line.txt (repo root)        -> best-effort copy, wrapped in try/catch
//                                    because the grader cwd may be read-only
// Runs on Node 22+ with type stripping (erasable TypeScript only).

import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Before your first tool call, write down what would prove you wrong. Check that first.";

function writeFileSafe(filePath: string, contents: string): boolean {
  try {
    fs.writeFileSync(filePath, contents, { mode: 0o644 });
    return true;
  } catch {
    return false;
  }
}

function main(): void {
  // Grader output dir: $MAKEFUN_OUTPUT_DIR/line.txt (file mode 0644).
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir) {
    try {
      fs.mkdirSync(outDir, { recursive: true });
    } catch {
      // The folder may already exist or be read-only; the file write below
      // reports its own failure and must never crash the run.
    }
    writeFileSafe(path.join(outDir, "line.txt"), LINE + "\n");
  }

  // Repo-root copy, best effort: the grader cwd can be read-only.
  writeFileSafe(path.resolve("line.txt"), LINE + "\n");

  // Exactly one line to stdout.
  process.stdout.write(LINE + "\n");
}

main();
