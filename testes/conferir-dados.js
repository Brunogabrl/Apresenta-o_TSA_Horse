/* Conferência da massa de dados: os números que aparecem em cenas diferentes precisam fechar entre si.
   Uso: node testes/conferir-dados.js   (sem dependências) */
global.window = {};
require('../assets/js/data.js');
const D = window.D, ok = [], erro = [];
const conf = (nome, cond, det = '') => (cond ? ok : erro).push(nome + (det ? ` (${det})` : ''));
const quase = (a, b) => Math.abs(a - b) < .05;
const P0 = D.painel(), P1 = D.painel(true);

conf('custo do plantel = despesas do mês', quase(P0.custoPlantel, P0.despMes), `${P0.custoPlantel.toFixed(2)} x ${P0.despMes.toFixed(2)}`);
conf('custo do plantel com a vacina = despesas com a vacina', quase(P1.custoPlantel, P1.despMes));
conf('a vacina soma exatamente o preço da dose', quase(P1.despMes - P0.despMes, D.item('vflu').preco));
conf('rateio fecha nos indiretos', quase(D.sum(D.custos().map(c => c.rateio)), D.sum(D.INDIRETOS.map(i => i[2]))));
conf('alimentação do mês = 30 × consumo diário', quase(D.sum(D.custos().map(c => c.alim)), D.sum(D.CAVALOS.map(c => D.custoDia(c.id))) * 30));
conf('ativos + em tratamento = total', P0.ativos + P0.trat === P0.total);
conf('tarefas: concluídas + pendentes + atrasadas = total', P0.tarConc + P0.tarPend + P0.tarAtr === P0.tarTot);
conf('a vacina do Imperador tira um alerta do painel', P1.vacProx === P0.vacProx - 1, `${P0.vacProx} para ${P1.vacProx}`);
conf('a vacina conclui a tarefa das 15:30', P1.tarConc === P0.tarConc + 1);
conf('estoque da vacina cai uma dose', D.estoque(true).find(e => e.id === 'vflu').saldo === D.item('vflu').saldo - 1);
conf('próxima dose 30 dias depois', D.dias(D.CASO.data, D.CASO.prox) === 30);
const oc = D.ocupacao();
conf('todo animal está em uma instalação', D.sum(oc.map(i => i.animais.length)) === D.CAVALOS.length);
conf('nenhuma instalação acima da capacidade', oc.every(i => i.animais.length <= i.cap));
conf('instalação em manutenção ou vedada está vazia', oc.filter(i => i.manut || i.vedado).every(i => !i.animais.length));
conf('toda dieta usa item do estoque', Object.values(D.DIETAS).flat().every(d => D.item(d[0])));
conf('todo registro tem responsável e tipo válidos', D.HIST.every(h => D.P[h.resp] && D.TIPOS[h.tipo] && D.cav(h.cav)));
conf('nenhum registro no futuro', D.HIST.every(h => h.data <= D.HOJE));
conf('consultas agendadas no futuro e fora de domingo', D.CONSULTAS.every(c => c.data > D.HOJE && D.sem(c.data) !== 'domingo'));
conf('aniversário do Valente é amanhã', D.dias(D.HOJE, '2026-11-30') === 1 && D.idade('2019-11-30') === '6 anos');
conf('previsão de parto da Safira = cobertura + 340 dias', D.COBERT[0].prev === D.add('2026-02-18', 340));
conf('Aurora nasceu na data do parto da Estrela', D.cav('aurora').nasc === D.COBERT[1].parto);
conf('consulta da Safira marcada até o vencimento da vacina', (() => { const v = D.vacinas().find(x => x.cav === 'safira' && x.vac === 'ehv'); const c = D.CONSULTAS.find(x => x.cav === 'safira'); return c.data <= v.prox; })());
conf('a mensagem do WhatsApp segue o briefing', D.WA.vacina(D.CASO).includes('Próxima dose: 29/12/2026') && D.WA.vacina(D.CASO).includes('Responsável: João'));
conf('receitas do mês = soma das receitas', D.receitaMes === D.sum(D.RECEITAS_MES.map(r => r[1])));

console.log(`Conferência: ${ok.length} ok, ${erro.length} com problema`);
ok.forEach(x => console.log('  ok  ' + x));
erro.forEach(x => console.log('  ERRO ' + x));
process.exit(erro.length ? 1 : 0);
