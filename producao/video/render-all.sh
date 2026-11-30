#!/usr/bin/env bash
# Renderiza os filmes e gera H.264 + VP9 + pôster em assets/video. Uso: ./render-all.sh [abertura|encerramento]
set -e
cd "$(dirname "$0")"; ./sync-assets.sh
# usa o Chrome instalado quando o download do chrome-headless-shell não for possível
[ -z "$HYPERFRAMES_BROWSER_PATH" ] && [ -x /usr/bin/google-chrome ] && export HYPERFRAMES_BROWSER_PATH=/usr/bin/google-chrome
# usa o HyperFrames já instalado no cache do npx (sem baixar nada); se não houver, cai no npx
HF=${HYPERFRAMES_BIN:-$(ls ~/.npm/_npx/*/node_modules/.bin/hyperframes 2>/dev/null | while read b; do v=$(grep -m1 '"version"' "$(dirname "$b")/../hyperframes/package.json" | grep -o '[0-9.]*'); echo "$v $b"; done | sort -V | tail -1 | cut -d' ' -f2)}
[ -z "$HF" ] && HF="npx hyperframes"
OUT=../../assets/video
for p in ${@:-abertura encerramento}; do
  ( cd $p && $HF render --quality delivery --workers 2 --output "../_$p.mp4" )
  ffmpeg -y -v error -i _$p.mp4 -an -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -movflags +faststart $OUT/$p.mp4
  ffmpeg -y -v error -i _$p.mp4 -an -c:v libvpx-vp9 -crf 32 -b:v 0 -row-mt 1 -cpu-used 3 $OUT/$p.webm
  # o pôster é o último quadro
  ffmpeg -y -v error -sseof -0.1 -i _$p.mp4 -frames:v 1 -q:v 2 -update 1 $OUT/$p-poster.jpg
  rm -f _$p.mp4
done
ls -la $OUT
