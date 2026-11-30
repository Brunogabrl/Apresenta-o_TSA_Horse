/* Massa de dados ilustrativa: a única fonte de verdade da apresentação.
   Uma fazenda fictícia com 10 animais. Pessoas, registros, fornecedores e valores são inventados.
   Indicadores, custos, alertas, ocupação, estoque e resumos são CALCULADOS aqui a partir dos registros:
   mude a origem, nunca a tela. "Hoje" é domingo, 29/11/2026, 15h20 (rotina de fazenda não para no domingo). */
window.D = (function () {
  const HOJE = '2026-11-29', AGORA = '15:20';
  /* O cliente: a marca aparece no sistema, no haras e no WhatsApp (autorizado pelo Bruno em 30/11/2026) */
  const FAZENDA = { nome: 'Fazenda Prosperidade', curto: 'Prosperidade', logo: 'assets/img/cliente/prosperidade.png' };

  /* ---------- datas ---------- */
  const dt = s => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const iso = x => x.toISOString().slice(0, 10);
  const add = (s, n) => { const x = dt(s); x.setUTCDate(x.getUTCDate() + n); return iso(x); };
  const dias = (a, b) => Math.round((dt(b) - dt(a)) / 864e5);           // de a até b
  const br = s => s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4);
  const brc = s => s.slice(8, 10) + '/' + s.slice(5, 7);
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const MESL = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const ext = s => `${+s.slice(8, 10)} de ${MESL[+s.slice(5, 7) - 1]} de ${s.slice(0, 4)}`;
  const SEM = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const sem = s => SEM[dt(s).getUTCDay()];
  const idade = (nasc, ref = HOJE) => {
    let a = +ref.slice(0, 4) - +nasc.slice(0, 4), m = +ref.slice(5, 7) - +nasc.slice(5, 7);
    if (+ref.slice(8, 10) < +nasc.slice(8, 10)) m--;
    if (m < 0) { a--; m += 12; }
    return a ? `${a} ${a > 1 ? 'anos' : 'ano'}` : `${m} ${m > 1 ? 'meses' : 'mês'}`;
  };
  const sum = a => a.reduce((x, y) => x + y, 0);
  const r2 = v => Math.round(v * 100) / 100;

  /* ---------- equipe (fictícia) ---------- */
  const P = {
    prop:   { id: 'prop', ini: 'PR', nome: 'Proprietário', funcao: 'Proprietário', perfil: 'Acesso total' },
    antonio:{ id: 'antonio', ini: 'AF', nome: 'Antônio Ferreira', funcao: 'Gerente da fazenda', perfil: 'Gestão operacional', sal: 4200 },
    joao:   { id: 'joao', ini: 'JB', nome: 'João Batista', funcao: 'Tratador', perfil: 'Tratador', sal: 2300 },
    marcos: { id: 'marcos', ini: 'ML', nome: 'Marcos Lima', funcao: 'Tratador', perfil: 'Tratador', sal: 2300 },
    rafael: { id: 'rafael', ini: 'RS', nome: 'Rafael Souza', funcao: 'Treinador', perfil: 'Treinador', sal: 3100 },
    seb:    { id: 'seb', ini: 'SR', nome: 'Sebastião Rocha', funcao: 'Serviços gerais', perfil: 'Manutenção', sal: 2000 },
    luciana:{ id: 'luciana', ini: 'LP', nome: 'Dra. Luciana Prado', funcao: 'Médica-veterinária', perfil: 'Veterinária (externa)' },
    paulo:  { id: 'paulo', ini: 'PN', nome: 'Paulo Neves', funcao: 'Ferrador', perfil: 'Prestador (externo)' }
  };
  const ENCARGOS = .30;

  /* Perfis de acesso: o que cada função vê e registra. 'Sem acesso' vira um cadeado na tela. */
  const MODS = ['Plantel', 'Histórico', 'Saúde', 'Alimentação', 'Manejo', 'Instalações', 'Reprodução', 'Estoque', 'Financeiro', 'Relatórios'];
  const PERFIS = [
    ['Proprietário', ['Total', 'Total', 'Total', 'Total', 'Total', 'Total', 'Total', 'Total', 'Total', 'Total']],
    ['Gerente da fazenda', ['Total', 'Total', 'Total', 'Total', 'Total', 'Total', 'Total', 'Total', 'Despesas', 'Operacionais']],
    ['Tratador', ['Consulta', 'Registra', 'Registra', 'Registra', 'Registra', 'Registra', 'Consulta', 'Baixa', 'Sem acesso', 'Sem acesso']],
    ['Treinador', ['Consulta', 'Registra', 'Consulta', 'Consulta', 'Registra', 'Consulta', 'Sem acesso', 'Sem acesso', 'Sem acesso', 'Sem acesso']],
    ['Veterinária', ['Consulta', 'Registra', 'Total', 'Consulta', 'Consulta', 'Consulta', 'Total', 'Consulta', 'Sem acesso', 'Saúde']]
  ];

  /* ---------- instalações ---------- */
  const INST = [
    { id: 'B01', nome: 'Baia 01', tipo: 'baia', cap: 1, limpeza: '2026-11-29', obs: 'Em manutenção: troca do bebedouro automático', manut: true },
    { id: 'B02', nome: 'Baia 02', tipo: 'baia', cap: 1, limpeza: '2026-11-29' },
    { id: 'B03', nome: 'Baia 03', tipo: 'baia', cap: 1, limpeza: '2026-11-29' },
    { id: 'B04', nome: 'Baia 04', tipo: 'baia', cap: 1, limpeza: '2026-11-29' },
    { id: 'B05', nome: 'Baia 05', tipo: 'baia', cap: 1, limpeza: '2026-11-29' },
    { id: 'B06', nome: 'Baia 06', tipo: 'baia', cap: 1, limpeza: '2026-11-28', obs: 'Limpa e disponível' },
    { id: 'B07', nome: 'Baia 07', tipo: 'baia', cap: 1, limpeza: '2026-11-29' },
    { id: 'B08', nome: 'Baia 08 · maternidade', tipo: 'baia', cap: 1, limpeza: '2026-11-27', obs: 'Reservada para o parto da Safira (jan/2027)' },
    { id: 'P1', nome: 'Piquete 1', tipo: 'piquete', cap: 3, area: 2, uso: 'Machos' },
    { id: 'P2', nome: 'Piquete 2 · maternidade', tipo: 'piquete', cap: 4, area: 3, uso: 'Éguas e potros' },
    { id: 'P3', nome: 'Piquete 3', tipo: 'piquete', cap: 3, area: 2.5, uso: 'Lazer e sênior' },
    { id: 'P4', nome: 'Piquete 4', tipo: 'piquete', cap: 3, area: 2, uso: 'Descanso da pastagem', obs: 'Vedado para rebrota até 15/12', vedado: true }
  ];

  /* ---------- plantel (fictício) ---------- */
  const CAVALOS = [
    { id: 'imperador', marcas: ['estrela'], resenha: 'Estrela na fronte', nome: 'Imperador', raca: 'Mangalarga Marchador', sexo: 'Macho', cat: 'Garanhão', nasc: '2017-03-12', pelagem: 'Baio', registro: 'MM 184552', chip: '982 000 411 527 306', origem: 'Adquirido em 2021, criatório em Minas Gerais', dono: 'Próprio', local: 'B03', situ: 'Ativo', peso: 470, altura: '1,52 m', obs: 'Temperamento dócil. Garanhão em temporada de reprodução.', alergia: 'Nenhuma conhecida', pai: 'Soberano', mae: 'Bonança' },
    { id: 'relampago', marcas: [], resenha: 'Sem marcas brancas', nome: 'Relâmpago', raca: 'Quarto de Milha', sexo: 'Macho castrado', cat: 'Esporte', nasc: '2018-09-04', pelagem: 'Preto', registro: 'QM 77310', chip: '982 000 411 530 118', origem: 'Adquirido em 2022, leilão regional', dono: 'Próprio', local: 'B05', situ: 'Em treinamento', peso: 520, altura: '1,50 m', obs: 'Treino de rédeas cinco vezes por semana.', alergia: 'Nenhuma conhecida' },
    { id: 'safira', marcas: [], resenha: 'Tordilha sem marcas', nome: 'Safira', raca: 'Mangalarga Marchador', sexo: 'Fêmea', cat: 'Matriz', nasc: '2015-10-21', pelagem: 'Tordilha', registro: 'MM 171903', chip: '982 000 411 498 662', origem: 'Adquirida em 2019', dono: 'Próprio', local: 'P2', situ: 'Gestante', peso: 455, altura: '1,48 m', obs: 'Gestação confirmada por ultrassom em 04/03/2026.', alergia: 'Nenhuma conhecida', pai: 'Talismã', mae: 'Serena' },
    { id: 'estrela', marcas: ['frente', 'PE'], resenha: 'Frente aberta e calçado posterior esquerdo', nome: 'Estrela', raca: 'Mangalarga Marchador', sexo: 'Fêmea', cat: 'Matriz', nasc: '2014-08-02', pelagem: 'Alazã', registro: 'MM 166240', chip: '982 000 411 487 205', origem: 'Adquirida em 2018', dono: 'Próprio', local: 'P2', situ: 'Com potra ao pé', peso: 448, altura: '1,47 m', obs: 'Em lactação. Nova cobertura planejada para janeiro de 2027.', alergia: 'Nenhuma conhecida', pai: 'Faísca', mae: 'Joia' },
    { id: 'campeiro', marcas: ['estrela'], resenha: 'Estrela na fronte', nome: 'Campeiro', raca: 'Crioulo', sexo: 'Macho castrado', cat: 'Trabalho', nasc: '2016-01-15', pelagem: 'Castanho', registro: 'CR 52871', chip: '982 000 411 502 940', origem: 'Adquirido em 2020', dono: 'Próprio', local: 'B07', situ: 'Em tratamento', peso: 430, altura: '1,44 m', obs: 'Claudicação leve no membro anterior esquerdo desde 24/11. Em repouso na baia.', alergia: 'Sensibilidade a penicilina' },
    { id: 'valente', marcas: ['frente', 'AE'], resenha: 'Frente aberta e calçado anterior esquerdo', nome: 'Valente', raca: 'Quarto de Milha', sexo: 'Macho', cat: 'Esporte', nasc: '2019-11-30', pelagem: 'Alazão', registro: 'QM 81544', chip: '982 000 411 533 071', origem: 'Nascido na propriedade', dono: 'Próprio', local: 'P1', situ: 'Ativo', peso: 505, altura: '1,51 m', obs: 'Completa 7 anos amanhã.', alergia: 'Nenhuma conhecida' },
    { id: 'princesa', marcas: ['frente'], resenha: 'Frente aberta', nome: 'Princesa', raca: 'Mangalarga Marchador', sexo: 'Fêmea', cat: 'Hospedada', nasc: '2020-05-09', pelagem: 'Palomino', registro: 'MM 190277', chip: '982 000 411 541 336', origem: 'Hospedagem desde março de 2025', dono: 'Terceiro · Marina Couto', local: 'B02', situ: 'Ativo', peso: 440, altura: '1,49 m', obs: 'Animal hospedado. Pensão mensal com trato completo.', alergia: 'Nenhuma conhecida' },
    { id: 'aurora', marcas: ['frente', 'PE'], resenha: 'Frente aberta e calçado posterior esquerdo', nome: 'Aurora', raca: 'Mangalarga Marchador', sexo: 'Fêmea', cat: 'Potra', nasc: '2026-08-20', pelagem: 'Alazã', registro: 'Em registro', chip: '982 000 411 566 014', origem: 'Nascida na propriedade', dono: 'Próprio', local: 'P2', situ: 'Ao pé da mãe', peso: 165, altura: '1,05 m', obs: 'Filha de Imperador e Estrela. Desmame previsto para fevereiro de 2027.', alergia: 'Nenhuma conhecida', pai: 'imperador', mae: 'estrela' },
    { id: 'duque', marcas: ['frente', 'AE', 'PE'], resenha: 'Frente aberta e calçados esquerdos', nome: 'Duque', raca: 'Brasileiro de Hipismo', sexo: 'Macho castrado', cat: 'Lazer', nasc: '2012-06-18', pelagem: 'Alazão', registro: 'BH 40218', chip: '982 000 411 460 873', origem: 'Adquirido em 2017', dono: 'Próprio', local: 'P3', situ: 'Ativo', peso: 540, altura: '1,63 m', obs: 'Animal sênior. Dieta com ração para idosos.', alergia: 'Nenhuma conhecida' },
    { id: 'trovao', marcas: ['estrela', 'PE'], resenha: 'Estrela e calçado posterior esquerdo', nome: 'Trovão', raca: 'Quarto de Milha', sexo: 'Macho', cat: 'Esporte', nasc: '2021-04-27', pelagem: 'Castanho', registro: 'QM 86102', chip: '982 000 411 552 489', origem: 'Adquirido em 2024', dono: 'Próprio', local: 'B04', situ: 'Em tratamento', peso: 490, altura: '1,49 m', obs: 'Corte superficial no boleto posterior direito em 28/11. Curativo diário.', alergia: 'Nenhuma conhecida' }
  ];
  const cav = id => CAVALOS.find(c => c.id === id);
  const inst = id => INST.find(i => i.id === id);
  const SITU_CLS = { 'Ativo': 'ok', 'Em treinamento': 'info', 'Gestante': 'run', 'Com potra ao pé': 'run', 'Ao pé da mãe': 'run', 'Em tratamento': 'warn' };
  const STATUS_CLS = Object.assign({}, SITU_CLS, { 'Concluída': 'ok', 'Pendente': 'info', 'Atrasada': 'bad', 'Em dia': 'ok', 'Vence hoje': 'warn', 'Vencida': 'bad', 'Próxima': 'warn', 'Agendada': 'info', 'Em curso': 'warn', 'Pago': 'ok', 'Recebido': 'ok', 'A pagar': 'info', 'A receber': 'info', 'Abaixo do mínimo': 'bad', 'Repor em breve': 'warn', 'Normal': 'ok' });
  /* Unidade animal para rateio de custos indiretos: potro ao pé conta meia unidade */
  const UA = c => c.cat === 'Potra' ? .5 : 1;

  /* ---------- estoque e preços (fictícios) ---------- */
  const FORN = { agro: 'Agropecuária Santa Clara', feno: 'Feno Bom Retiro', vet: 'Distribuidora VetCampo', mad: 'Madeireira Serra Leste' };
  const ESTOQUE = [
    { id: 'manut', curto: 'Ração manutenção', nome: 'Ração manutenção 12%', cat: 'Rações', un: 'kg', emb: 'saco 40 kg', preco: 96 / 40, saldo: 260, min: 200, forn: 'agro' },
    { id: 'cresc', curto: 'Ração reprodução', nome: 'Ração reprodução e potros 16%', cat: 'Rações', un: 'kg', emb: 'saco 40 kg', preco: 118 / 40, saldo: 150, min: 180, forn: 'agro' },
    { id: 'esporte', curto: 'Ração performance', nome: 'Ração alta performance 14%', cat: 'Rações', un: 'kg', emb: 'saco 40 kg', preco: 132 / 40, saldo: 340, min: 200, forn: 'agro' },
    { id: 'senior', curto: 'Ração sênior', nome: 'Ração sênior', cat: 'Rações', un: 'kg', emb: 'saco 40 kg', preco: 128 / 40, saldo: 95, min: 80, forn: 'agro' },
    { id: 'tifton', curto: 'Feno Tifton', nome: 'Feno de Tifton 85', cat: 'Feno', un: 'kg', emb: 'fardo 12 kg', preco: 38 / 12, saldo: 744, min: 500, forn: 'feno' },
    { id: 'alfafa', curto: 'Feno de alfafa', nome: 'Feno de alfafa', cat: 'Feno', un: 'kg', emb: 'fardo 20 kg', preco: 118 / 20, saldo: 80, min: 100, forn: 'feno' },
    { id: 'sal', curto: 'Sal mineral', nome: 'Sal mineral equino', cat: 'Suplementos', un: 'kg', emb: 'saco 25 kg', preco: 165 / 25, saldo: 38, min: 15, forn: 'agro' },
    { id: 'artic', curto: 'Suplemento articular', nome: 'Suplemento articular', cat: 'Suplementos', un: 'kg', emb: 'pote 1 kg', preco: 210, saldo: 2.4, min: 1, forn: 'vet' },
    { id: 'oleo', curto: 'Óleo vegetal', nome: 'Óleo vegetal', cat: 'Suplementos', un: 'L', emb: 'galão 20 L', preco: 190 / 20, saldo: 14, min: 5, forn: 'agro' },
    { id: 'biotina', curto: 'Biotina', nome: 'Biotina para cascos', cat: 'Suplementos', un: 'kg', emb: 'pote 500 g', preco: 95 / .5, saldo: .7, min: .25, forn: 'vet' },
    { id: 'vflu', nome: 'Vacina contra influenza equina', cat: 'Medicamentos', un: 'dose', emb: 'dose', preco: 68, saldo: 3, min: 2, forn: 'vet' },
    { id: 'vehv', nome: 'Vacina contra herpesvírus equino', cat: 'Medicamentos', un: 'dose', emb: 'dose', preco: 92, saldo: 1, min: 1, forn: 'vet' },
    { id: 'vtri', nome: 'Vacina encefalomielite e tétano', cat: 'Medicamentos', un: 'dose', emb: 'dose', preco: 54, saldo: 4, min: 2, forn: 'vet' },
    { id: 'vraiva', nome: 'Vacina antirrábica', cat: 'Medicamentos', un: 'dose', emb: 'dose', preco: 24, saldo: 5, min: 2, forn: 'vet' },
    { id: 'verm', nome: 'Vermífugo oral (bisnaga)', cat: 'Medicamentos', un: 'un', emb: 'bisnaga', preco: 48, saldo: 6, min: 4, forn: 'vet' },
    { id: 'fenil', nome: 'Anti-inflamatório (fenilbutazona)', cat: 'Medicamentos', un: 'frasco', emb: 'frasco', preco: 64, saldo: 1, min: 1, forn: 'vet' },
    { id: 'cicat', nome: 'Spray cicatrizante', cat: 'Medicamentos', un: 'un', emb: 'frasco 200 ml', preco: 42, saldo: 2, min: 1, forn: 'vet' },
    { id: 'marav', nome: 'Maravalha para cama', cat: 'Limpeza', un: 'fardo', emb: 'fardo 20 kg', preco: 28, saldo: 18, min: 20, forn: 'mad' },
    { id: 'desinf', nome: 'Desinfetante de baias', cat: 'Limpeza', un: 'L', emb: 'galão 5 L', preco: 56 / 5, saldo: 12, min: 5, forn: 'agro' },
    { id: 'cabresto', nome: 'Cabresto de nylon', cat: 'Equipamentos', un: 'un', emb: 'unidade', preco: 65, saldo: 4, min: 2, forn: 'agro' }
  ];
  const item = id => ESTOQUE.find(e => e.id === id);

  /* ---------- dietas individuais: quantidade por dia e horários ---------- */
  const H3 = ['06:30', '11:30', '17:00'], H2 = ['06:30', '17:00'], HF = ['06:30', '17:00', '21:00'];
  const DIETAS = {
    imperador: [['manut', 4.5, H3, 'Ajuste de +0,5 kg na temporada de cobertura'], ['tifton', 8, HF], ['sal', .06, H2], ['oleo', .1, H2]],
    relampago: [['esporte', 5, H3], ['tifton', 9, HF], ['alfafa', 1, ['17:00']], ['sal', .06, H2], ['artic', .03, ['06:30']]],
    safira:    [['cresc', 4, H3, 'Terço final da gestação'], ['alfafa', 2, H2], ['tifton', 7, HF], ['sal', .06, H2]],
    estrela:   [['cresc', 5, H3, 'Lactação'], ['alfafa', 2, H2], ['tifton', 6, HF], ['sal', .07, H2]],
    campeiro:  [['manut', 3, H3, 'Reduzida durante o repouso'], ['tifton', 8, HF], ['sal', .05, H2], ['artic', .03, ['06:30']]],
    valente:   [['esporte', 4, H3], ['tifton', 8, HF], ['sal', .06, H2]],
    princesa:  [['manut', 3.5, H3], ['tifton', 8, HF], ['sal', .05, H2], ['biotina', .015, ['06:30']]],
    aurora:    [['cresc', 1.5, H2, 'Cocho privativo para potros'], ['alfafa', .5, ['17:00']]],
    duque:     [['senior', 4, H3, 'Ração para idosos, umedecida'], ['tifton', 7, HF], ['oleo', .2, H2], ['artic', .03, ['06:30']]],
    trovao:    [['esporte', 4, H3], ['tifton', 8, HF], ['sal', .06, H2]]
  };
  const dieta = id => DIETAS[id].map(([it, q, h, nota]) => { const e = item(it); return { it, nome: e.nome, curto: e.curto || e.nome, cat: e.cat, un: e.un, q, h, nota, dia: q * e.preco }; });
  const custoDia = id => sum(dieta(id).map(x => x.dia));
  /* Consumo diário do plantel por item: alimenta o estoque (dias de cobertura) */
  const consumo = {};
  Object.keys(DIETAS).forEach(id => DIETAS[id].forEach(([it, q]) => { consumo[it] = (consumo[it] || 0) + q; }));
  consumo.marav = 5 / 2;   // cinco baias ocupadas, um fardo por baia a cada dois dias
  consumo.desinf = .3;

  /* ---------- histórico: tudo o que aconteceu com cada animal ---------- */
  /* tipo: vacina, medicamento, consulta, exame, alimentacao, movimentacao, cuidado, ferrageamento, treino, ocorrencia, reproducao */
  const HIST = [
    // Imperador
    { cav: 'imperador', data: '2026-11-28', hora: '08:10', tipo: 'cuidado', tit: 'Banho e escovação', desc: 'Banho com xampu neutro e escovação completa. Cascos limpos.', resp: 'joao' },
    { cav: 'imperador', data: '2026-11-27', hora: '16:00', tipo: 'treino', tit: 'Exercício leve no redondel', desc: '30 minutos ao passo e trote. Sem alterações.', resp: 'rafael' },
    { cav: 'imperador', data: '2026-11-25', hora: '09:20', tipo: 'ferrageamento', tit: 'Ferrageamento completo', desc: 'Troca das quatro ferraduras e casqueamento.', resp: 'paulo', custo: 280 },
    { cav: 'imperador', data: '2026-11-21', hora: '10:00', tipo: 'consulta', tit: 'Avaliação andrológica', desc: 'Exame clínico e reprodutivo antes da temporada. Apto para cobertura.', resp: 'luciana', custo: 650, anexo: ['Laudo andrológico.pdf'] },
    { cav: 'imperador', data: '2026-11-21', hora: '10:40', tipo: 'exame', tit: 'Espermograma', desc: 'Coleta para análise de motilidade e concentração. Resultado dentro do esperado.', resp: 'luciana', custo: 420, anexo: ['Espermograma.pdf', 'Foto da coleta.jpg'] },
    { cav: 'imperador', data: '2026-11-18', hora: '07:00', tipo: 'alimentacao', tit: 'Ajuste de dieta', desc: 'Ração de manutenção de 4 kg para 4,5 kg por dia durante a temporada de cobertura.', resp: 'antonio' },
    { cav: 'imperador', data: '2026-11-14', hora: '08:30', tipo: 'reproducao', tit: 'Coleta para inseminação · égua Jade', desc: 'Sêmen fresco para inseminação de égua de terceiro.', resp: 'luciana' },
    { cav: 'imperador', data: '2026-11-12', hora: '06:40', tipo: 'movimentacao', tit: 'Piquete 1 para Baia 03', desc: 'Preparação para a temporada de reprodução.', resp: 'marcos' },
    { cav: 'imperador', data: '2026-11-05', hora: '08:00', tipo: 'medicamento', tit: 'Vermífugo oral', desc: 'Ivermectina com praziquantel, dose para 470 kg.', resp: 'joao', custo: 48 },
    { cav: 'imperador', data: '2026-10-09', hora: '15:10', tipo: 'ocorrencia', tit: 'Escoriação leve no costado', desc: 'Atrito na cerca do piquete. Limpeza e pomada. Cicatrizado em 5 dias.', resp: 'marcos' },
    { cav: 'imperador', data: '2026-06-02', hora: '09:00', tipo: 'vacina', tit: 'Vacina contra influenza equina', desc: 'Reforço semestral.', resp: 'joao', custo: 68, lote: 'FLU-2605' },
    { cav: 'imperador', data: '2026-03-15', hora: '09:30', tipo: 'vacina', tit: 'Encefalomielite e tétano', desc: 'Dose anual.', resp: 'luciana', custo: 54 },
    { cav: 'imperador', data: '2026-03-15', hora: '09:35', tipo: 'vacina', tit: 'Vacina antirrábica', desc: 'Dose anual.', resp: 'luciana', custo: 24 },
    // Relâmpago
    { cav: 'relampago', data: '2026-11-29', hora: '10:00', tipo: 'treino', tit: 'Trabalho de rédeas', desc: '40 minutos no redondel. Boa resposta.', resp: 'rafael' },
    { cav: 'relampago', data: '2026-11-20', hora: '09:00', tipo: 'ferrageamento', tit: 'Ferrageamento dianteiro', desc: 'Ferraduras de alumínio nas mãos.', resp: 'paulo', custo: 190 },
    { cav: 'relampago', data: '2026-11-10', hora: '14:00', tipo: 'exame', tit: 'Raio X dos boletos', desc: 'Controle preventivo de atleta. Sem alterações.', resp: 'luciana', custo: 380, anexo: ['Raio X boletos.pdf'] },
    { cav: 'relampago', data: '2026-09-06', hora: '08:00', tipo: 'medicamento', tit: 'Vermífugo oral', desc: 'Dose para 520 kg.', resp: 'joao', custo: 48 },
    // Safira
    { cav: 'safira', data: '2026-11-16', hora: '09:30', tipo: 'consulta', tit: 'Acompanhamento gestacional', desc: 'Nono mês. Feto ativo, égua em boa condição corporal.', resp: 'luciana', custo: 380, anexo: ['Ultrassom 16-11.jpg'] },
    { cav: 'safira', data: '2026-10-03', hora: '09:00', tipo: 'vacina', tit: 'Herpesvírus equino · 7º mês', desc: 'Protocolo de gestação.', resp: 'luciana', custo: 92 },
    { cav: 'safira', data: '2026-03-04', hora: '10:00', tipo: 'exame', tit: 'Ultrassom de confirmação', desc: 'Gestação confirmada aos 14 dias.', resp: 'luciana', custo: 280, anexo: ['Ultrassom 04-03.jpg'] },
    { cav: 'safira', data: '2026-02-18', hora: '07:30', tipo: 'reproducao', tit: 'Cobertura por Imperador', desc: 'Monta controlada.', resp: 'antonio' },
    // Estrela e Aurora
    { cav: 'estrela', data: '2026-11-22', hora: '08:00', tipo: 'cuidado', tit: 'Casqueamento', desc: 'Casqueamento de rotina.', resp: 'paulo', custo: 90 },
    { cav: 'estrela', data: '2026-08-20', hora: '03:40', tipo: 'reproducao', tit: 'Parto: nasceu Aurora', desc: 'Parto normal na Baia 08. Potra mamou em 1h10.', resp: 'marcos' },
    { cav: 'aurora', data: '2026-11-19', hora: '08:30', tipo: 'medicamento', tit: 'Vermífugo para potros', desc: 'Primeira dose do protocolo de potros.', resp: 'joao', custo: 48 },
    { cav: 'aurora', data: '2026-11-19', hora: '09:00', tipo: 'consulta', tit: 'Avaliação de crescimento', desc: '165 kg aos três meses. Desenvolvimento adequado.', resp: 'luciana', custo: 220 },
    { cav: 'aurora', data: '2026-08-20', hora: '03:40', tipo: 'reproducao', tit: 'Nascimento', desc: 'Filha de Imperador e Estrela. 48 kg ao nascer.', resp: 'marcos' },
    // Campeiro
    { cav: 'campeiro', data: '2026-11-29', hora: '08:05', tipo: 'medicamento', tit: 'Anti-inflamatório · dose da manhã', desc: 'Fenilbutazona oral, 2,2 mg/kg. Dia 6 de 7.', resp: 'joao' },
    { cav: 'campeiro', data: '2026-11-24', hora: '11:20', tipo: 'consulta', tit: 'Atendimento por claudicação', desc: 'Claudicação grau 1 no membro anterior esquerdo. Repouso e anti-inflamatório por 7 dias.', resp: 'luciana', custo: 420, anexo: ['Receita.pdf'] },
    { cav: 'campeiro', data: '2026-11-24', hora: '11:50', tipo: 'movimentacao', tit: 'Piquete 1 para Baia 07', desc: 'Repouso em baia durante o tratamento.', resp: 'marcos' },
    { cav: 'campeiro', data: '2026-11-24', hora: '12:00', tipo: 'medicamento', tit: 'Início do anti-inflamatório', desc: 'Atenção: sensibilidade a penicilina registrada na ficha.', resp: 'luciana', custo: 64 },
    { cav: 'campeiro', data: '2026-11-24', hora: '07:10', tipo: 'ocorrencia', tit: 'Mancando ao sair da baia', desc: 'Observado no trato da manhã. Veterinária acionada.', resp: 'joao' },
    // Valente
    { cav: 'valente', data: '2026-11-26', hora: '16:30', tipo: 'treino', tit: 'Trabalho de tambor', desc: '3 passadas cronometradas.', resp: 'rafael' },
    { cav: 'valente', data: '2026-11-05', hora: '07:30', tipo: 'movimentacao', tit: 'Baia 06 para Piquete 1', desc: 'Retorno ao piquete após a prova.', resp: 'marcos' },
    { cav: 'valente', data: '2026-11-03', hora: '09:00', tipo: 'ferrageamento', tit: 'Ferrageamento completo', desc: 'Quatro ferraduras.', resp: 'paulo', custo: 280 },
    // Princesa
    { cav: 'princesa', data: '2026-11-29', hora: '09:00', tipo: 'cuidado', tit: 'Banho e escovação', desc: 'Banho completo e tratamento de crina.', resp: 'marcos' },
    { cav: 'princesa', data: '2026-11-15', hora: '08:00', tipo: 'cuidado', tit: 'Casqueamento', desc: 'Casqueamento de rotina.', resp: 'paulo', custo: 90 },
    // Duque
    { cav: 'duque', data: '2026-11-10', hora: '07:00', tipo: 'movimentacao', tit: 'Piquete 4 para Piquete 3', desc: 'Rodízio de pastagem.', resp: 'marcos' },
    { cav: 'duque', data: '2026-11-08', hora: '10:00', tipo: 'consulta', tit: 'Odontologia equina', desc: 'Nivelamento dentário anual.', resp: 'luciana', custo: 350 },
    // Trovão
    { cav: 'trovao', data: '2026-11-29', hora: '08:00', tipo: 'medicamento', tit: 'Curativo do boleto', desc: 'Limpeza com soro e spray cicatrizante. Boa evolução.', resp: 'joao' },
    { cav: 'trovao', data: '2026-11-28', hora: '18:42', tipo: 'ocorrencia', tit: 'Corte superficial no boleto', desc: 'Corte de 3 cm no boleto posterior direito, sem sangramento ativo. Curativo feito e animal levado para a Baia 04.', resp: 'marcos', destaque: true, anexo: ['Foto do ferimento.jpg'] },
    { cav: 'trovao', data: '2026-11-28', hora: '18:55', tipo: 'movimentacao', tit: 'Piquete 3 para Baia 04', desc: 'Observação após a ocorrência.', resp: 'marcos' },
    { cav: 'trovao', data: '2026-11-28', hora: '19:00', tipo: 'medicamento', tit: 'Spray cicatrizante', desc: 'Primeira aplicação.', resp: 'marcos', custo: 42 }
  ];
  const TIPOS = {
    vacina: ['Vacina', 'seringa', 'saude'], medicamento: ['Medicamento', 'pilulas', 'saude'], consulta: ['Consulta', 'esteto', 'saude'], exame: ['Exame', 'tubo', 'saude'],
    alimentacao: ['Alimentação', 'trigo', 'alim'], movimentacao: ['Mudança de local', 'troca', 'manejo'], cuidado: ['Banho e cuidados', 'chuveiro', 'manejo'],
    ferrageamento: ['Ferrageamento', 'martelo', 'manejo'], treino: ['Treinamento', 'treino', 'treino'], ocorrencia: ['Ocorrência', 'alerta', 'ocor'], reproducao: ['Reprodução', 'dna', 'saude']
  };
  const hist = id => HIST.filter(h => h.cav === id).sort((a, b) => (b.data + b.hora).localeCompare(a.data + a.hora));

  /* ---------- o registro que atravessa a apresentação ---------- */
  const CASO = { cav: 'imperador', data: HOJE, hora: '15:34', tipo: 'vacina', tit: 'Vacina contra influenza equina', desc: 'Reforço com segunda dose em 30 dias, conforme orientação veterinária.', resp: 'joao', custo: item('vflu').preco, lote: 'FLU-2611', prox: add(HOJE, 30), item: 'vflu' };

  /* ---------- saúde: protocolo sanitário, aplicações e alertas ---------- */
  const VAC = { flu: ['Influenza equina', 180], tri: ['Encefalomielite e tétano', 365], raiva: ['Raiva', 365], ehv: ['Herpesvírus (gestação)', 60] };
  /* Última aplicação de cada vacina por animal (as do Imperador também estão no histórico) */
  const APLIC = [
    ['imperador', 'flu', '2026-06-02'], ['imperador', 'tri', '2026-03-15'], ['imperador', 'raiva', '2026-03-15'],
    ['relampago', 'flu', '2026-07-20'], ['relampago', 'tri', '2026-04-10'], ['relampago', 'raiva', '2026-04-10'],
    ['safira', 'flu', '2026-08-14'], ['safira', 'tri', '2026-04-22'], ['safira', 'raiva', '2026-04-22'], ['safira', 'ehv', '2026-10-03'],
    ['estrela', 'flu', '2026-09-28'], ['estrela', 'tri', '2026-05-30'], ['estrela', 'raiva', '2026-05-30'],
    ['campeiro', 'flu', '2026-08-01'], ['campeiro', 'tri', '2026-02-11'], ['campeiro', 'raiva', '2026-02-11'],
    ['valente', 'flu', '2026-07-03'], ['valente', 'tri', '2025-12-18'], ['valente', 'raiva', '2026-01-20'],
    ['princesa', 'flu', '2026-06-25'], ['princesa', 'tri', '2025-11-25'], ['princesa', 'raiva', '2026-03-02'],
    ['aurora', 'flu', '2026-11-19'], ['aurora', 'tri', '2026-11-19'],
    ['duque', 'flu', '2026-09-10'], ['duque', 'tri', '2026-03-08'], ['duque', 'raiva', '2025-12-10'],
    ['trovao', 'flu', '2026-08-22'], ['trovao', 'tri', '2026-05-15'], ['trovao', 'raiva', '2026-05-15']
  ];
  const JANELA = 20; // dias de antecedência dos alertas sanitários
  const situVac = falta => falta < 0 ? 'Vencida' : falta === 0 ? 'Vence hoje' : falta <= JANELA ? 'Próxima' : 'Em dia';
  /* feito = true aplica o registro do caso (a vacina do Imperador de hoje) */
  const vacinas = (feito = false) => APLIC.map(([c, v, ult]) => {
    if (feito && c === CASO.cav && v === 'flu') ult = HOJE;
    const prox = feito && c === CASO.cav && v === 'flu' ? CASO.prox : add(ult, VAC[v][1]);
    const falta = dias(HOJE, prox);
    return { cav: c, vac: v, nome: VAC[v][0], ult, prox, falta, situ: situVac(falta) };
  });
  const VERM = [['imperador', '2026-11-05'], ['relampago', '2026-09-06'], ['safira', '2026-09-15'], ['estrela', '2026-10-20'], ['campeiro', '2026-09-30'], ['valente', '2026-10-12'], ['princesa', '2026-09-03'], ['aurora', '2026-11-19'], ['duque', '2026-10-28'], ['trovao', '2026-11-02']]
    .map(([c, ult]) => { const prox = add(ult, c === 'aurora' ? 60 : 90); const falta = dias(HOJE, prox); return { cav: c, ult, prox, falta, situ: situVac(falta) }; });
  const TRAT = [
    { cav: 'campeiro', nome: 'Anti-inflamatório (fenilbutazona)', ini: '2026-11-24', fim: '2026-11-30', freq: '12 em 12 horas', resp: 'luciana', prox: 'Reavaliação em 02/12' },
    { cav: 'trovao', nome: 'Curativo e spray cicatrizante', ini: '2026-11-28', fim: '2026-12-05', freq: '1 vez ao dia', resp: 'luciana', prox: 'Revisão em 02/12' }
  ];
  const CONSULTAS = [
    { data: '2026-12-02', hora: '09:00', cav: 'campeiro', tit: 'Reavaliação da claudicação', resp: 'luciana' },
    { data: '2026-12-02', hora: '09:40', cav: 'safira', tit: 'Vacina contra herpesvírus · 9º mês', resp: 'luciana' },
    { data: '2026-12-08', hora: '10:00', cav: 'safira', tit: 'Ultrassom pré-parto', resp: 'luciana' },
    { data: '2026-12-15', hora: '08:30', cav: 'aurora', tit: 'Avaliação de crescimento', resp: 'luciana' }
  ];

  /* ---------- manejo: tarefas de hoje ---------- */
  const TAREFAS = [
    { id: 't1', hora: '06:30', tipo: 'alimentacao', tit: 'Trato da manhã', alvo: 'Todas as baias e piquetes', resp: 'joao', feito: '06:52' },
    { id: 't2', hora: '07:00', tipo: 'limpeza', tit: 'Limpeza das baias', alvo: 'Baias 02 a 07', resp: 'marcos', feito: '08:40' },
    { id: 't3', hora: '07:30', tipo: 'agua', tit: 'Troca de água dos bebedouros', alvo: 'Baias e piquetes', resp: 'marcos', feito: '07:58' },
    { id: 't4', hora: '08:00', tipo: 'medicamento', tit: 'Curativo do boleto', alvo: 'Trovão · Baia 04', resp: 'joao', feito: '08:12', cav: 'trovao' },
    { id: 't5', hora: '08:00', tipo: 'medicamento', tit: 'Anti-inflamatório (manhã)', alvo: 'Campeiro · Baia 07', resp: 'joao', feito: '08:05', cav: 'campeiro' },
    { id: 't6', hora: '09:00', tipo: 'cuidado', tit: 'Banho e escovação', alvo: 'Princesa · Baia 02', resp: 'marcos', feito: '09:31', cav: 'princesa' },
    { id: 't7', hora: '10:00', tipo: 'treino', tit: 'Trabalho de rédeas', alvo: 'Relâmpago · redondel', resp: 'rafael', feito: '10:45', cav: 'relampago' },
    { id: 't8', hora: '11:30', tipo: 'alimentacao', tit: 'Trato do meio-dia', alvo: 'Todas as baias e piquetes', resp: 'joao', feito: '11:41' },
    { id: 't9', hora: '14:00', tipo: 'inspecao', tit: 'Inspeção das cercas', alvo: 'Piquete 4', resp: 'seb' },
    { id: 't10', hora: '15:30', tipo: 'vacina', tit: 'Vacina contra influenza', alvo: 'Imperador · Baia 03', resp: 'joao', cav: 'imperador', caso: true },
    { id: 't11', hora: '16:00', tipo: 'transferencia', tit: 'Transferência de piquete', alvo: 'Duque · Piquete 3 para Piquete 1', resp: 'marcos', cav: 'duque' },
    { id: 't12', hora: '17:00', tipo: 'alimentacao', tit: 'Trato da tarde', alvo: 'Todas as baias e piquetes', resp: 'joao' },
    { id: 't13', hora: '20:00', tipo: 'medicamento', tit: 'Anti-inflamatório (noite)', alvo: 'Campeiro · Baia 07', resp: 'marcos', cav: 'campeiro' },
    { id: 't14', hora: '21:00', tipo: 'alimentacao', tit: 'Feno da noite', alvo: 'Baias ocupadas', resp: 'marcos' }
  ];
  const TT = { alimentacao: 'trigo', limpeza: 'vassoura', agua: 'gota', medicamento: 'pilulas', cuidado: 'chuveiro', treino: 'treino', inspecao: 'lupa', vacina: 'seringa', transferencia: 'troca' };
  const situTarefa = (t, agora = AGORA) => t.feito ? 'Concluída' : t.hora < agora ? 'Atrasada' : 'Pendente';

  /* ---------- reprodução ---------- */
  const GEST = 340; // duração média de referência, em dias
  const COBERT = [
    { egua: 'safira', garanhao: 'imperador', tipo: 'Monta controlada', data: '2026-02-18', diag: '2026-03-04', res: 'Positivo', situ: 'Gestante' },
    { egua: 'estrela', garanhao: 'imperador', tipo: 'Monta controlada', data: '2025-09-14', diag: '2025-09-28', res: 'Positivo', situ: 'Parto concluído', parto: '2026-08-20', potro: 'aurora' },
    { egua: 'Jade (de terceiro)', garanhao: 'imperador', tipo: 'Inseminação artificial', data: '2026-11-14', diag: '2026-12-02', res: 'Aguardando', situ: 'Aguardando', externa: true }
  ].map(c => Object.assign(c, { prev: add(c.data, GEST), dia: dias(c.data, HOJE) }));
  const GENEALOGIA = { id: 'aurora', pai: { n: 'Imperador', id: 'imperador', pai: 'Soberano', mae: 'Bonança' }, mae: { n: 'Estrela', id: 'estrela', pai: 'Faísca', mae: 'Joia' } };

  /* ---------- financeiro de novembro (até hoje) ---------- */
  const noMes = (h, ym = HOJE.slice(0, 7)) => h.data.slice(0, 7) === ym;
  const folha = sum(Object.values(P).map(p => p.sal || 0));
  const INDIRETOS = [
    ['Funcionários', 'Salários', folha], ['Funcionários', 'Encargos e benefícios', r2(folha * ENCARGOS)],
    ['Manutenção', 'Bebedouro automático da Baia 01', 640], ['Manutenção', 'Reparo de cerca do Piquete 4', 380],
    ['Cama e limpeza', 'Maravalha e desinfetante', 1180], ['Energia e água', 'Conta de energia e bomba d\'água', 1420]
  ];
  /* Custo do mês por cavalo: dieta de 30 dias + registros com custo no mês + rateio dos indiretos por unidade animal */
  const totalUA = sum(CAVALOS.map(UA)), indireto = sum(INDIRETOS.map(i => i[2]));
  const custoCavalo = (id, comCaso = false) => {
    const c = cav(id), h = HIST.filter(x => x.cav === id && noMes(x) && x.custo);
    if (comCaso && id === CASO.cav) h.push(CASO);
    const grupo = t => sum(h.filter(x => TIPOS[x.tipo][2] === t || (t === 'manejo' && x.tipo === 'ferrageamento')).map(x => x.custo));
    const alim = r2(custoDia(id) * 30), saude = grupo('saude'), manejo = sum(h.filter(x => ['ferrageamento', 'cuidado'].includes(x.tipo)).map(x => x.custo));
    const rateio = r2(indireto * UA(c) / totalUA);
    return { id, alim, saude, manejo, rateio, total: r2(alim + saude + manejo + rateio) };
  };
  const custos = (comCaso = false) => CAVALOS.map(c => custoCavalo(c.id, comCaso));
  const despesasMes = (comCaso = false) => {
    const cc = custos(comCaso);
    const cat = [
      ['Alimentação', sum(cc.map(c => c.alim))],
      ['Veterinário e exames', sum(HIST.filter(h => noMes(h) && ['consulta', 'exame'].includes(h.tipo)).map(h => h.custo || 0))],
      ['Medicamentos e vacinas', sum(HIST.filter(h => noMes(h) && ['vacina', 'medicamento'].includes(h.tipo)).map(h => h.custo || 0)) + (comCaso ? CASO.custo : 0)],
      ['Ferrageamento e cascos', sum(HIST.filter(h => noMes(h) && ['ferrageamento', 'cuidado'].includes(h.tipo)).map(h => h.custo || 0))],
      ['Funcionários', INDIRETOS.filter(i => i[0] === 'Funcionários').reduce((a, i) => a + i[2], 0)],
      ['Manutenção', INDIRETOS.filter(i => i[0] === 'Manutenção').reduce((a, i) => a + i[2], 0)],
      ['Cama e limpeza', 1180], ['Energia e água', 1420]
    ];
    return { cat, total: sum(cat.map(c => c[1])) };
  };
  const RECEITAS_MES = [['Hospedagem · Princesa (Marina Couto)', 2400, '2026-11-05', 'Recebido'], ['Cobertura do Imperador · égua Jade', 1750, '2026-11-14', 'Recebido']];
  const receitaMes = sum(RECEITAS_MES.map(r => r[1]));
  /* Meses anteriores: totais fechados (registros históricos), novembro vem do cálculo acima */
  const MESES = ['jun', 'jul', 'ago', 'set', 'out', 'nov'];
  const HISTMES = { desp: [35980, 36420, 37150, 36610, 36890], rec: [2400, 2400, 2400, 5900, 2400] };
  const serieMes = (comCaso = false) => ({ desp: [...HISTMES.desp, despesasMes(comCaso).total], rec: [...HISTMES.rec, receitaMes] });
  const PAGAR = [
    { venc: '2026-12-01', desc: 'Rações e sal mineral · NF 4471', forn: FORN.agro, valor: 2868, cat: 'Alimentação' },
    { venc: '2026-12-02', desc: 'Honorários veterinários de novembro', forn: P.luciana.nome, valor: 2540, cat: 'Veterinário' },
    { venc: '2026-12-04', desc: 'Feno de Tifton · 60 fardos', forn: FORN.feno, valor: 2280, cat: 'Alimentação' },
    { venc: '2026-12-05', desc: 'Folha de pagamento', forn: 'Equipe', valor: folha, cat: 'Funcionários' },
    { venc: '2026-12-05', desc: 'Ferrageamento de novembro', forn: P.paulo.nome, valor: 930, cat: 'Ferrageamento' },
    { venc: '2026-12-10', desc: 'Energia elétrica', forn: 'Concessionária', valor: 1420, cat: 'Energia' }
  ];
  const RECEBER = [
    { venc: '2026-12-05', desc: 'Hospedagem de dezembro · Princesa', cli: 'Marina Couto', valor: 2400 },
    { venc: '2026-12-14', desc: 'Cobertura do Imperador · 2ª parcela', cli: 'Proprietária da égua Jade', valor: 1750 }
  ];

  /* ---------- estoque calculado ---------- */
  const estoque = (comCaso = false) => ESTOQUE.map(e => {
    const saldo = comCaso && e.id === CASO.item ? e.saldo - 1 : e.saldo;
    const dia = consumo[e.id] || 0, cob = dia ? saldo / dia : null;
    const situ = saldo < e.min ? 'Abaixo do mínimo' : saldo === e.min || (cob !== null && cob < 15) ? 'Repor em breve' : 'Normal';
    /* sugestão: mínimo mais 15 dias de consumo, em embalagens inteiras */
    const emb = ['kg', 'L'].includes(e.un) ? parseFloat((e.emb.match(/[\d,.]+/) || ['1'])[0].replace(',', '.')) * (/ g$/.test(e.emb) ? .001 : 1) : 1;
    const falta = Math.max(0, e.min + dia * 15 - saldo), qEmb = situ === 'Normal' ? 0 : Math.max(1, Math.ceil(falta / emb));
    return Object.assign({}, e, { saldo, dia, cob, situ, qEmb, embQ: emb, valor: saldo * e.preco, sug: r2(qEmb * emb * e.preco) });
  });
  const MOVEST = [
    { data: '2026-11-29', hora: '11:41', tipo: 'Saída', it: 'tifton', q: 23.3, ref: 'Trato do meio-dia (automático pela dieta)', resp: 'joao' },
    { data: '2026-11-29', hora: '06:52', tipo: 'Saída', it: 'manut', q: 3.7, ref: 'Trato da manhã (automático pela dieta)', resp: 'joao' },
    { data: '2026-11-28', hora: '19:00', tipo: 'Saída', it: 'cicat', q: 1, ref: 'Curativo do Trovão', resp: 'marcos' },
    { data: '2026-11-27', hora: '14:10', tipo: 'Entrada', it: 'tifton', q: 480, ref: 'NF 2207 · ' + FORN.feno, resp: 'antonio' },
    { data: '2026-11-24', hora: '12:00', tipo: 'Saída', it: 'fenil', q: 1, ref: 'Tratamento do Campeiro', resp: 'luciana' }
  ];

  /* ---------- ocupação ---------- */
  const ocupacao = (mover) => INST.map(i => {
    const animais = CAVALOS.filter(c => (mover && mover[c.id]) ? mover[c.id] === i.id : c.local === i.id).map(c => c.id);
    return Object.assign({}, i, { animais, livre: i.cap - animais.length });
  });
  const MOV = [
    { data: '2026-11-28', hora: '18:55', cav: 'trovao', de: 'P3', para: 'B04', resp: 'marcos', motivo: 'Observação após ocorrência' },
    { data: '2026-11-24', hora: '11:50', cav: 'campeiro', de: 'P1', para: 'B07', resp: 'marcos', motivo: 'Repouso para tratamento' },
    { data: '2026-11-12', hora: '06:40', cav: 'imperador', de: 'P1', para: 'B03', resp: 'marcos', motivo: 'Temporada de reprodução' },
    { data: '2026-11-10', hora: '07:00', cav: 'duque', de: 'P4', para: 'P3', resp: 'marcos', motivo: 'Rodízio de pastagem' },
    { data: '2026-11-05', hora: '07:30', cav: 'valente', de: 'B06', para: 'P1', resp: 'marcos', motivo: 'Retorno após a prova' }
  ];

  /* ---------- painel: indicadores calculados ---------- */
  const painel = (comCaso = false) => {
    const v = vacinas(comCaso), tar = TAREFAS.map(t => Object.assign({}, t, comCaso && t.caso ? { feito: CASO.hora } : {}));
    const st = tar.map(t => situTarefa(t, comCaso ? '15:40' : AGORA));
    const dm = despesasMes(comCaso), cc = custos(comCaso), oc = ocupacao();
    const baias = oc.filter(i => i.tipo === 'baia'), est = estoque(comCaso);
    const trat = CAVALOS.filter(c => c.situ === 'Em tratamento').length;
    return {
      total: CAVALOS.length, ativos: CAVALOS.length - trat, trat,
      vacProx: v.filter(x => ['Próxima', 'Vence hoje'].includes(x.situ)).length, vacVenc: v.filter(x => x.situ === 'Vencida').length,
      vermProx: VERM.filter(x => x.falta <= JANELA).length,
      consultas: CONSULTAS.length,
      tarConc: st.filter(s => s === 'Concluída').length, tarPend: st.filter(s => s === 'Pendente').length, tarAtr: st.filter(s => s === 'Atrasada').length, tarTot: tar.length,
      tratos: tar.filter(t => t.tipo === 'alimentacao').length, tratosFeitos: tar.filter(t => t.tipo === 'alimentacao' && t.feito).length,
      alimDia: sum(CAVALOS.map(c => custoDia(c.id))),
      despMes: dm.total, recMes: receitaMes, custoPlantel: sum(cc.map(c => c.total)), custoMedio: sum(cc.map(c => c.total)) / CAVALOS.length,
      baiasOc: baias.filter(b => b.animais.length).length, baiasTot: baias.length,
      estBaixo: est.filter(e => e.situ === 'Abaixo do mínimo').length
    };
  };
  /* Alertas que pedem atenção, em ordem de prioridade */
  const alertas = (comCaso = false) => {
    const a = [];
    vacinas(comCaso).filter(x => x.situ !== 'Em dia').sort((x, y) => x.falta - y.falta).forEach(x => a.push({ niv: x.situ === 'Vencida' ? 'bad' : 'warn', ic: 'seringa', cav: x.cav, tit: `${cav(x.cav).nome}: ${x.nome.toLowerCase()}`, sub: x.situ === 'Vencida' ? `Vencida há ${-x.falta} dias` : x.falta === 0 ? 'Vence hoje' : `Vence em ${brc(x.prox)} · faltam ${x.falta} dias` }));
    TRAT.forEach(t => a.push({ niv: 'warn', ic: 'pilulas', cav: t.cav, tit: `${cav(t.cav).nome} em tratamento`, sub: `${t.nome} · ${t.prox}` }));
    estoque(comCaso).filter(e => e.situ === 'Abaixo do mínimo').forEach(e => a.push({ niv: 'info', ic: 'caixa', tit: `${e.nome} abaixo do mínimo`, sub: `Saldo ${qu(e.saldo, e.un)} · mínimo ${qu(e.min, e.un)}` }));
    return a;
  };

  /* ---------- WhatsApp do proprietário (simulação) ---------- */
  const WA = {
    contato: 'Fazenda Prosperidade',
    /* Texto do briefing, como deve chegar ao proprietário */
    vacina: c => `*Atualização da fazenda*\n\nVacinação registrada!\n\nO cavalo ${cav(c.cav).nome} recebeu a vacina contra influenza equina.\n\nData: ${br(c.data)}\nResponsável: ${P[c.resp].nome.split(' ')[0]}\nPróxima dose: ${br(c.prox)}\n\nO procedimento foi registrado no histórico do animal.`,
    alimentacao: () => { const n = CAVALOS.length; return `*Atualização da fazenda*\n\nTrato da tarde concluído.\n\nAnimais alimentados: ${n} de ${n}\nHorário: 17:12\nResponsável: João\n\nCada animal recebeu a dieta individual cadastrada.`; },
    medicamento: () => `*Atualização da fazenda*\n\nMedicamento administrado.\n\nAnimal: Campeiro\nMedicamento: fenilbutazona (anti-inflamatório), dose da noite\nHorário: 20:04\nResponsável: Marcos`,
    ocorrencia: () => `*Ocorrência registrada*\n\nAnimal: Trovão\nSituação: corte superficial de 3 cm no boleto posterior direito, sem sangramento ativo. Curativo feito e animal levado para a Baia 04.\n\nRegistrado por: Marcos\n28/11/2026 às 18:42`,
    alerta: () => { const s = vacinas().find(v => v.cav === 'safira' && v.vac === 'ehv'); const c = CONSULTAS.find(x => x.cav === 'safira'); return `*Lembrete preventivo*\n\nA vacina contra herpesvírus da Safira (9º mês de gestação) vence em ${br(s.prox)}.\n\nAtendimento já agendado com a ${P.luciana.nome} em ${brc(c.data)}, às ${c.hora}.`; },
    resumo: () => {
      /* Fim do dia simulado: as tarefas da noite concluídas, a inspeção do Piquete 4 ainda pendente */
      const fim = TAREFAS.map(t => Object.assign({}, t, t.feito || t.id === 't9' ? {} : { feito: 'ok' }));
      const conc = fim.filter(t => t.feito).length, pend = fim.filter(t => !t.feito);
      const anim = new Set(fim.filter(t => t.feito && t.cav).map(t => t.cav)).size;
      return `*Resumo do dia · ${br(HOJE)}*\n\nTarefas concluídas: ${conc} de ${fim.length}\nProcedimentos: vacina do Imperador, curativo do Trovão, anti-inflamatório do Campeiro (2 doses)\nAnimais com cuidados individuais: ${anim}\nPendente: ${pend.map(t => t.tit.toLowerCase() + ' do ' + t.alvo).join(', ')}\nOcorrências novas: nenhuma`;
    }
  };

  /* Quantidade com unidade no plural quando couber */
  const PL = { fardo: 'fardos', dose: 'doses', frasco: 'frascos', un: 'un', saco: 'sacos', pote: 'potes', 'galão': 'galões', bisnaga: 'bisnagas' };
  const qu = (v, un) => { const n = Number.isInteger(v) ? v.toLocaleString('pt-BR') : v.toLocaleString('pt-BR', { maximumFractionDigits: 2 }); return `${n} ${v === 1 ? un : (PL[un] || un)}`; };

  return {
    HOJE, FAZENDA, JANELA, qu, AGORA, dt, add, dias, br, brc, ext, sem, idade, sum, MES, MESES, P, PERFIS, MODS, INST, inst, CAVALOS, cav, SITU_CLS, STATUS_CLS, UA,
    ESTOQUE, FORN, item, DIETAS, dieta, custoDia, consumo, HIST, TIPOS, hist, CASO, VAC, vacinas, VERM, TRAT, CONSULTAS, TAREFAS, TT, situTarefa,
    COBERT, GEST, GENEALOGIA, INDIRETOS, totalUA, custoCavalo, custos, despesasMes, RECEITAS_MES, receitaMes, serieMes, PAGAR, RECEBER,
    estoque, MOVEST, ocupacao, MOV, painel, alertas, WA, folha
  };
})();
