#!/bin/bash
# Benchmark: sealed cold phone loads of the test copy. Primary metric hero_ms = when the drawn page and its cover are both ready.
set -e; cd "$(dirname "$0")"; : "${BENCH_CACHE:?}" "${SNAP:?}"
MAG_VARIANT=rulebook node sports-live/build-magazine.mjs >/dev/null
tools/magazine-speed/sealed.sh node tools/magazine-speed/bench.mjs "${RUNS:-3}"
