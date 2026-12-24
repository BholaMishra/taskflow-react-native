#!/usr/bin/env bash
set -euo pipefail
APP_NAME="TaskFlow"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
cleanup() { rm -rf "$TMP"; }
trap cleanup EXIT
cd "$TMP"
npx --yes @react-native-community/cli@20.0.0 init "$APP_NAME" --version 0.81.5 --skip-install
cp -R "$ROOT/src" "$TMP/$APP_NAME/"
cp -R "$ROOT/__tests__" "$TMP/$APP_NAME/"
cp -R "$ROOT/docs" "$TMP/$APP_NAME/"
cp -R "$ROOT/.github" "$TMP/$APP_NAME/"
cp "$ROOT/App.tsx" "$ROOT/package.json" "$ROOT/app.json" "$ROOT/tsconfig.json" "$ROOT/babel.config.js" "$ROOT/metro.config.js" "$ROOT/.eslintrc.js" "$ROOT/jest.setup.ts" "$ROOT/README.md" "$ROOT/ai_log.md" "$TMP/$APP_NAME/"
# Preserve native scaffold files, then replace destination contents safely.
cp -R "$TMP/$APP_NAME/." "$ROOT/"
cd "$ROOT"
npm install
echo "TaskFlow native shell created. On macOS run: npx pod-install"
