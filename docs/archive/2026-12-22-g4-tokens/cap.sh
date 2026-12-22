#!/bin/bash
# cap.sh <dist> <out> [mut]: the capture in N shards, into one folder
export VERIFY_CHROMIUM=$PWD/browser.sh
N=${N:-4}; mkdir -p $2; pids=()
for i in $(seq 0 $((N-1))); do SHARD=$i/$N node capture.mjs $1 $2.s$i states.mjs ${3:+--mut "$3"} & pids+=($!); done
rc=0; for p in ${pids[@]}; do wait $p || rc=1; done
for i in $(seq 0 $((N-1))); do mv $2.s$i/* $2/; rmdir $2.s$i; done; echo "all $(ls $2 | wc -l) files, rc $rc"
