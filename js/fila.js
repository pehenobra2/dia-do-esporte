(function(root){
  'use strict';

  function lastTeam(s){
    return s.teams.length ? s.teams[s.teams.length-1] : null;
  }

  function fillSequential(s, playerId){
    var t = lastTeam(s);
    if(!t || t.players.length >= s.teamSize){
      t = { number: s.nextTeamNumber++, players: [] };
      s.teams.push(t);
    }
    t.players.push(playerId);
  }

  function teamByNumber(s, number){
    for(var i=0;i<s.teams.length;i++){ if(s.teams[i].number===number) return s.teams[i]; }
    return null;
  }

  function getOrCreateTeamByNumber(s, number){
    var t = teamByNumber(s, number);
    if(!t){
      t = { number: number, players: [] };
      s.teams.push(t);
      s.teams.sort(function(a,b){ return a.number-b.number; });
    }
    return t;
  }

  function inInitialSplit(s){
    return !s.initialSplitDone && !s.champion;
  }

  function initialTeamsOpen(s){
    if(!inInitialSplit(s)) return false;
    return [1,2].some(function(n){ var t = teamByNumber(s, n); return !t || t.players.length < s.teamSize; });
  }

  function pickInitialTeam(s, t1, t2){
    var t = t1.players.length <= t2.players.length ? t1 : t2;
    if(t.players.length >= s.teamSize) t = t===t1 ? t2 : t1;
    return t;
  }

  var SPLIT_METHODS = ['alternado', 'sequencial', 'sorteio', 'sorteio-primeiros'];

  function splitMethod(s){
    return SPLIT_METHODS.indexOf(s.splitMethod) > -1 ? s.splitMethod : 'alternado';
  }

  function isDrawMethod(s){
    var m = splitMethod(s);
    return m === 'sorteio' || m === 'sorteio-primeiros';
  }

  // sorteio escolhido, ainda não sorteado e com gente suficiente pra sortear: a partida não deve começar assim
  function needsDraw(s){
    return inInitialSplit(s) && isDrawMethod(s) && !s.splitDrawn && flattenQueue(s).length >= 2;
  }

  // coloca um jogador na montagem inicial conforme o método (sem mexer em arrivalsSoFar)
  function placeArrival(s, playerId){
    if(inInitialSplit(s) && splitMethod(s) !== 'sequencial' && initialTeamsOpen(s)){
      var t1 = getOrCreateTeamByNumber(s, 1), t2 = getOrCreateTeamByNumber(s, 2);
      if(s.nextTeamNumber < 3) s.nextTeamNumber = 3;
      pickInitialTeam(s, t1, t2).players.push(playerId);
    } else {
      fillSequential(s, playerId);
    }
  }

  function assignArrival(s, playerId){
    s.arrivalsSoFar = (s.arrivalsSoFar||0) + 1;
    var late = s.currentMatch && s.currentMatch.lateArrivals;
    if(late){ late.push(playerId); return; }
    placeArrival(s, playerId);
  }

  // refaz todos os times da fila do zero, na ordem dada, pelo método atual
  function placeInitial(s, ids){
    s.teams = [];
    s.nextTeamNumber = 1;
    ids.forEach(function(id){ placeArrival(s, id); });
  }

  // quem está nos times agora, na ordem em que chegou
  function arrivalOrder(s){
    var inQueue = {}, flat = flattenQueue(s);
    flat.forEach(function(id){ inQueue[id] = true; });
    var out = (s.playerOrder || []).filter(function(id){ return inQueue[id]; });
    flat.forEach(function(id){ if(out.indexOf(id) === -1) out.push(id); });
    return out;
  }

  // troca o método de montagem dos primeiros times (só antes da 1ª partida) e refaz os times por ordem de chegada
  function changeSplitMethod(s, method){
    if(SPLIT_METHODS.indexOf(method) === -1 || !inInitialSplit(s)) return false;
    s.splitMethod = method;
    s.splitDrawn = false;
    placeInitial(s, arrivalOrder(s));
    return true;
  }

  function shuffle(list, rng){
    var a = list.slice();
    var rand = rng || Math.random;
    for(var i=a.length-1; i>0; i--){
      var j = Math.floor(rand() * (i+1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  // sorteia os times (só antes da 1ª partida). 'sorteio' embaralha todo mundo; 'sorteio-primeiros' só os 2 times de quadra
  function sortearTimes(s, rng){
    if(!inInitialSplit(s) || !isDrawMethod(s)) return false;
    var ids = arrivalOrder(s);
    var scope = splitMethod(s) === 'sorteio-primeiros' ? Math.min(ids.length, 2*s.teamSize) : ids.length;
    placeInitial(s, shuffle(ids.slice(0, scope), rng).concat(ids.slice(scope)));
    s.splitDrawn = true;
    return true;
  }

  function flattenQueue(s){
    var ids = [];
    s.teams.forEach(function(t){ ids = ids.concat(t.players); });
    return ids;
  }

  function appendQueueTeams(s, flatIds){
    for(var i=0; i<flatIds.length; i+=s.teamSize){
      s.teams.push({ number: s.nextTeamNumber++, players: flatIds.slice(i, i+s.teamSize) });
    }
  }

  function rebuildQueueFromFlat(s, flatIds){
    s.teams = [];
    appendQueueTeams(s, flatIds);
  }

  function refillInitialTeams(s){
    var t1 = getOrCreateTeamByNumber(s, 1), t2 = getOrCreateTeamByNumber(s, 2);
    var rest = [];
    s.teams.forEach(function(t){ if(t!==t1 && t!==t2) rest = rest.concat(t.players); });
    while(rest.length && (t1.players.length < s.teamSize || t2.players.length < s.teamSize)){
      pickInitialTeam(s, t1, t2).players.push(rest.shift());
    }
    s.teams = [t1, t2];
    s.nextTeamNumber = 3;
    appendQueueTeams(s, rest);
  }

  function returnPlayersToFrontOfQueue(s, playerIds){
    if(!playerIds || !playerIds.length) return;
    var flat = flattenQueue(s).filter(function(x){ return playerIds.indexOf(x)===-1; });
    rebuildQueueFromFlat(s, playerIds.concat(flat));
  }

  function pullPlayersFromFrontOfQueue(s, count){
    var flat = flattenQueue(s);
    var pulled = flat.slice(0, count);
    rebuildQueueFromFlat(s, flat.slice(count));
    return pulled;
  }

  function topUpTeamFromQueue(s, team){
    if(!team) return;
    var missing = s.teamSize - team.players.length;
    if(missing <= 0) return;
    team.players = team.players.concat(pullPlayersFromFrontOfQueue(s, missing));
  }

  function removePlayerFromQueue(s, playerId){
    for(var i=0;i<s.teams.length;i++){
      var idx = s.teams[i].players.indexOf(playerId);
      if(idx>-1){
        s.teams[i].players.splice(idx,1);
        if(inInitialSplit(s)){
          if(splitMethod(s) === 'sequencial') placeInitial(s, flattenQueue(s));
          else refillInitialTeams(s);
        }
        else rebuildQueueFromFlat(s, flattenQueue(s));
        return true;
      }
    }
    if(s.champion){
      var cidx = s.champion.players.indexOf(playerId);
      if(cidx>-1){
        s.champion.players.splice(cidx,1);
        if(s.champion.players.length===0) s.champion = null;
        else topUpTeamFromQueue(s, s.champion);
        return true;
      }
    }
    return false;
  }

  function removeFromActiveMatch(s, playerId){
    var m = s.currentMatch;
    if(!m) return null;
    var teamKey = null;
    if(m.teamA.players.indexOf(playerId) > -1) teamKey = 'teamA';
    else if(m.teamB.players.indexOf(playerId) > -1) teamKey = 'teamB';
    if(!teamKey) return null;
    var idx = m[teamKey].players.indexOf(playerId);
    m[teamKey].players.splice(idx, 1);
    var pulled = pullPlayersFromFrontOfQueue(s, 1);
    var subId = pulled.length ? pulled[0] : null;
    if(subId) m[teamKey].players.splice(idx, 0, subId);
    return { teamKey: teamKey, subId: subId, removedId: playerId };
  }

  function getMatchup(s){
    var teamA, teamB, colorA, colorB;
    if(s.champion){
      teamA = s.champion;
      colorA = s.champion.color || 'preto';
      teamB = s.teams.length ? s.teams[0] : null;
      colorB = colorA === 'preto' ? 'verde' : 'preto';
    } else {
      teamA = s.teams.length ? s.teams[0] : null;
      teamB = s.teams.length > 1 ? s.teams[1] : null;
      colorA = 'preto';
      colorB = 'verde';
    }
    var ready = !!(teamA && teamA.players.length===s.teamSize && teamB && teamB.players.length===s.teamSize);
    return { teamA: teamA, teamB: teamB, colorA: colorA, colorB: colorB, ready: ready, hasChampion: !!s.champion };
  }

  function stillInRotation(s, id){
    var p = s.players[id];
    return !!p && !p.removed && !p.fixedGoalkeeper;
  }

  function settleQueueAfterMatch(s, m, result){
    var winnerTeam=null, stayTeam=null, loserTeams=[];
    if(result==='A'){ winnerTeam=m.teamA; loserTeams=[m.teamB]; }
    else if(result==='B'){ winnerTeam=m.teamB; loserTeams=[m.teamA]; }
    else if(result==='draw-stay-A'){ stayTeam=m.teamA; loserTeams=[m.teamB]; }
    else if(result==='draw-stay-B'){ stayTeam=m.teamB; loserTeams=[m.teamA]; }
    else if(result==='draw-both-out-B'){ loserTeams=[m.teamB, m.teamA]; } // B vai na frente da fila
    else { loserTeams=[m.teamA, m.teamB]; }                              // 'draw-both-out' e 'draw-both-out-A': A na frente
    var continuingTeam = winnerTeam || stayTeam;
    var keepSpotIds = (m.keepQueueSpot || []).slice();
    function inRotation(id){ return stillInRotation(s, id); }
    if(continuingTeam){
      var championPlayers = continuingTeam.players.filter(function(id){ return keepSpotIds.indexOf(id) === -1 && inRotation(id); });
      s.champion = { number: continuingTeam.number, players: championPlayers, color: continuingTeam.color };
    } else {
      s.champion = null;
    }
    loserTeams.forEach(function(team){
      team.players.forEach(function(id){
        if(keepSpotIds.indexOf(id) > -1 || !inRotation(id)) return;
        fillSequential(s, id);
      });
    });
    if(s.champion) topUpTeamFromQueue(s, s.champion);
    returnPlayersToFrontOfQueue(s, keepSpotIds.filter(inRotation));
    (m.lateArrivals || []).forEach(function(id){
      if(inRotation(id) && s.playerOrder.indexOf(id) > -1) fillSequential(s, id);
    });
    delete m.lateArrivals;
  }

  var Fila = {
    lastTeam: lastTeam,
    fillSequential: fillSequential,
    teamByNumber: teamByNumber,
    getOrCreateTeamByNumber: getOrCreateTeamByNumber,
    inInitialSplit: inInitialSplit,
    initialTeamsOpen: initialTeamsOpen,
    SPLIT_METHODS: SPLIT_METHODS,
    splitMethod: splitMethod,
    isDrawMethod: isDrawMethod,
    needsDraw: needsDraw,
    changeSplitMethod: changeSplitMethod,
    sortearTimes: sortearTimes,
    arrivalOrder: arrivalOrder,
    assignArrival: assignArrival,
    flattenQueue: flattenQueue,
    rebuildQueueFromFlat: rebuildQueueFromFlat,
    refillInitialTeams: refillInitialTeams,
    returnPlayersToFrontOfQueue: returnPlayersToFrontOfQueue,
    pullPlayersFromFrontOfQueue: pullPlayersFromFrontOfQueue,
    topUpTeamFromQueue: topUpTeamFromQueue,
    removePlayerFromQueue: removePlayerFromQueue,
    removeFromActiveMatch: removeFromActiveMatch,
    getMatchup: getMatchup,
    stillInRotation: stillInRotation,
    settleQueueAfterMatch: settleQueueAfterMatch
  };

  if(typeof module === 'object' && module.exports) module.exports = Fila;
  else root.Fila = Fila;
})(this);
