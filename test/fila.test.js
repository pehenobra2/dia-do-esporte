const test = require('node:test');
const assert = require('node:assert/strict');
const Fila = require('../js/fila.js');

function novaSessao(teamSize){
  return { teamSize: teamSize || 4, players: {}, arrivalsSoFar: 0, initialSplitDone: false, nextTeamNumber: 1, teams: [], champion: null, currentMatch: null, playerOrder: [], goalkeeperOrder: [] };
}

function chegam(s, nomes){
  nomes.split('').forEach(function(id){
    s.players[id] = { id: id, name: id };
    s.playerOrder.push(id);
    Fila.assignArrival(s, id);
  });
}

function fila(s){
  return s.teams.map(function(t){ return [t.number, t.players.join('')]; });
}

function comecaPartida(s){
  var m = Fila.getMatchup(s);
  assert.ok(m.ready);
  var a = s.champion || s.teams.shift();
  var b = s.teams.shift();
  s.initialSplitDone = true;
  s.champion = null;
  s.currentMatch = { teamA: { number: a.number, players: a.players.slice(), color: m.colorA }, teamB: { number: b.number, players: b.players.slice(), color: m.colorB } };
  return s.currentMatch;
}

function terminaPartida(s, resultado){
  Fila.settleQueueAfterMatch(s, s.currentMatch, resultado);
  s.currentMatch = null;
}

test('quem chega alterna entre os times 1 e 2 até completar, depois vai pra fila', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJ');
  assert.deepEqual(fila(s), [[1,'ACEG'],[2,'BDFH'],[3,'IJ']]);
  assert.equal(Fila.getMatchup(s).ready, true);
});

test('remover alguém antes da 1ª partida não renumera os times e puxa o próximo da fila', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJ');
  Fila.removePlayerFromQueue(s, 'A');
  assert.deepEqual(fila(s), [[1,'CEGI'],[2,'BDFH'],[3,'J']]);
  chegam(s, 'KL');
  assert.deepEqual(fila(s), [[1,'CEGI'],[2,'BDFH'],[3,'JKL']]);
});

test('remover antes da 1ª partida com times incompletos não trava quem chega depois', function(){
  var s = novaSessao();
  chegam(s, 'ABCDE');
  Fila.removePlayerFromQueue(s, 'A');
  assert.deepEqual(fila(s), [[1,'CE'],[2,'BD']]);
  chegam(s, 'FGHI');
  assert.deepEqual(fila(s), [[1,'CEFH'],[2,'BDGI']]);
  assert.equal(Fila.getMatchup(s).ready, true);
});

test('vitória: quem ganha fica, quem perde vai pro fim da fila', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJKL');
  comecaPartida(s);
  terminaPartida(s, 'A');
  assert.deepEqual(s.champion.players, ['A','C','E','G']);
  assert.deepEqual(fila(s).map(function(t){ return t[1]; }), ['IJKL','BDFH']);
  var m = Fila.getMatchup(s);
  assert.equal(m.colorA, 'preto');
  assert.equal(m.colorB, 'verde');
});

test('empate com os dois saindo: os dois times voltam pra fila, A antes de B', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJKLMNOP');
  comecaPartida(s);
  terminaPartida(s, 'draw-both-out');
  assert.equal(s.champion, null);
  assert.deepEqual(fila(s).map(function(t){ return t[1]; }), ['IJKL','MNOP','ACEG','BDFH']);
});

test('remover alguém em quadra traz o primeiro da fila pro mesmo lugar', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJ');
  comecaPartida(s);
  var r = Fila.removeFromActiveMatch(s, 'C');
  assert.deepEqual(r, { teamKey: 'teamA', subId: 'I', removedId: 'C' });
  assert.deepEqual(s.currentMatch.teamA.players, ['A','I','E','G']);
  assert.deepEqual(Fila.flattenQueue(s), ['J']);
});

test('substituto que mantém a posição volta pra frente da fila e o campeão é completado', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJKLM');
  comecaPartida(s);
  Fila.removeFromActiveMatch(s, 'C');
  s.currentMatch.keepQueueSpot = ['I'];
  terminaPartida(s, 'A');
  assert.deepEqual(s.champion.players, ['A','E','G','J']);
  assert.deepEqual(Fila.flattenQueue(s), ['I','K','L','M','B','D','F','H']);
});

test('jogador removido ou que virou goleiro não volta pra fila no fim da partida', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJKL');
  comecaPartida(s);
  s.players.B.removed = true;
  s.players.D.fixedGoalkeeper = true;
  s.players.A.removed = true;
  terminaPartida(s, 'A');
  assert.deepEqual(s.champion.players, ['C','E','G','I']);
  assert.deepEqual(Fila.flattenQueue(s), ['J','K','L','F','H']);
});

test('quem chegou durante uma partida reaberta entra no fim da fila só quando ela termina', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJ');
  comecaPartida(s);
  s.currentMatch.lateArrivals = [];
  chegam(s, 'K');
  assert.deepEqual(Fila.flattenQueue(s), ['I','J']);
  terminaPartida(s, 'B');
  assert.deepEqual(s.champion.players, ['B','D','F','H']);
  assert.deepEqual(Fila.flattenQueue(s), ['I','J','A','C','E','G','K']);
});

test('remover do time da vez completa puxando da frente da fila', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJKL');
  comecaPartida(s);
  terminaPartida(s, 'A');
  Fila.removePlayerFromQueue(s, 'C');
  assert.deepEqual(s.champion.players, ['A','E','G','I']);
  assert.deepEqual(Fila.flattenQueue(s), ['J','K','L','B','D','F','H']);
});

test('remover da fila depois da 1ª partida recompacta os times de espera', function(){
  var s = novaSessao(2);
  chegam(s, 'ABCDEFGH');
  comecaPartida(s);
  Fila.removePlayerFromQueue(s, 'E');
  assert.deepEqual(Fila.flattenQueue(s), ['F','G','H']);
  assert.deepEqual(s.teams.map(function(t){ return t.players.length; }), [2,1]);
});

test('o confronto só fica pronto com os dois times completos', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFG');
  assert.equal(Fila.getMatchup(s).ready, false);
  chegam(s, 'H');
  assert.equal(Fila.getMatchup(s).ready, true);
});

function sequencia(valores){
  var i = 0;
  return function(){ var v = valores[i % valores.length]; i++; return v; };
}

test('método padrão (alternado) segue igual quando splitMethod não existe', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHI');
  assert.deepEqual(fila(s), [[1,'ACEG'],[2,'BDFH'],[3,'I']]);
  assert.equal(Fila.splitMethod(s), 'alternado');
});

test('por ordem de chegada: os 4 primeiros no time 1, os próximos 4 no time 2 e assim por diante', function(){
  var s = novaSessao();
  s.splitMethod = 'sequencial';
  chegam(s, 'ABCDEFGHIJ');
  assert.deepEqual(fila(s), [[1,'ABCD'],[2,'EFGH'],[3,'IJ']]);
  assert.equal(Fila.getMatchup(s).ready, true);
});

test('por ordem de chegada: remover alguém puxa o próximo e renumera a partir do 1', function(){
  var s = novaSessao();
  s.splitMethod = 'sequencial';
  chegam(s, 'ABCDEFGHIJ');
  Fila.removePlayerFromQueue(s, 'B');
  s.playerOrder = s.playerOrder.filter(function(x){ return x !== 'B'; });
  assert.deepEqual(fila(s), [[1,'ACDE'],[2,'FGHI'],[3,'J']]);
});

test('sorteio: antes de sortear não deixa começar, depois embaralha todo mundo', function(){
  var s = novaSessao();
  s.splitMethod = 'sorteio';
  chegam(s, 'ABCDEFGH');
  assert.equal(Fila.needsDraw(s), true);
  assert.equal(Fila.sortearTimes(s, sequencia([0.99])), true); // rng alto: nada muda de lugar
  assert.equal(s.splitDrawn, true);
  assert.equal(Fila.needsDraw(s), false);
  var antes = Fila.flattenQueue(s).slice().sort().join('');
  assert.equal(antes, 'ABCDEFGH');
  Fila.sortearTimes(s, sequencia([0, 0, 0, 0, 0, 0, 0])); // rng baixo: gira a lista
  var depois = Fila.flattenQueue(s);
  assert.equal(depois.slice().sort().join(''), 'ABCDEFGH');
  assert.equal(Fila.getMatchup(s).ready, true);
});

test('sorteio: cada time tem o tamanho certo e ninguém repete ou some', function(){
  var s = novaSessao(5);
  s.splitMethod = 'sorteio';
  chegam(s, 'ABCDEFGHIJKLM');
  Fila.sortearTimes(s);
  var tamanhos = s.teams.map(function(t){ return t.players.length; });
  assert.deepEqual(tamanhos, [5,5,3]);
  assert.equal(Fila.flattenQueue(s).slice().sort().join(''), 'ABCDEFGHIJKLM');
});

test('sorteio dos 2 primeiros times só embaralha quem ia pra quadra; o resto segue a ordem', function(){
  var s = novaSessao();
  s.splitMethod = 'sorteio-primeiros';
  chegam(s, 'ABCDEFGHIJKL');
  Fila.sortearTimes(s, sequencia([0, 0.3, 0.6]));
  var quadra = Fila.flattenQueue(s).slice(0, 8);
  assert.equal(quadra.slice().sort().join(''), 'ABCDEFGH');
  assert.deepEqual(s.teams[2].players, ['I','J','K','L']);
});

test('sorteio com poucos jogadores divide os dois times por igual', function(){
  var s = novaSessao();
  s.splitMethod = 'sorteio';
  chegam(s, 'ABCDEF');
  Fila.sortearTimes(s);
  assert.deepEqual(s.teams.map(function(t){ return t.players.length; }), [3,3]);
});

test('quem chega depois do sorteio entra no fim, sem precisar sortear de novo', function(){
  var s = novaSessao();
  s.splitMethod = 'sorteio';
  chegam(s, 'ABCDEFGH');
  Fila.sortearTimes(s);
  chegam(s, 'IJ');
  assert.equal(Fila.needsDraw(s), false);
  assert.deepEqual(s.teams[2].players, ['I','J']);
});

test('trocar o método refaz os times pela ordem de chegada original', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJ');
  assert.equal(Fila.changeSplitMethod(s, 'sequencial'), true);
  assert.deepEqual(fila(s), [[1,'ABCD'],[2,'EFGH'],[3,'IJ']]);
  s.splitMethod = 'sorteio';
  Fila.sortearTimes(s);
  Fila.changeSplitMethod(s, 'alternado');
  assert.deepEqual(fila(s), [[1,'ACEG'],[2,'BDFH'],[3,'IJ']]);
  assert.equal(s.splitDrawn, false);
});

test('depois que a 1ª partida começa não dá mais pra trocar o método nem sortear', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGH');
  comecaPartida(s);
  assert.equal(Fila.changeSplitMethod(s, 'sequencial'), false);
  s.splitMethod = 'sorteio';
  assert.equal(Fila.sortearTimes(s), false);
  assert.equal(Fila.needsDraw(s), false);
});

test('método desconhecido cai no alternado', function(){
  var s = novaSessao();
  s.splitMethod = 'qualquer-coisa';
  assert.equal(Fila.splitMethod(s), 'alternado');
  assert.equal(Fila.changeSplitMethod(s, 'qualquer-coisa'), false);
});

test('empate com os dois saindo: A vai na frente da fila (padrão antigo e draw-both-out-A)', function(){
  ['draw-both-out', 'draw-both-out-A'].forEach(function(resultado){
    var s = novaSessao();
    chegam(s, 'ABCDEFGHIJKL');
    comecaPartida(s);
    terminaPartida(s, resultado);
    assert.deepEqual(fila(s).map(function(x){ return x[1]; }), ['IJKL','ACEG','BDFH']);
  });
});

test('empate com os dois saindo: B vai na frente da fila (draw-both-out-B)', function(){
  var s = novaSessao();
  chegam(s, 'ABCDEFGHIJKL');
  comecaPartida(s);
  terminaPartida(s, 'draw-both-out-B');
  assert.deepEqual(fila(s).map(function(x){ return x[1]; }), ['IJKL','BDFH','ACEG']);
});
