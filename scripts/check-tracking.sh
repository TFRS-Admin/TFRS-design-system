#!/usr/bin/env bash
# Checks that the project tracking files are present and well formed, so an agent
# can always answer "what's next?" from the repo. Run by the Project Tracking check.
set -u
fail=0
err() { echo "ERROR: $*"; fail=1; }
cd "$(dirname "$0")/.." || exit 1

for f in STATUS PLAN TASKS LOG READINESS README; do
  [ -f "docs/project/$f.md" ] || err "Missing docs/project/$f.md"
done
[ "$fail" -eq 0 ] || exit 1

grep -q '^## Resume here' docs/project/STATUS.md || err "STATUS.md needs a '## Resume here' section."
grep -q 'Next step' docs/project/STATUS.md || err "STATUS.md 'Resume here' needs a 'Next step' line."
grep -q '^\*\*Status:\*\*' docs/project/PLAN.md || err "PLAN.md needs a '**Status:**' line."

# TASKS.md: every row must have 9 columns, a unique ID, a valid state and valid dependencies.
awk -F'|' '
  /^\| *T-/ {
    n++
    if (NF != 11) { printf "ERROR: TASKS.md row has %d columns, expected 9: %s\n", NF-2, $0; bad=1; next }
    for (i=1;i<=NF;i++) gsub(/^ +| +$/, "", $i)
    id=$2; dep=$6; st=$7
    if (id in seen) { printf "ERROR: duplicate task ID %s\n", id; bad=1 }
    seen[id]=1; deps[id]=dep; state[id]=st
    if (st !~ /^(todo|doing|blocked|review|done|dropped)$/) { printf "ERROR: %s has invalid state \"%s\"\n", id, st; bad=1 }
    if (dep == "") { printf "ERROR: %s has an empty Depends on (use none)\n", id; bad=1 }
    if (st == "doing") d++
  }
  END {
    for (id in deps) {
      if (deps[id] == "none") continue
      m = split(deps[id], a, /, */)
      for (j=1;j<=m;j++) if (!(a[j] in seen)) { printf "ERROR: %s depends on unknown task %s\n", id, a[j]; bad=1 }
    }
    if (n == 0) { print "ERROR: TASKS.md has no task rows"; bad=1 }
    if (d > 1) { printf "ERROR: %d tasks are doing at once; finish one first\n", d; bad=1 }
    exit bad
  }' docs/project/TASKS.md || fail=1

# Every change outside docs/ and .github/ must also update TASKS.md.
if [ -n "${BASE_REF:-}" ] && git rev-parse -q --verify "origin/${BASE_REF}" >/dev/null; then
  changed=$(git diff --name-only "origin/${BASE_REF}...HEAD")
  echo "$changed" | grep -qx 'docs/project/LOG.md'    || err "This PR does not change docs/project/LOG.md (add a log entry)."
  echo "$changed" | grep -qx 'docs/project/STATUS.md' || err "This PR does not change docs/project/STATUS.md (refresh it and 'Resume here')."
  if echo "$changed" | grep -qvE '^(docs/|\.github/|README\.md$|SECURITY\.md$|scripts/)'; then
    echo "$changed" | grep -qx 'docs/project/TASKS.md' || err "This PR changes more than docs but not docs/project/TASKS.md (update the task state)."
  fi
fi

[ "$fail" -eq 0 ] && echo "Tracking files OK."
exit "$fail"
