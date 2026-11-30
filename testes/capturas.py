"""Capturas de uma apresentação comercial no padrão TSA.

Uso:
  python3 capturas.py <pasta-da-apresentacao> <saida> <cena>[@tempo] ... [--w 1920 --h 1080] [--js "codigo"]
  <cena> é o número da cena (abre index.html#N em modo manual) ou "gate" para a tela inicial.
  @tempo posiciona a linha do tempo da cena em segundos; sem @tempo, captura o fim da animação.
  --js roda um trecho depois de posicionar. Para pular o filme da cena 1:
       --js "Deck.S.film && Deck.S.film.finish(); Deck.complete()"

Cuidados que vieram de erro (TSA DIESEL, 11/2026):
  - todo evaluate termina com "; 1": devolver um objeto do GSAP ou document.fonts trava o Playwright;
  - em lote o navegador de teste às vezes trava: prefira uma captura por processo (capturas.sh).
"""
import sys, asyncio, os
from playwright.async_api import async_playwright


async def uma(b, url, out, w, h, n, t, js, erros):
    ctx = await b.new_context(viewport={'width': w, 'height': h})
    pg = await ctx.new_page()
    pg.on('console', lambda m: erros.append(f'{n}@{t} {m.type}: {m.text}') if m.type == 'error' and 'Failed to load resource' not in m.text else None)
    pg.on('pageerror', lambda e: erros.append(f'{n}@{t} pageerror: {e}'))
    await pg.goto(url + ('' if n == 'gate' else '#' + n), wait_until='domcontentloaded')
    await pg.wait_for_timeout(900)
    await pg.evaluate('document.fonts.ready.then(() => 1)')
    if n != 'gate':
        if t in ('', 'fim'):
            await pg.evaluate('Deck.complete(); 1')
        else:
            await pg.evaluate(f'Deck.S.limit = Infinity; Deck.S.tl.pause(); Deck.S.tl.seek({float(t)}, false); 1')
        await pg.wait_for_timeout(450)
        if js:
            await pg.evaluate(js + '; 1')
            await pg.wait_for_timeout(600)
        await pg.evaluate("document.body.classList.add('hud-off'); 1")
    await pg.wait_for_timeout(300)
    nome = f'{"gate" if n == "gate" else "s%02d" % int(n)}-{t or "fim"}-{w}x{h}.png'
    await pg.screenshot(path=os.path.join(out, nome))
    print(nome, flush=True)
    await ctx.close()


async def main():
    a = sys.argv[1:]
    if len(a) < 3:
        print(__doc__); return
    pasta, out = a[0], a[1]
    url = 'file://' + os.path.abspath(os.path.join(pasta, 'index.html'))
    os.makedirs(out, exist_ok=True)
    w, h, js, specs, i = 1920, 1080, None, [], 2
    while i < len(a):
        if a[i] in ('--w', '--h', '--js'):
            if a[i] == '--w': w = int(a[i + 1])
            elif a[i] == '--h': h = int(a[i + 1])
            else: js = a[i + 1]
            i += 2
        else:
            specs.append(a[i]); i += 1
    erros = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for s in specs:
            n, _, t = s.partition('@')
            await uma(b, url, out, w, h, n, t, js, erros)
        await b.close()
    for e in erros: print(e)

asyncio.run(main())
