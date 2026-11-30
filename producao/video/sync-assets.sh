#!/usr/bin/env bash
# Copia para cada filme as bibliotecas, o haras isométrico (o mesmo das telas), as fontes e os logos.
cd "$(dirname "$0")"
for p in abertura encerramento; do
  mkdir -p $p/assets/fonts
  cp shared/gsap.min.js shared/filme.css shared/vida.js ../../assets/js/iso.js $p/assets/
  cp shared/fonts/* $p/assets/fonts/
  cp ../../assets/img/tsa-logo-preta.png ../../assets/img/tsa-monograma-preto.png $p/assets/
  cp ../../assets/img/cliente/prosperidade.png $p/assets/
done
