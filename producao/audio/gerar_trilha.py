#!/usr/bin/env python3
"""Áudio original da apresentação da fazenda de cavalos, sintetizado do zero (numpy e scipy, sem samples nem música de terceiros).
Timbres de base (piano FM e cordas) adaptados do gerador do TSA DIESEL; harmonia, dedilhado e partituras são novos.

  trilha.wav         fundo em loop sem emenda (16 compassos a 76 bpm), sob a fala do apresentador
  abertura.wav       partitura do filme de abertura (14 s): piquetes 0, cocheira 3,8, áreas 7,6, sistema 8,3, WhatsApp 9,3, tese 10,6
  encerramento.wav   partitura do filme de encerramento (9 s): legenda 0,5, a fazenda se abre até 4,2, assinatura 5, frase 5,6

Os tempos vêm de producao/video/*/index.html: se mudar um, mude o outro. Depois rode ./finalizar.sh.
"""
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
rng = np.random.default_rng(29)
midi = lambda n: 440 * 2 ** ((n - 69) / 12)

# Ré maior, quente e aberto: acordes com sétima e nona
CH = {
    'D':  [38, 62, 66, 69, 73, 76],   # Dmaj9
    'Bm': [35, 59, 62, 66, 69, 73],   # Bm9 (sem a fundamental aguda)
    'G':  [31, 59, 62, 66, 67, 71],   # Gmaj7
    'A':  [33, 61, 64, 66, 69, 74],   # A6sus
    'Em': [40, 59, 62, 66, 67, 71],
}


class Bus:
    def __init__(self, dur):
        self.n = int(dur * SR)
        self.x = np.zeros((self.n, 2), dtype=np.float64)

    def add(self, sig, t, gain=1.0, pan=.5, wrap=False):
        i = int(max(t, 0) * SR)
        if sig.ndim == 1:
            l, r = np.cos(pan * np.pi / 2), np.sin(pan * np.pi / 2)
            sig = np.stack([sig * l, sig * r], 1)
        if wrap:  # a cauda que passa do fim volta ao começo: loop sem emenda
            idx = (np.arange(len(sig)) + i) % self.n
            np.add.at(self.x, idx, sig * gain)
            return
        if i >= self.n:
            return
        e = min(self.n, i + len(sig))
        self.x[i:e] += sig[:e - i] * gain


def lp(x, fc, o=2):
    return signal.sosfilt(signal.butter(o, fc / (SR / 2), 'low', output='sos'), x, axis=0)


def hp(x, fc, o=2):
    return signal.sosfilt(signal.butter(o, fc / (SR / 2), 'high', output='sos'), x, axis=0)


def tt(d):
    return np.arange(int(d * SR)) / SR


def env(n, a, r):
    a, r = min(int(a * SR), n), min(int(r * SR), n)
    e = np.ones(n)
    if a:
        e[:a] = np.linspace(0, 1, a) ** 1.4
    if r:
        e[n - r:] *= np.linspace(1, 0, r) ** 2
    return e


def pluck(f, dur=2.4, vel=.6, bright=1.):
    """Dedilhado de timbre acústico (náilon): harmônicos que decaem mais rápido quanto mais agudos,
    leve inarmonicidade e o ataque da unha"""
    t = tt(dur)
    y = np.zeros(len(t))
    for k in range(1, 12):
        a = (1 / k ** 1.25) * (1 if k < 6 else bright)
        y += a * np.sin(2 * np.pi * f * k * (1 + .00035 * k * k) * t + k * .7) * np.exp(-t * (1.3 + .85 * k + f / 700))
    nz = lp(rng.normal(0, 1, int(.025 * SR)), 2600) * np.linspace(1, 0, int(.025 * SR)) ** 2 * .35
    y[:len(nz)] += nz
    return y * env(len(t), .003, .35) * vel * .5


def keys(f, dur=2.8, vel=.6):
    """Piano elétrico por FM, macio"""
    t = tt(dur + .8)
    mod = (1.8 * vel) * np.exp(-t * 3.4) * np.sin(2 * np.pi * f * 2 * t)
    car = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * (1.1 + f / 900))
    car += .25 * np.sin(2 * np.pi * f * 2.001 * t) * np.exp(-t * 3.2)
    return car * (1 - np.exp(-t * 500)) * env(len(t), .001, .4) * vel


def pad(notes, dur, a=1.8, r=2.4, seed=1):
    """Cordas: quatro vozes levemente desafinadas por nota, abertas no estéreo"""
    t = tt(dur)
    r0 = np.random.default_rng(seed)
    o = np.zeros((len(t), 2))
    for m in notes:
        f = midi(m)
        for k, det in enumerate((-5, -1.5, 1.5, 5)):
            fr = f * 2 ** (det / 1200)
            ph = r0.random() * 6.28
            v = np.sin(2 * np.pi * fr * t + ph) + .25 * np.sin(4 * np.pi * fr * t + ph * .7)
            p = (k + .5) / 4
            o[:, 0] += v * np.cos(p * 1.57)
            o[:, 1] += v * np.sin(p * 1.57)
    return lp(o, 1500) * env(len(t), a, r)[:, None] / (len(notes) * 4)


def bass(f, dur, vel=.6):
    t = tt(dur)
    return (np.sin(2 * np.pi * f * t) + .15 * np.sin(4 * np.pi * f * t)) * env(len(t), .02, .5) * np.exp(-t * .5) * vel


def swell(d, vel=.4):
    """Sopro de ar que cresce: transição suave entre imagens"""
    n = int(d * SR)
    x = lp(hp(rng.normal(0, 1, n), 300), 2200)
    return x / (np.abs(x).max() + 1e-6) * np.linspace(0, 1, n) ** 2.2 * env(n, .01, d * .15) * vel


def reverb(x, wet=.25):
    """Sala simples: ecos difusos decrescentes"""
    y = x.copy()
    for i, (d, g) in enumerate(((.031, .5), (.047, .42), (.071, .36), (.113, .3), (.167, .24), (.241, .18), (.353, .13), (.517, .09))):
        k = int(d * SR)
        y[k:] += x[:-k] * g * wet * np.array([1, .85] if i % 2 else [.85, 1])  # ecos alternados entre os lados
    return y


def save(nome, bus, peak=.9):
    x = reverb(bus.x, .3)
    x = x / (np.abs(x).max() + 1e-9) * peak
    wavfile.write(nome, SR, (x * 32767).astype(np.int16))
    print(nome, f'{len(x) / SR:.1f} s')


def arpejo(bus, notas, t0, passo, vel=.5, pan0=.3, wrap=False, bright=.9):
    for i, m in enumerate(notas):
        bus.add(pluck(midi(m), 2.6, vel * (.92 if i % 2 else 1), bright), t0 + i * passo, 1, pan0 + .4 * (i % 3) / 2, wrap)


# ---------- trilha de fundo: 16 compassos, loop sem emenda ----------
BPM = 76
beat = 60 / BPM
bar = 4 * beat
prog = ['D', 'Bm', 'G', 'A'] * 2 + ['D', 'Bm', 'Em', 'A', 'G', 'A', 'D', 'D']
dur = len(prog) * bar
B = Bus(dur)
for k, c in enumerate(prog):
    t = k * bar
    n = CH[c]
    B.add(pad(n[1:5], bar + 2.4, 1.6, 2.4, seed=k), t, .55, wrap=True)
    B.add(bass(midi(n[0] + 12), bar * .95, .55), t, 1, .5, wrap=True)
    B.add(bass(midi(n[0] + 12), beat * 1.8, .35), t + 2.5 * beat, 1, .5, wrap=True)
    # dedilhado em colcheias com o polegar no tempo forte
    padrao = [n[1], n[3], n[2], n[4], n[1] + 12 if n[1] + 12 < 80 else n[3], n[4], n[2], n[3]]
    for i, m in enumerate(padrao):
        sw = .06 * beat if i % 2 else 0
        B.add(pluck(midi(m), 2.4, .42 if i % 4 else .55, .8), t + i * beat / 2 + sw, 1, .35 + .3 * (i % 2), wrap=True)
    # melodia rara no piano, nos compassos pares da segunda metade
    if k >= 8 and k % 2 == 0:
        for i, m in enumerate([n[5], n[4], n[5] + 2 if c != 'A' else n[5]]):
            B.add(keys(midi(m), 2.6, .32), t + beat * (1 + i * 1.5), 1, .6, wrap=True)
save('trilha.wav', B, .8)

# ---------- partitura da abertura (14 s) ----------
A = Bus(15.5)
A.add(pad(CH['D'][1:5], 4.2, 1.6, 1.2, 11), 0, .55)                 # piquetes: manhã na fazenda
arpejo(A, [62, 66, 69, 74, 78, 74], .4, .5, .4)
A.add(pad(CH['Bm'][1:5], 3.8, .7, 1.2, 12), 3.6, .58)              # cocheira
A.add(bass(midi(47), 3.2, .5), 3.8)
arpejo(A, [66, 71, 74, 78], 4.1, .45, .4)
A.add(pad(CH['G'][1:5], 3.2, .6, 1.0, 13), 7.2, .6)                # áreas e sistema
A.add(bass(midi(43), 3.0, .5), 7.6)
for i in range(4):
    A.add(pluck(midi([67, 71, 74, 79][i]), 2.2, .45), 7.6 + i * .2, 1, .2 + .2 * i)
A.add(pluck(midi(83), 2.6, .5), 8.3, 1, .5)
for i, m in enumerate([74, 79, 83]):                                # WhatsApp
    A.add(pluck(midi(m), 2.0, .38), 9.3 + i * .12, 1, .7)
A.add(swell(.9, .2), 9.7)
A.add(pad(CH['A'][1:5], 1.2, .3, .6, 14), 9.6, .48)
A.add(pad(CH['D'][1:6], 4.6, .25, 2.6, 15), 10.6, .72)             # tese
A.add(bass(midi(38), 4.0, .7), 10.65)
for i, m in enumerate([62, 66, 69, 73, 76]):
    A.add(keys(midi(m), 3.6, .42), 10.7 + i * .06, 1, .3 + .1 * i)
arpejo(A, [74, 78, 81], 11.3, .28, .33, .6)
save('abertura.wav', A, .88)

# ---------- partitura do encerramento (9 s) ----------
E = Bus(10.5)
E.add(pad(CH['G'][1:5], 4.6, 1.4, 1.4, 21), 0, .6)
E.add(bass(midi(43), 3.6, .5), .3)
arpejo(E, [71, 74, 78, 83], .55, .45, .42)
E.add(swell(1.2, .18), 3.0)
E.add(pad(CH['A'][1:5], 1.2, .4, .6, 22), 4.0, .55)
E.add(pad(CH['D'][1:6], 4.8, .4, 2.6, 23), 4.9, .7)               # assinatura
E.add(bass(midi(38), 3.8, .65), 5.0)
for i, m in enumerate([62, 66, 69, 74]):
    E.add(keys(midi(m), 3.0, .4), 5.05 + i * .07, 1, .35 + .1 * i)
arpejo(E, [74, 78, 81, 86], 5.6, .3, .3, .55)
save('encerramento.wav', E, .88)
