"""Teste de uma apresentação comercial no padrão TSA: etapas, cliques e erros de console, cena por cena.

Uso:
  python3 teste-cenas.py <pasta-da-apresentacao> <cena>          testa uma cena
  python3 teste-cenas.py <pasta-da-apresentacao> --fluxo         clica em Iniciar e confere o filme e a cena 1
  for n in $(seq 1 16); do timeout 40 python3 teste-cenas.py <pasta> $n; done

Por cena: percorre todas as etapas, conclui a animação, clica em até 14 elementos [data-live], volta uma etapa
(o motor reconstrói a cena) e lista erros e avisos do console. O esperado é "msgs=0" em todas.
"""
import asyncio, sys, os
from playwright.async_api import async_playwright


async def cena(pg, url, n):
    msgs = []
    pg.on('console', lambda m: msgs.append(f'{m.type}: {m.text[:160]}') if m.type in ('error', 'warning') and 'Failed to load resource' not in m.text else None)
    pg.on('pageerror', lambda e: msgs.append(f'PAGEERROR: {e}'))
    await pg.goto(url + '#' + n, wait_until='domcontentloaded'); await pg.wait_for_timeout(900)
    etapas = await pg.evaluate('Deck.steps().length')
    for _ in range(etapas + 2):
        await pg.evaluate('Deck.complete(); 1'); await pg.wait_for_timeout(120)
    vivos = await pg.evaluate("document.querySelectorAll('.scene [data-live]').length")
    for i in range(min(vivos, 14)):
        await pg.evaluate(f"(() => {{ const e = document.querySelectorAll('.scene [data-live]')[{i}]; if (e) e.click(); return 1; }})()")
        await pg.wait_for_timeout(120)
    await pg.keyboard.press('ArrowLeft'); await pg.wait_for_timeout(400)
    await pg.evaluate('Deck.complete(); 1'); await pg.wait_for_timeout(200)
    print(f'cena {n}: etapas={etapas} interativos={vivos} msgs={len(msgs)}', flush=True)
    for m in sorted(set(msgs)): print('   ', m)


async def fluxo(pg, url):
    erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    await pg.goto(url, wait_until='domcontentloaded'); await pg.wait_for_timeout(800)
    await pg.click('#start-narr'); await pg.wait_for_timeout(5000)
    print('aos 5 s:', await pg.evaluate("JSON.stringify({filme: !!Deck.S.film, arquivo: document.getElementById('film-video').currentSrc.split('/').pop(), t: document.getElementById('film-video').currentTime})"))
    await pg.wait_for_timeout(14000)
    print('depois do filme:', await pg.evaluate("JSON.stringify({filme: !!Deck.S.film, cena: Deck.S.i + 1})"))
    print('erros:', erros)


async def main():
    if len(sys.argv) < 3:
        print(__doc__); return
    url = 'file://' + os.path.abspath(os.path.join(sys.argv[1], 'index.html'))
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080})
        if sys.argv[2] == '--fluxo': await fluxo(pg, url)
        else: await cena(pg, url, sys.argv[2])
        await b.close()

asyncio.run(main())
