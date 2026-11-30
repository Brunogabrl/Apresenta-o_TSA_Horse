#!/usr/bin/env bash
# Normaliza e converte para assets/audio. O fundo fica 3 dB abaixo das partituras.
cd "$(dirname "$0")"
for n in trilha abertura encerramento; do
  [ "$n" = trilha ] && I=-20 || I=-17
  ffmpeg -y -v error -i $n.wav -af loudnorm=I=$I:TP=-1.5:LRA=11 -ar 44100 -c:a libmp3lame -b:a 160k ../../assets/audio/$n.mp3
done
ls -la ../../assets/audio
