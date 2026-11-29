#!/usr/bin/env bash
# usage: report-issue.sh <title> <report.md>
# Opens an issue with the report, or comments on the open issue with the same title.
set -euo pipefail
title="$1"
body_file="$2"
existing=$(gh issue list --state open --search "in:title \"$title\"" --json number,title \
  --jq ".[] | select(.title == \"$title\") | .number" | head -n 1)
if [ -n "$existing" ]; then
  gh issue comment "$existing" --body-file "$body_file"
else
  gh issue create --title "$title" --body-file "$body_file" --label needs-triage
fi
