#!/bin/bash
# usage: run-matrix.sh <tag> <swap.json|''> ; runs 390/1366 x schedule/roster (2 at a time)
tag=$1; sw=$2
for w in 390 1366; do
  for h in schedule roster; do
    node probe.mjs out/$tag-$w-$h.json $w $h $sw > out/$tag-$w-$h.txt 2>&1 &
    sleep 1
    if [ "$h" = roster ]; then wait; fi
  done
done
wait
