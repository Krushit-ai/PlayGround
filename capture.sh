#!/usr/bin/env bash
# Capture desktop and mobile views of CAPTURE_URL into CAPTURE_DIR.
# Exit codes: 0 success, 75 temporary navigation/browser infrastructure failure,
# 1 script or rendering defect.
set -euo pipefail

SCRIPT_START_MS=$(date +%s%3N)

timed() {
  local label="$1"
  shift
  local start_ms end_ms status
  start_ms=$(date +%s%3N)
  set +e
  "$@"
  status=$?
  set -e
  end_ms=$(date +%s%3N)
  echo "[timing] ${label}: $((end_ms - start_ms)) ms" >&2
  return "$status"
}

on_exit() {
  local status=$?
  local end_ms
  end_ms=$(date +%s%3N)
  echo "[timing] capture.sh total: $((end_ms - SCRIPT_START_MS)) ms exit=${status}" >&2
  return "$status"
}
trap on_exit EXIT

if [[ -z "${CAPTURE_URL:-}" || -z "${CAPTURE_DIR:-}" ]]; then
  echo "Set CAPTURE_URL and CAPTURE_DIR." >&2
  exit 1
fi

if ! command -v node >/dev/null 2>&1; then
  echo "node is required to run the browser capture." >&2
  exit 1
fi

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"

if [[ ! -f "$PROJECT_ROOT/scripts/capture.mjs" ]]; then
  echo "Missing capture script: $PROJECT_ROOT/scripts/capture.mjs" >&2
  exit 1
fi

# Capture evidence must stay outside the source tree.
CAPTURE_DIR_RESOLVED="$(realpath -m "$CAPTURE_DIR")"
case "${CAPTURE_DIR_RESOLVED}/" in
  "${PROJECT_ROOT}/"*)
    echo "CAPTURE_DIR must be outside the project source tree: $CAPTURE_DIR_RESOLVED" >&2
    exit 1
    ;;
esac

mkdir -p "$CAPTURE_DIR_RESOLVED"

status=0
timed "node capture" node "$PROJECT_ROOT/scripts/capture.mjs" || status=$?
if [[ "$status" -ne 0 ]]; then
  echo "Capture failed with exit code ${status}." >&2
fi
exit "$status"
