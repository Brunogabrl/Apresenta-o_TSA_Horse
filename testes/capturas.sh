#!/usr/bin/env bash
# Uma captura por processo, que é o que não trava.
# Uso: ./capturas.sh <pasta-da-apresentacao> <saida> 1 2 3@7 gate [--w 1366 --h 768]
cd "$(dirname "$0")"
P="$1"; O="$2"; shift 2
EXTRA=(); SPECS=()
while [ $# -gt 0 ]; do case "$1" in --w|--h|--js) EXTRA+=("$1" "$2"); shift 2;; *) SPECS+=("$1"); shift;; esac; done
for s in "${SPECS[@]}"; do timeout 45 python3 -u capturas.py "$P" "$O" "$s" "${EXTRA[@]}" 2>&1 | grep -v '^\s*$' | tail -3; done
