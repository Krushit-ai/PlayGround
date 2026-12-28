#!/usr/bin/env bash
# Build the static game bundle and serve it in the foreground on $PORT.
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
  echo "[timing] start.sh total: $((end_ms - SCRIPT_START_MS)) ms" >&2
  return "$status"
}
trap on_exit EXIT

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"

PORT="${PORT:-3000}"
WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
BUILD_DIR="$PROJECT_ROOT/dist"
DEPS_STAMP="$PROJECT_ROOT/node_modules/.deploy-dependencies"

echo "[startup] project=$PROJECT_ROOT port=$PORT build_dir=$BUILD_DIR" >&2

if ! command -v npm >/dev/null 2>&1 || ! command -v node >/dev/null 2>&1; then
  echo "[startup] node and npm are required" >&2
  exit 1
fi

timed "prepare worker metadata dir" mkdir -p "$WEB_DIR"

# Hash package manifests so dependencies are only reinstalled when they change.
DEPS_HASH="$(timed "hash dependency manifests" node -e '
const fs = require("fs");
const crypto = require("crypto");
const chunks = [fs.readFileSync("package.json")];
if (fs.existsSync("package-lock.json")) chunks.push(fs.readFileSync("package-lock.json"));
process.stdout.write(crypto.createHash("sha256").update(Buffer.concat(chunks)).digest("hex"));
')"

needs_install=false
if [[ ! -f "$PROJECT_ROOT/node_modules/vite/bin/vite.js" || ! -f "$PROJECT_ROOT/node_modules/three/package.json" ]]; then
  needs_install=true
elif [[ ! -f "$DEPS_STAMP" || "$(cat "$DEPS_STAMP" 2>/dev/null || true)" != "$DEPS_HASH" ]]; then
  # The stamp can be missing on a warm node_modules cache; confirm installed
  # versions against the lockfile before deciding to reinstall.
  if [[ -f "$PROJECT_ROOT/package-lock.json" ]] && timed "verify installed dependencies" node -e '
const fs = require("fs");
const path = require("path");
const root = process.cwd();
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const lock = JSON.parse(fs.readFileSync(path.join(root, "package-lock.json"), "utf8"));
const names = [...new Set([
  ...Object.keys(pkg.dependencies || {}),
  ...Object.keys(pkg.devDependencies || {}),
])];
for (const name of names) {
  const want = lock.packages?.[`node_modules/${name}`]?.version;
  if (!want) process.exit(1);
  let have;
  try {
    have = JSON.parse(fs.readFileSync(path.join(root, "node_modules", name, "package.json"), "utf8")).version;
  } catch {
    process.exit(1);
  }
  if (have !== want) process.exit(1);
}
'; then
    printf '%s' "$DEPS_HASH" > "$DEPS_STAMP"
  else
    needs_install=true
  fi
fi

if [[ "$needs_install" == true ]]; then
  if [[ -f "$PROJECT_ROOT/package-lock.json" ]]; then
    timed "npm ci" npm ci --no-audit --no-fund
  else
    timed "npm install" npm install --no-audit --no-fund
  fi
  printf '%s' "$DEPS_HASH" > "$DEPS_STAMP"
else
  echo "[startup] dependencies are up to date" >&2
fi

# Build when dist is missing or any source/manifest is newer than the bundle.
needs_build=false
if [[ ! -f "$BUILD_DIR/index.html" ]]; then
  needs_build=true
elif [[ -n "$(find "$PROJECT_ROOT/index.html" "$PROJECT_ROOT/package.json" "$PROJECT_ROOT/src" -type f -newer "$BUILD_DIR/index.html" -print -quit 2>/dev/null)" ]]; then
  needs_build=true
fi

if [[ "$needs_build" == true ]]; then
  timed "vite build" npm run build
else
  echo "[startup] dist/index.html is up to date; skipping build" >&2
fi

if [[ ! -f "$BUILD_DIR/index.html" ]]; then
  echo "[startup] build did not produce $BUILD_DIR/index.html" >&2
  exit 1
fi

# Static deployment metadata for the controller (worker metadata only).
timed "write deployment-output.json" node -e '
const fs = require("fs");
const path = require("path");
const [webDir, project, directory] = process.argv.slice(1);
fs.mkdirSync(webDir, { recursive: true });
fs.writeFileSync(path.join(webDir, "deployment-output.json"), JSON.stringify({ project, directory }) + "\n");
' "$WEB_DIR" "$PROJECT_ROOT" "$BUILD_DIR"
echo "[startup] deployment-output: $(cat "$WEB_DIR/deployment-output.json")" >&2

# Serve the built bundle in the foreground. The small static server ignores the
# incoming Host header so the public preview tunnel works without host allowlists.
echo "[startup] serving http://0.0.0.0:${PORT}/ from ${BUILD_DIR}" >&2
timed "static server" node "$PROJECT_ROOT/scripts/serve.mjs" "$BUILD_DIR" "$PORT"
