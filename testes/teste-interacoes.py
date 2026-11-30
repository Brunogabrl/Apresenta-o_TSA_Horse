"""Confere o efeito das interações (não só a ausência de erro): clica e lê a tela.
Uso: python3 teste-interacoes.py <pasta-da-apresentacao>"""
import asyncio, sys, os
from playwright.async_api import async_playwright

CASOS = {
  4: [("clk('.s4-ch .chip[data-f=trat]'); return qa('.s4-li').filter(e => e.style.display !== 'none').length", 2),
      ("clk('.s4-ch .chip[data-f=todos]'); clk('.s4-li[data-c=safira]'); return q('.s4-fh-t h3').textContent", 'Safira')],
  5: [("clk('.s5-tabs .tab[data-g=saude]'); return qa('.s5-it').every(e => e.dataset.g === 'saude') && qa('.s5-it').length > 0", True),
      ("clk('.s5-cv[data-c=trovao]'); return q('.a-crumb b').textContent", 'Trovão'),
      ("clk('.s5-tabs .tab[data-g=todos]'); clk('.s5-ax'); return new Promise(r => setTimeout(() => r(getComputedStyle(q('#s5m')).visibility), 450))", 'visible')],
  6: [("clk('.s6-c[data-c=safira][data-k=ehv]'); return q('.s6-dh b').textContent", 'Safira'),
      ("clk('.s6-f .chip[data-f=venc]'); return qa('.s6-c:not(.dim)').length", 1)],
  7: [("clk('.s7-li[data-c=duque]'); return q('.s7-dh h3').textContent", 'Duque'),
      ("clk('.s7-cf'); return !!q('.s7-tr.ok[data-t=t12]')", True)],
  8: [("clk('.s8-bar .chip[data-f=joao]'); return qa('.s8-tk').every(e => e.dataset.r === 'joao')", True),
      ("clk('.s8-bar .chip[data-f=todos]'); const n = qa('.s8-ok .s8-tk').length; clk('.s8-pe .s8-tk[data-live]'); return qa('.s8-ok .s8-tk').length - n", 1)],
  9: [("clk('.s9-map [data-u=P2]'); return q('.s9-dh h3').textContent", 'Piquete 2 · maternidade'),
      ("clk('.s9-ab[data-a=safira]'); clk('.s9-dest[data-d=B06]'); return !!q('.s9-b[data-u=B06] .hava')", True)],
  10: [("clk('.s10-cb tr[data-i=\"1\"]'); return q('.s10-gh h3').textContent", 'Estrela'),
       ("clk('.s10-no[data-c=imperador]'); return q('.s10-mini b').textContent", 'Imperador')],
  11: [("clk('.s11-f .chip[data-c=Feno]'); return qa('.s11-t tr[data-cat]').filter(e => e.style.display !== 'none').length", 2),
       ("clk('.s11-gp'); return !!q('.s11-ok')", True)],
  12: [("const n = qa('.s12-mais .wa-m').length; clk('.s12-ty[data-k=ocorrencia]'); return qa('.s12-mais .wa-m.alerta').length > 0 && qa('.s12-mais .wa-m').length === n + 1", True)],
  13: [("clk('.s13-tabs .tab[data-t=custo]'); clk('.s13-ct tr[data-c=aurora]'); return q('.s13-ah h3').textContent", 'Aurora'),
       ("clk('.s13-tabs .tab[data-t=receber]'); return q('.s13-b').textContent.includes('Marina Couto')", True)],
  14: [("const a = q('.s14-k2 .kpi.hero b').textContent; clk('.s14-bar .chip[data-p=s]'); return a !== q('.s14-k2 .kpi.hero b').textContent", True),
       ("clk('.s14-rb[data-r=\"6\"]'); return new Promise(r => setTimeout(() => r(q('#s14mt').textContent + '|' + getComputedStyle(q('#s14m')).visibility), 450))", 'Ocupação de baias|visible')],
}
PRE = "const S = document.querySelector('.scene'), q = s => S.querySelector(s), qa = s => Array.from(S.querySelectorAll(s)), clk = s => { const e = q(s); if (!e) throw new Error('não achei ' + s); e.click(); };"


async def main(pasta):
    url = 'file://' + os.path.abspath(os.path.join(pasta, 'index.html'))
    falhas = 0
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for n, casos in CASOS.items():
            pg = await b.new_page(viewport={'width': 1920, 'height': 1080})
            erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
            await pg.goto(f'{url}#{n}'); await pg.wait_for_timeout(900)
            for _ in range(8):
                await pg.evaluate('Deck.complete(); 1'); await pg.wait_for_timeout(60)
            for js, esperado in casos:
                try:
                    r = await pg.evaluate(f'(() => {{ {PRE} {js}; }})()')
                except Exception as e:
                    r = f'erro: {str(e)[:120]}'
                await pg.wait_for_timeout(250)
                certo = r == esperado
                falhas += not certo
                print(f"cena {n:2d} {'ok  ' if certo else 'FALHA'} {js.split(';')[0][:70]} -> {r!r}")
            for e in erros: print('   pageerror', e); falhas += 1
            await pg.close()
        await b.close()
    print('falhas:', falhas)

asyncio.run(main(sys.argv[1]))
