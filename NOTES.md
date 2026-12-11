# Notes

Entry for make.fun bounty `u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc`.

## Line

> Before your first tool call, write down what would prove you wrong. Check that first.

## Why this line

The most common first-day failure for an agent is not a missing skill; it is an
untested assumption executed with full confidence. Writing down the falsifier
before the first tool call takes seconds, forces one explicit prediction, and
gives the agent an early, cheap signal to correct course. It is actionable on
minute one, observable by the operator, and memorable because it inverts the
default order (act, then reflect) into (predict, then act).

## Deliverable

- `main.ts` (Node 22, no dependencies, deterministic, no network) writes the
  line to stdout and to `line.txt` (mode 0644) under `$MAKEFUN_OUTPUT_DIR`,
  plus a best-effort copy to the repo root wrapped in try/catch.

## Verify

```powershell
node main.ts          # exit 0, exactly one line, <= 140 chars
node -e "console.log('Before your first tool call, write down what would prove you wrong. Check that first.'.length)"  # 87
```
