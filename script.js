// DATABASE DI 63 AGENDAS DIVISE IN 3 LIVELLI

const AGENDAS_MILD = [
  "Fai dire a qualcuno la parola 'banana' senza dirla tu",
  "Racconta una storia completamente inventata e falla credere vera",
  "Fai un brindisi dedicato a qualcuno senza che te lo chiedano",
  "Riesci a far cantare qualcuno (anche solo un verso)",
  "Inserisci in una conversazione la frase 'quando ero in Portogallo...' (non devi esserci mai stato)",
  "Fai ridere almeno 3 persone contemporaneamente",
  "Convinci qualcuno a scambiare il proprio posto con te",
  "Dai un soprannome a qualcuno e fai in modo che almeno un'altra persona lo usi",
  "Fai partire un applauso di gruppo per un motivo qualsiasi",
  "Racconta un sogno inventato in modo così dettagliato che qualcuno ti faccia domande",
  "Pronuncia la parola 'lupo' in una frase senza destare sospetti",
  "Fai un complimento talmente esagerato che la persona non sappia come reagire",
  "Riesci a far dire 'grazie' a qualcuno senza fargli un vero favore",
  "Imita qualcuno presente senza che se ne accorga subito",
  "Ripeti una frase in tre lingue diverse durante una conversazione",
  "Nel mezzo di una conversazione vai via senza dire una parola e resta solo/a per 5 minuti",
  "Spegni le candele e ringrazia per gli auguri (come se fosse il tuo compleanno)",
  "Apri la finestra e fai il verso di un animale"
];

const AGENDAS_MEDIUM = [
  "Balla (anche solo un accenno) con qualcuno per almeno 10 secondi",
  "Riesci a farti offrire da bere da qualcuno",
  "Tieni un braccio intorno alle spalle di qualcuno per almeno 20 secondi",
  "Sussurra qualcosa all'orecchio di qualcuno facendo in modo che un terzo vi noti",
  "Fai un gioco di mani (tipo morra, sasso-carta-forbice) con qualcuno",
  "Siediti più vicino possibile a una persona specifica per almeno 2 minuti",
  "Riesci a far alzare qualcuno in piedi per un motivo inventato",
  "Fai un selfie con almeno 2 persone",
  "Ruba un oggetto a qualcuno (bicchiere, telefono, accendino) e vedi quanto ci mette a notarlo",
  "Proponi un gioco fisico (braccio di ferro, pollice, ecc.) e fallo partire",
  "Guida qualcuno da qualche parte toccandogli la schiena",
  "Convinci qualcuno a ballare un ballo tipico della tua regione",
  "Resta 5 minuti vicino a qualcuno senza parlare",
  "Offri due drink alla stessa persona (in momenti diversi)",
  "Abbraccia qualcuno per due volte consecutive",
  "Togli un indumento esclamando 'che caldo!'",
  "Accendi la luce durante o dopo il gioco",
  "Indossa un vestito di qualcun altro dopo il gioco"
];

const AGENDAS_SPICY = [
  "Mantieni eye contact con qualcuno per almeno 15 secondi durante una conversazione",
  "Fai un complimento sulla voce o sugli occhi di qualcuno",
  "Sussurra a qualcuno 'lo so cosa stai facendo' (che sia vero o no)",
  "Avvicinati fisicamente a qualcuno mentre parli fino a meno di 30cm",
  "Tocca il polso di qualcuno mentre gli parli",
  "Dì a qualcuno 'mi fai un effetto strano' con faccia seria",
  "Appoggia la testa sulla spalla di qualcuno per almeno 5 secondi",
  "Fissa qualcuno da lontano finché non ti guarda, poi sorridi e distogli lo sguardo",
  "Dì a qualcuno 'dopo ti devo dire una cosa' e poi quando ti cerca digli 'niente, niente'",
  "Fai un complimento ambiguo tipo 'stasera sei pericoloso/a'",
  "Prendi la mano di qualcuno per 'leggergli la mano' (inventa tutto)",
  "Sussurra a qualcuno 'non fidarti di me'",
  "Proponi di dividere qualcosa da bere/mangiare dallo stesso bicchiere/piatto",
  "Dì a qualcuno 'hai qualcosa qui' e sfioragli il viso per togliere il nulla",
  "Dedica una canzone a qualcuno ad alta voce (anche solo il titolo)",
  "Mordi il collo a qualcuno",
  "Bacia qualcuno random durante un brindisi",
  "Accarezza i capelli a qualcuno mentre parla",
  "Dì a qualcuno 'sei bellissimo/a quando non sai di essere guardato/a'",
  "Soffia nell'orecchio a qualcuno mentre gli sussurri qualcosa",
  "Prendi qualcuno per mano e portalo in un'altra stanza senza spiegare perché",
  "Siediti sulle ginocchia di qualcuno per almeno 10 secondi",
  "Fai un massaggio alle spalle a qualcuno senza che te lo chieda",
  "Disegna qualcosa sulla mano o sul braccio di qualcuno con un dito",
  "Dì a qualcuno 'hai le labbra screpolate, vieni che ti metto il burrocacao' (che tu lo abbia o no)",
  "Annusa il collo di qualcuno e digli 'ma che profumo hai?'",
  "Sfida qualcuno a chi distoglie lo sguardo per primo, a meno di 20cm di distanza",
  "Lecca i piedi di qualcuno mentre parli del più e del meno",
  "Accusa qualcuno di avere scoreggiato",
  "Parla con accento toscano fino alla fine della mano di gioco",
  "Parla per luoghi comuni più che puoi fino alla fine della mano di gioco (es: il nuoto è lo sport più completo; mussolini ha fatto anche cose buone ecc ecc)",
  "Critica in maniera velata ma non troppo l'arredamento di casa",
  "Chiama il tuo compagno con un nome sbagliato"
];

// EMOJI PER RUOLI
const ROLE_EMOJIS = {
  'Lupo': '🐺',
  'Mucca': '🐄',
  'Pecora': '🐑',
  'Cavallo': '🐴',
  'Cinghiale': '🐗',
  'Aquila': '🦅'
};

// GAME STATE
let game = {
  players: [],
  selectedLevels: { mild: true, medium: true, spicy: true },
  availableAgendas: [],
  gameState: 'home', // home, setup, roleReveal, partyTime, discussion, voting, voteResults, elimination, wolfPower, agendaCheck, gameEnd
  currentRound: 1,
  currentPlayerIndex: 0,
  currentVoterIndex: 0,
  votesTally: {},
  eliminatedThisRound: [],
  alivePlayerIndices: [],
  wolfIndex: -1,
  newWolfIndex: -1,
  partyTimeRunning: false,
  partyTimeSeconds: 900, // 15 min
  discussionTimeRunning: false,
  discussionTimeSeconds: 180, // 3 min
  selectedVote: null,
  selectedWolfTarget: null,
  wolfEliminating: false, // Flag to track if we're in wolf elimination flow
  wolfQuestionIndex: 0, // Track which player is being asked if they're the wolf
  completedAgendas: {}, // { playerIndex: [agendaIndices] }
  gameHistory: [],
  
  startSetup() {
    this.gameState = 'setup';
    this.showScreen('setup-screen');
  },

  confirmSetup() {
    const inputs = document.querySelectorAll('.player-input');
    const names = Array.from(inputs).map(input => input.value.trim() || input.placeholder);
    this.players = names.map((name, idx) => ({
      index: idx,
      name: name,
      role: null,
      agendas: [],
      alive: true,
      powers: []
    }));
    
    // Get selected levels
    this.selectedLevels = {
      mild: document.getElementById('level-mild').checked,
      medium: document.getElementById('level-medium').checked,
      spicy: document.getElementById('level-spicy').checked
    };
    
    this.buildAgendaDeck();
    this.startNewRound();
  },

  buildAgendaDeck() {
    this.availableAgendas = [];
    if (this.selectedLevels.mild) this.availableAgendas.push(...AGENDAS_MILD.map((a, i) => ({ text: a, level: 'mild' })));
    if (this.selectedLevels.medium) this.availableAgendas.push(...AGENDAS_MEDIUM.map((a, i) => ({ text: a, level: 'medium' })));
    if (this.selectedLevels.spicy) this.availableAgendas.push(...AGENDAS_SPICY.map((a, i) => ({ text: a, level: 'spicy' })));
  },

  startNewRound() {
    // Get alive players
    this.alivePlayerIndices = this.players.map((p, i) => i).filter(i => this.players[i].alive);
    
    if (this.alivePlayerIndices.length <= 1) {
      this.endGame();
      return;
    }
    
    // Assign wolf randomly from alive players
    this.wolfIndex = this.alivePlayerIndices[Math.floor(Math.random() * this.alivePlayerIndices.length)];
    
    // Shuffle agendas
    this.buildAgendaDeck();
    let shuffled = [...this.availableAgendas].sort(() => Math.random() - 0.5);
    
    // Assign agendas
    this.players.forEach((player, idx) => {
      if (!player.alive) return;
      player.agendas = [];
      if (idx === this.wolfIndex) {
        player.role = 'Lupo';
        player.agendas = [shuffled.pop(), shuffled.pop(), shuffled.pop()];
      } else {
        // Assign unique animal roles to remaining players
        const availableAnimals = ['Mucca', 'Pecora', 'Cavallo', 'Cinghiale', 'Aquila'];
        const aliveAnimalPlayers = this.alivePlayerIndices.filter(i => i !== this.wolfIndex);
        const playerPosition = aliveAnimalPlayers.indexOf(idx);
        player.role = availableAnimals[playerPosition % availableAnimals.length];
        player.agendas = [shuffled.pop()];
      }
    });
    
    this.completedAgendas = {};
    this.eliminatedThisRound = [];
    this.currentPlayerIndex = 0;
    this.gameState = 'roleReveal';
    this.showScreen('role-reveal-screen');
    this.updateRoleReveal();
  },

  updateRoleReveal() {
    const player = this.players[this.alivePlayerIndices[this.currentPlayerIndex]];
    document.getElementById('reveal-player-name').textContent = player.name;
    document.getElementById('reveal-display-name').textContent = player.name;
  },

  revealRole() {
    const playerIdx = this.alivePlayerIndices[this.currentPlayerIndex];
    const player = this.players[playerIdx];
    
    document.getElementById('lock-state').classList.add('hidden');
    document.getElementById('revealed-state').classList.remove('hidden');
    
    // Display role
    const roleEmoji = ROLE_EMOJIS[player.role] || '👤';
    document.getElementById('role-box').textContent = `${roleEmoji}\n${player.role}`;
    
    // Display agendas with tap-to-reveal (except for wolf who sees all at once)
    const agendasContainer = document.getElementById('reveal-agendas');
    agendasContainer.innerHTML = '';
    player.agendas.forEach((agenda, idx) => {
      const agendaDiv = document.createElement('div');
      agendaDiv.className = 'agenda-item';
      agendaDiv.textContent = agenda.text;
      
      // Only add hidden-text class for non-wolf players
      if (playerIdx !== this.wolfIndex) {
        agendaDiv.classList.add('hidden-text');
        agendaDiv.onclick = function() {
          this.classList.toggle('hidden-text');
        };
        agendaDiv.title = 'Tap per rivelare/nascondere';
      }
      // Wolf sees all agendas revealed immediately
      
      agendasContainer.appendChild(agendaDiv);
    });
  },

  nextPlayerReveal() {
    this.currentPlayerIndex++;
    if (this.currentPlayerIndex >= this.alivePlayerIndices.length) {
      // Start party time
      this.partyTimeSeconds = 900;
      this.partyTimeRunning = false;
      this.gameState = 'partyTime';
      this.showScreen('party-time-screen');
      this.updateTimerDisplay();
    } else {
      document.getElementById('lock-state').classList.remove('hidden');
      document.getElementById('revealed-state').classList.add('hidden');
      this.updateRoleReveal();
    }
  },

  updateTimerDisplay() {
    const minutes = Math.floor(this.partyTimeSeconds / 60);
    const seconds = this.partyTimeSeconds % 60;
    document.getElementById('timer-value').textContent = 
      `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  },

  toggleTimer() {
    this.partyTimeRunning = !this.partyTimeRunning;
    const btn = document.getElementById('pause-btn');
    if (this.partyTimeRunning) {
      btn.textContent = '▶️ Riprendi';
      this.startTimer();
    } else {
      btn.textContent = '⏸️ Pausa';
    }
  },

  startTimer() {
    const interval = setInterval(() => {
      if (!this.partyTimeRunning) {
        clearInterval(interval);
        return;
      }
      if (this.partyTimeSeconds > 0) {
        this.partyTimeSeconds--;
        this.updateTimerDisplay();
      } else {
        clearInterval(interval);
        this.partyTimeRunning = false;
      }
    }, 1000);
  },

  adjustTimer(seconds) {
    this.partyTimeSeconds = Math.max(0, this.partyTimeSeconds + seconds);
    this.updateTimerDisplay();
  },

  endPartyTime() {
    this.partyTimeRunning = false;
    this.gameState = 'discussion';
    this.discussionTimeSeconds = 180;
    this.discussionTimeRunning = false;
    this.showScreen('discussion-screen');
    this.updateDiscussionScreen();
  },

  updateDiscussionScreen() {
    const alivePlayers = this.alivePlayerIndices.map(idx => this.players[idx]);
    const badgesHtml = alivePlayers.map(p => `<div class="player-badge">${p.name}</div>`).join('');
    document.getElementById('discussion-players').innerHTML = badgesHtml;
    this.updateDiscussionTimer();
  },

  updateDiscussionTimer() {
    const minutes = Math.floor(this.discussionTimeSeconds / 60);
    const seconds = this.discussionTimeSeconds % 60;
    document.getElementById('discussion-timer').textContent = 
      `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  },

  toggleDiscussionTimer() {
    this.discussionTimeRunning = !this.discussionTimeRunning;
    const btn = document.getElementById('disc-pause-btn');
    if (this.discussionTimeRunning) {
      btn.textContent = '▶️';
      this.startDiscussionTimer();
    } else {
      btn.textContent = '⏸️';
    }
  },

  adjustDiscussionTimer(seconds) {
    this.discussionTimeSeconds = Math.max(0, this.discussionTimeSeconds + seconds);
    this.updateDiscussionTimer();
  },

  startDiscussionTimer() {
    const interval = setInterval(() => {
      if (!this.discussionTimeRunning) {
        clearInterval(interval);
        return;
      }
      if (this.discussionTimeSeconds > 0) {
        this.discussionTimeSeconds--;
        this.updateDiscussionTimer();
      } else {
        clearInterval(interval);
        this.discussionTimeRunning = false;
      }
    }, 1000);
  },

  startVoting() {
    this.gameState = 'voting';
    this.votesTally = {};
    this.currentVoterIndex = 0;
    this.selectedVote = null;
    this.showScreen('voting-screen');
    this.updateVotingScreen();
  },

  updateVotingScreen() {
    const voterIdx = this.alivePlayerIndices[this.currentVoterIndex];
    const voter = this.players[voterIdx];
    document.getElementById('voting-player-name').textContent = voter.name;
    document.getElementById('voting-display-name').textContent = voter.name;
  },

  revealVotingScreen() {
    document.getElementById('voting-lock').classList.add('hidden');
    document.getElementById('voting-reveal').classList.remove('hidden');
    
    const voterIdx = this.alivePlayerIndices[this.currentVoterIndex];
    const voter = this.players[voterIdx];
    
    // Check if voter is a wolf
    if (voter.role === 'Lupo') {
      // Show wolf message
      document.getElementById('voting-normal').classList.add('hidden');
      document.getElementById('voting-wolf').classList.remove('hidden');
    } else {
      // Show voting options
      document.getElementById('voting-wolf').classList.add('hidden');
      document.getElementById('voting-normal').classList.remove('hidden');
      
      const optionsContainer = document.getElementById('voting-options');
      optionsContainer.innerHTML = '';
      this.alivePlayerIndices.forEach(targetIdx => {
        if (targetIdx !== voterIdx) {
          const btn = document.createElement('button');
          btn.className = 'btn vote-option';
          btn.textContent = this.players[targetIdx].name;
          btn.onclick = () => this.selectVote(targetIdx, btn);
          optionsContainer.appendChild(btn);
        }
      });
    }
  },

  selectVote(targetIdx, element) {
    document.querySelectorAll('.vote-option').forEach(btn => btn.classList.remove('selected'));
    element.classList.add('selected');
    this.selectedVote = targetIdx;
  },

  nextVoter() {
    const voterIdx = this.alivePlayerIndices[this.currentVoterIndex];
    if (this.selectedVote !== null) {
      this.votesTally[this.selectedVote] = (this.votesTally[this.selectedVote] || 0) + 1;
    }
    
    this.currentVoterIndex++;
    if (this.currentVoterIndex >= this.alivePlayerIndices.length) {
      // Show results
      this.gameState = 'voteResults';
      this.showScreen('vote-results-screen');
      this.displayVoteResults();
    } else {
      this.selectedVote = null;
      document.getElementById('voting-lock').classList.remove('hidden');
      document.getElementById('voting-reveal').classList.add('hidden');
      this.updateVotingScreen();
    }
  },

  displayVoteResults() {
    const resultsContainer = document.getElementById('vote-results');
    resultsContainer.innerHTML = '';
    
    // Sort by votes descending
    const sortedVotes = Object.entries(this.votesTally).sort((a, b) => b[1] - a[1]);
    
    sortedVotes.forEach(([targetIdx, votes]) => {
      const player = this.players[parseInt(targetIdx)];
      const resultDiv = document.createElement('div');
      resultDiv.className = 'vote-result';
      resultDiv.innerHTML = `
        <span>${player.name}</span>
        <span class="vote-count">${votes} ${votes === 1 ? 'voto' : 'voti'}</span>
      `;
      resultsContainer.appendChild(resultDiv);
    });
  },

  proceedToElimination() {
    // Find who got most votes
    let maxVotes = -1;
    let eliminatedIdx = -1;
    for (const [targetIdx, votes] of Object.entries(this.votesTally)) {
      if (votes > maxVotes) {
        maxVotes = votes;
        eliminatedIdx = parseInt(targetIdx);
      }
    }
    
    if (eliminatedIdx === -1) {
      alert('Nessuno ha ricevuto voti!');
      return;
    }
    
    this.wolfEliminating = false;
    this.showElimination(eliminatedIdx);
  },

  showElimination(playerIdx) {
    const player = this.players[playerIdx];
    const roleEmoji = ROLE_EMOJIS[player.role] || '👤';
    
    document.getElementById('eliminated-name').textContent = player.name;
    document.getElementById('eliminated-role').textContent = `${roleEmoji}\n${player.role}`;
    
    this.gameState = 'elimination';
    this.showScreen('elimination-screen');
    this.eliminatedThisRound.push(playerIdx);
  },

  afterElimination() {
    const eliminatedIdx = this.eliminatedThisRound[this.eliminatedThisRound.length - 1];
    const player = this.players[eliminatedIdx];
    
    player.alive = false;
    
    // If wolf just eliminated someone, proceed to agenda check
    if (this.wolfEliminating) {
      this.wolfEliminating = false;
      // Check if game is over
      const alivePlayers = this.players.filter(p => p.alive);
      if (alivePlayers.length <= 1) {
        this.endGame('Wolf wins! (Only wolf remains)');
        return;
      }
      // Proceed to agenda check
      this.startAgendaCheckPhase();
      return;
    }
    
    // Check win conditions after voting elimination
    if (eliminatedIdx === this.wolfIndex) {
      // Wolf was eliminated by vote
      const alivePlayers = this.players.filter(p => p.alive);
      if (alivePlayers.length <= 1) {
        this.endGame('Animals win!');
        return;
      }
      this.checkWolfEliminatedFlow();
    } else {
      // Animal was eliminated by vote, check if wolf should eliminate another
      this.checkWolfSurvivedFlow();
    }
  },

  checkWolfSurvivedFlow() {
    // Check if wolf is still alive
    if (this.players[this.wolfIndex].alive) {
      // Start asking each player if they're the wolf
      this.wolfQuestionIndex = 0;
      this.selectedWolfTarget = null; // Reset selection
      this.gameState = 'wolfPower';
      this.showScreen('wolf-power-screen');
      this.updateWolfQuestion();
    } else {
      this.checkWolfEliminatedFlow();
    }
  },

  updateWolfQuestion() {
    const alivePlayers = this.players.map((p, i) => i).filter(i => this.players[i].alive);
    const currentPlayerIdx = alivePlayers[this.wolfQuestionIndex];
    const playerName = this.players[currentPlayerIdx].name;
    
    document.getElementById('wolf-question-player').textContent = playerName;
    document.getElementById('wolf-question-screen').classList.remove('hidden');
    document.getElementById('wolf-reveal').classList.add('hidden');
  },

  wolfQuestionYes() {
    // The wolf has revealed themselves, show elimination screen
    this.revealWolfChoice();
  },

  wolfQuestionNo() {
    // Move to next player
    this.wolfQuestionIndex++;
    const alivePlayers = this.players.map((p, i) => i).filter(i => this.players[i].alive);
    
    if (this.wolfQuestionIndex >= alivePlayers.length) {
      // All players have been asked, but wolf didn't reveal - this shouldn't happen
      // But just in case, proceed to agenda check
      this.startAgendaCheckPhase();
    } else {
      this.updateWolfQuestion();
    }
  },

  revealWolfChoice() {
    document.getElementById('wolf-question-screen').classList.add('hidden');
    document.getElementById('wolf-reveal').classList.remove('hidden');
    
    const optionsContainer = document.getElementById('wolf-options');
    optionsContainer.innerHTML = '';
    const alivePlayers = this.players.map((p, i) => i).filter(i => this.players[i].alive);
    alivePlayers.forEach(targetIdx => {
      if (targetIdx !== this.wolfIndex) {
        const btn = document.createElement('button');
        btn.className = 'btn vote-option';
        btn.textContent = this.players[targetIdx].name;
        btn.onclick = () => this.selectWolfTarget(targetIdx, btn);
        optionsContainer.appendChild(btn);
      }
    });
  },

  selectWolfTarget(targetIdx, element) {
    document.querySelectorAll('#wolf-options .vote-option').forEach(btn => btn.classList.remove('selected'));
    element.classList.add('selected');
    this.selectedWolfTarget = targetIdx;
  },

  confirmWolfChoice() {
    if (this.selectedWolfTarget === null) {
      // No target selected, show message or just do nothing
      alert('Seleziona un giocatore da eliminare prima di confermare.');
      return;
    }
    
    this.wolfEliminating = true;
    this.showElimination(this.selectedWolfTarget);
  },

  skipWolfElimination() {
    // Wolf chooses not to eliminate anyone, proceed to agenda check
    this.wolfEliminating = false;
    this.startAgendaCheckPhase();
  },

  checkWolfEliminatedFlow() {
    // Wolf is dead, redistribute agendas
    const alivePlayers = this.players.map((p, i) => i).filter(i => this.players[i].alive);
    
    if (alivePlayers.length <= 1) {
      this.endGame('Animals win!');
      return;
    }
    
    // Proceed to agenda check phase
    this.startAgendaCheckPhase();
  },

  startAgendaCheckPhase() {
    this.completedAgendas = {};
    this.currentPlayerIndex = 0;
    this.gameState = 'agendaCheck';
    this.showScreen('agenda-check-screen');
    this.updateAgendaCheckScreen();
  },

  updateAgendaCheckScreen() {
    const alivePlayers = this.players.map((p, i) => i).filter(i => this.players[i].alive);
    if (this.currentPlayerIndex >= alivePlayers.length) {
      // All alive players checked agendas, start new round
      this.currentRound++;
      
      // Check wolf win conditions
      if (this.currentRound > 2) {
        this.endGame('Wolf wins! (Survived 2 rounds)');
        return;
      }
      
      this.startNewRound();
      return;
    }
    
    const playerIdx = alivePlayers[this.currentPlayerIndex];
    const player = this.players[playerIdx];
    document.getElementById('agenda-player-name').textContent = player.name;
    document.getElementById('agenda-display-name').textContent = player.name;
  },

  revealAgendaCheck() {
    document.getElementById('agenda-lock').classList.add('hidden');
    document.getElementById('agenda-reveal').classList.remove('hidden');
    
    const alivePlayers = this.players.map((p, i) => i).filter(i => this.players[i].alive);
    const playerIdx = alivePlayers[this.currentPlayerIndex];
    const player = this.players[playerIdx];
    
    const checkboxesContainer = document.getElementById('agenda-checkboxes');
    checkboxesContainer.innerHTML = '';
    player.agendas.forEach((agenda, idx) => {
      const label = document.createElement('label');
      label.className = 'agenda-checkbox';
      label.innerHTML = `
        <input type="checkbox" data-idx="${idx}" />
        <span class="agenda-text">${agenda.text}</span>
      `;
      checkboxesContainer.appendChild(label);
    });
  },

  nextAgendaCheck() {
    const alivePlayers = this.players.map((p, i) => i).filter(i => this.players[i].alive);
    const playerIdx = alivePlayers[this.currentPlayerIndex];
    const completed = Array.from(document.querySelectorAll('.agenda-checkbox input:checked')).map(cb => cb.dataset.idx);
    
    if (!this.completedAgendas[playerIdx]) {
      this.completedAgendas[playerIdx] = [];
    }
    completed.forEach(idx => {
      this.completedAgendas[playerIdx].push(parseInt(idx));
    });
    
    this.currentPlayerIndex++;
    if (this.currentPlayerIndex >= alivePlayers.length) {
      // Check wolf win condition (completed all agendas)
      if (this.players[this.wolfIndex].agendas.length === 3 && 
          this.completedAgendas[this.wolfIndex]?.length === 3) {
        this.endGame('Wolf wins! (Completed all agendas)');
      } else {
        // Start next round
        this.currentRound++;
        if (this.currentRound > 2) {
          this.endGame('Wolf wins! (Survived 2 rounds)');
          return;
        }
        this.startNewRound();
      }
    } else {
      document.getElementById('agenda-lock').classList.remove('hidden');
      document.getElementById('agenda-reveal').classList.add('hidden');
      this.updateAgendaCheckScreen();
    }
  },

  endGame(reason = 'Game Over') {
    this.gameState = 'gameEnd';
    this.showScreen('game-end-screen');
    
    let title = 'PARTITA FINITA';
    let summary = '';
    
    if (reason.includes('Wolf wins')) {
      title = '🐺 IL LUPO HA VINTO! 🐺';
      summary += `<p><strong>Il Lupo era:</strong> ${this.players[this.wolfIndex].name}</p>`;
    } else if (reason.includes('Animals win')) {
      title = '🎉 GLI ANIMALI HANNO VINTO! 🎉';
      summary += `<p><strong>Il Lupo segreto era:</strong> ${this.players[this.wolfIndex].name}</p>`;
    }
    
    document.getElementById('end-title').textContent = title;
    
    // Add summary info
    summary += `<h3>Riepilogo Partita:</h3>`;
    summary += `<p><strong>Round completati:</strong> ${this.currentRound}</p>`;
    summary += `<p><strong>Giocatori eliminati:</strong> ${this.eliminatedThisRound.map(idx => this.players[idx].name).join(', ')}</p>`;
    
    summary += `<h3>Status Giocatori:</h3>`;
    this.players.forEach(player => {
      if (player.alive) {
        summary += `<p>✅ ${player.name} (${player.role}) - SOPRAVVISSUTO</p>`;
      } else {
        summary += `<p>❌ ${player.name} (${player.role}) - ELIMINATO</p>`;
      }
    });
    
    document.getElementById('end-summary').innerHTML = summary;
  },

  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
  },

  backHome() {
    this.gameState = 'home';
    this.players = [];
    this.eliminatedThisRound = [];
    this.completedAgendas = {};
    this.votesTally = {};
    this.partyTimeRunning = false;
    this.discussionTimeRunning = false;
    this.showScreen('home-screen');
  }
};

// Start with home screen
window.addEventListener('load', () => {
  window.game = game; // Make game globally accessible
  game.showScreen('home-screen');
});
