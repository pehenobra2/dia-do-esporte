(function(root){
  'use strict';

  function ensureClock(m, at){
    if(!m || typeof m.pausedMs === 'number') return;
    var now = typeof at === 'number' ? at : Date.now();
    if(typeof m.startedAt !== 'number') m.startedAt = now;
    var played = Math.max(0, (m.durationSec||0) - (m.remainingSec||0)) * 1000;
    m.pausedMs = Math.max(0, now - m.startedAt - played);
    m.startedAt = now - played - m.pausedMs;
    m.pausedAt = m.running ? null : now;
  }

  function syncClock(m, at){
    if(!m || !m.running || m.reopenedForEdit || typeof m.pausedMs !== 'number') return;
    var now = typeof at === 'number' ? at : Date.now();
    var elapsed = Math.floor((now - m.startedAt - m.pausedMs) / 1000);
    m.remainingSec = Math.max(0, m.durationSec - elapsed);
  }

  function toggleClock(m, at){
    if(!m) return;
    var now = typeof at === 'number' ? at : Date.now();
    ensureClock(m, now);
    syncClock(m, now);
    if(m.running){
      m.running = false;
      m.pausedAt = now;
    } else {
      if(typeof m.pausedAt === 'number') m.pausedMs += now - m.pausedAt;
      m.pausedAt = null;
      m.running = true;
    }
  }

  var Cronometro = { ensureClock: ensureClock, syncClock: syncClock, toggleClock: toggleClock };

  if(typeof module === 'object' && module.exports) module.exports = Cronometro;
  else root.Cronometro = Cronometro;
})(this);
