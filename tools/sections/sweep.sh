#!/usr/bin/env bash
# Weekly (or after each game) sweep: refresh data, rebuild the bundle, run tests and the browser check. Then commit, merge, and re-pin the loader:
#   node tools/sections/make-loader.mjs <merge sha> /tmp/loader.html   (guarded PATCH of the loader embed, category ESSENTIAL re-sent)
set -euo pipefail
cd "$(dirname "$0")/../.."
node tools/sections/refresh.mjs "$@"
node tools/sections/build-section.mjs
node --test tools/sections/sections.test.mjs
PLAYWRIGHT="${PLAYWRIGHT:-/opt/node-tools/node_modules/playwright}" node tools/sections/qa-sections.mjs /tmp/section-shots
