#!/bin/bash
# Page QA at five widths and loader behaviour, side by side.
cd "$(dirname "$0")"; MAG_VARIANT=rulebook node sports-live/build-magazine.mjs --check || exit 1
O=${QA_OUT:-/tmp/mag-qa}; mkdir -p "$O"
node deploy/magazine-20261223/qa.mjs "$O" > "$O/qa.log" 2>&1 & a=$!
tools/magazine-speed/sealed.sh node tools/magazine-speed/loader-check.mjs > "$O/loader.log" 2>&1 & b=$!
wait $a; x=$?; wait $b; y=$?; tail -4 "$O/qa.log"; tail -5 "$O/loader.log"; exit $((x+y))
