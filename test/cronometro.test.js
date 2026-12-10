const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../js/cronometro.js');

function partida(t0){
  return { durationSec: 480, remainingSec: 480, running: true, startedAt: t0, pausedMs: 0, pausedAt: null };
}

test('o tempo restante vem do início da partida', function(){
  var m = partida(0);
  C.syncClock(m, 65000);
  assert.equal(m.remainingSec, 415);
});

test('pausa não conta tempo e continuar retoma de onde parou', function(){
  var m = partida(0);
  C.toggleClock(m, 65000);
  assert.equal(m.running, false);
  C.syncClock(m, 365000);
  assert.equal(m.remainingSec, 415);
  C.toggleClock(m, 365000);
  C.syncClock(m, 375000);
  assert.equal(m.remainingSec, 405);
});

test('o tempo restante nunca fica negativo', function(){
  var m = partida(0);
  C.syncClock(m, 10 * 60 * 1000);
  assert.equal(m.remainingSec, 0);
});

test('partida reaberta pra correção não mexe no cronômetro', function(){
  var m = partida(0);
  m.reopenedForEdit = true;
  C.syncClock(m, 100000);
  assert.equal(m.remainingSec, 480);
});

test('partida salva pela versão antiga continua do tempo que tinha', function(){
  var m = { durationSec: 480, remainingSec: 300, running: true, startedAt: 0 };
  C.ensureClock(m, 900000);
  C.syncClock(m, 900000);
  assert.equal(m.remainingSec, 300);
  C.syncClock(m, 920000);
  assert.equal(m.remainingSec, 280);
});

test('partida antiga pausada continua pausada com o mesmo tempo', function(){
  var m = { durationSec: 480, remainingSec: 200, running: false, startedAt: 0 };
  C.ensureClock(m, 900000);
  C.toggleClock(m, 950000);
  C.syncClock(m, 960000);
  assert.equal(m.remainingSec, 190);
});
