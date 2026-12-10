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
