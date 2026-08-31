// Logica dell'app. Nessuna libreria esterna: tutto vanilla JS.

const STORAGE_KEY = "fascicolo-progress-v1";
let progress = loadProgress();

function loadProgress(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw){
      const parsed = JSON.parse(raw);
      return Object.assign({ cases:{}, texts:{}, ciphers:{}, sudokus:{}, crossword:{} }, parsed);
    }
  }catch(e){}
  return { cases:{}, texts:{}, ciphers:{}, sudokus:{}, crossword:{} };
}
function saveProgress(){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }catch(e){}
}

// ---------- NAVIGATION ----------
const views = document.querySelectorAll("section.view");
const tabButtons = document.querySelectorAll("nav.tabs button");
tabButtons.forEach(btn=>{
  btn.addEventListener("click", ()=> switchView(btn.dataset.view));
});
function switchView(name){
  views.forEach(v=>v.classList.remove("active"));
  tabButtons.forEach(b=>b.classList.remove("active"));
  document.getElementById("view-"+name).classList.add("active");
  document.querySelector(`nav.tabs button[data-view="${name}"]`).classList.add("active");
  window.scrollTo({top:0,behavior:"instant"});
}

function updateCounts(){
  const cSolved = Object.keys(progress.cases).length;
  const tSolved = Object.keys(progress.texts).length;
  const ciSolved = Object.keys(progress.ciphers).length;
  const sSolved = Object.keys(progress.sudokus).length;
  const cwSolved = Object.keys(progress.crossword).length;
  document.getElementById("casiCount").textContent = `${cSolved}/${CASES.length}`;
  document.getElementById("engCount").textContent = `${tSolved}/${TEXTS.length}`;
  document.getElementById("cifCount").textContent = `${ciSolved}/${CIPHERS.length}`;
  document.getElementById("sudCount").textContent = `${sSolved}/${SUDOKUS.length}`;
  document.getElementById("cruCount").textContent = `${cwSolved}/1`;
  const total = CASES.length + TEXTS.length + CIPHERS.length + SUDOKUS.length + 1;
  document.getElementById("progressStamp").textContent = `${cSolved+tSolved+ciSolved+sSolved+cwSolved}/${total} RISOLTI`;
}

// ---------- CASI ----------
const viewCasi = document.getElementById("view-casi");

function renderCaseDetail(c){
  viewCasi.innerHTML = `
    <button class="back-btn">&larr; Torna ai casi</button>
    <div class="panel">
      <span class="badge ${c.difficulty}">${c.difficulty.toUpperCase()}</span>
      <h2>${c.title}</h2>
      <p class="scenario">${c.scenario}</p>
      <div class="clues">${c.clues.map(cl=>`<p>&bull; ${cl}</p>`).join("")}</div>
      <p><strong>${c.question}</strong></p>
      <div class="options" id="caseOpts"></div>
      <div class="solution" id="caseSolution"></div>
    </div>
  `;
  viewCasi.querySelector(".back-btn").addEventListener("click", renderCasiFull);
  const optsWrap = document.getElementById("caseOpts");
  c.options.forEach((opt,i)=>{
    const b = document.createElement("button");
    b.className = "opt";
    b.textContent = opt;
    b.addEventListener("click", ()=>{
      const allOpts = optsWrap.querySelectorAll(".opt");
      allOpts.forEach(o=>o.disabled = true);
      if(i === c.correct){
        b.classList.add("correct");
        progress.cases[c.id] = true;
        saveProgress();
        updateCounts();
      } else {
        b.classList.add("wrong");
        allOpts[c.correct].classList.add("correct");
      }
      const sol = document.getElementById("caseSolution");
      sol.innerHTML = `<b>${i===c.correct ? "Esatto." : "Non proprio."}</b> ${c.explanation}`;
      sol.classList.add("show");
    });
    optsWrap.appendChild(b);
  });
}

function renderCasiFull(){
  document.getElementById("view-casi").innerHTML = `
    <p class="intro-text">Dodici casi, dalla scomparsa di un gatto a un omicidio in villa. Leggi gli indizi con calma: ogni caso si risolve solo con la logica, non con i tuoi giudizi generali.</p>
    <div id="casiList"></div>
  `;
  const list = document.getElementById("casiList");
  CASES.forEach(c=>{
    const done = !!progress.cases[c.id];
    const card = document.createElement("div");
    card.className = "card" + (done ? " done":"");
    card.innerHTML = `
      <span class="badge ${c.difficulty}">${c.difficulty.toUpperCase()}</span>
      ${done ? '<span class="badge solved">RISOLTO</span>' : ''}
      <h3>${c.title}</h3>
      <p class="meta">Caso #${String(c.id).padStart(2,'0')}</p>
    `;
    card.addEventListener("click", ()=> renderCaseDetail(c));
    list.appendChild(card);
  });
}

// ---------- ENGLISH ----------
const viewEng = document.getElementById("view-english");

function renderEngFull(){
  viewEng.innerHTML = `
    <p class="intro-text">Otto brevi testi in inglese, livello facile (A1&ndash;A2). Leggi con calma e rispondi alle domande.</p>
    <div id="engList"></div>
  `;
  const list = document.getElementById("engList");
  TEXTS.forEach(t=>{
    const done = !!progress.texts[t.id];
    const card = document.createElement("div");
    card.className = "card" + (done ? " done":"");
    card.innerHTML = `
      ${done ? '<span class="badge solved">LETTO</span>' : ''}
      <h3>${t.title}</h3>
      <p class="meta">Testo #${String(t.id).padStart(2,'0')} &middot; ${t.questions.length} domande</p>
    `;
    card.addEventListener("click", ()=> renderTextDetail(t));
    list.appendChild(card);
  });
}

function renderTextDetail(t){
  viewEng.innerHTML = `
    <button class="back-btn">&larr; Torna ai testi</button>
    <div class="panel">
      <h2>${t.title}</h2>
      <p class="passage">${t.passage}</p>
      <div id="qBlocks"></div>
    </div>
  `;
  viewEng.querySelector(".back-btn").addEventListener("click", renderEngFull);
  const qWrap = document.getElementById("qBlocks");
  let answered = 0;
  t.questions.forEach((q, qi)=>{
    const block = document.createElement("div");
    block.className = "qblock";
    block.innerHTML = `<p class="q">${qi+1}. ${q.q}</p><div class="options"></div><div class="solution" id="sol-${qi}"></div>`;
    const optsWrap = block.querySelector(".options");
    q.options.forEach((opt,i)=>{
      const b = document.createElement("button");
      b.className = "opt";
      b.textContent = opt;
      b.addEventListener("click", ()=>{
        const allOpts = optsWrap.querySelectorAll(".opt");
        allOpts.forEach(o=>o.disabled = true);
        if(i === q.correct){ b.classList.add("correct"); }
        else { b.classList.add("wrong"); allOpts[q.correct].classList.add("correct"); }
        const sol = block.querySelector(".solution");
        sol.innerHTML = `<b>${i===q.correct ? "Esatto." : "Non proprio."}</b> ${q.exp}`;
        sol.classList.add("show");
        answered++;
        if(answered === t.questions.length){
          progress.texts[t.id] = true;
          saveProgress();
          updateCounts();
        }
      });
      optsWrap.appendChild(b);
    });
    qWrap.appendChild(block);
  });
}

// ---------- CIFRARIO ----------
const viewCif = document.getElementById("view-cifrario");

function caesarDecode(text, shift){
  return text.replace(/[A-Z]/g, ch=>{
    const code = ((ch.charCodeAt(0) - 65 - shift) % 26 + 26) % 26;
    return String.fromCharCode(code + 65);
  });
}
function caesarEncode(text, shift){
  return text.replace(/[A-Z]/g, ch=>{
    const code = ((ch.charCodeAt(0) - 65 + shift) % 26 + 26) % 26;
    return String.fromCharCode(code + 65);
  });
}
function normalize(s){ return s.replace(/\s+/g," ").trim().toUpperCase(); }

function renderCifFull(){
  viewCif.innerHTML = `
    <p class="intro-text">Un investigatore deve saper leggere anche i messaggi in codice. Quattro cifrari di Cesare da decifrare, ruotando la rotella.</p>
    <div id="cifList"></div>
  `;
  const list = document.getElementById("cifList");
  CIPHERS.forEach(ci=>{
    const done = !!progress.ciphers[ci.id];
    const card = document.createElement("div");
    card.className = "card" + (done ? " done":"");
    card.innerHTML = `
      ${done ? '<span class="badge solved">DECIFRATO</span>' : ''}
      <h3>Messaggio #${String(ci.id).padStart(2,'0')}</h3>
      <p class="meta">${ci.plain.length} caratteri circa</p>
    `;
    card.addEventListener("click", ()=> renderCipherDetail(ci));
    list.appendChild(card);
  });
}

function renderCipherDetail(ci){
  const cipherText = caesarEncode(ci.plain, ci.shift);
  let userShift = 0;
  viewCif.innerHTML = `
    <button class="back-btn">&larr; Torna al cifrario</button>
    <div class="panel">
      <h2>Messaggio cifrato</h2>
      <div class="cipher-msg">${cipherText}</div>
      <p style="font-size:.88rem;color:var(--ink-soft);">Suggerimento: ${ci.hint}</p>
      <div class="cipher-controls">
        <button id="shiftMinus">&minus;</button>
        <span id="shiftLabel">scarto: 0</span>
        <button id="shiftPlus">+</button>
      </div>
      <div class="cipher-out" id="cipherOut">${cipherText}</div>
      <div style="text-align:center;">
        <button class="primary" id="checkBtn">Verifica soluzione</button>
      </div>
      <div class="solution" id="cifSolution"></div>
    </div>
  `;
  viewCif.querySelector(".back-btn").addEventListener("click", renderCifFull);
  const out = document.getElementById("cipherOut");
  const label = document.getElementById("shiftLabel");
  function update(){
    label.textContent = "scarto: " + userShift;
    out.textContent = caesarDecode(cipherText, userShift);
  }
  document.getElementById("shiftMinus").addEventListener("click", ()=>{
    userShift = (userShift + 25) % 26; update();
  });
  document.getElementById("shiftPlus").addEventListener("click", ()=>{
    userShift = (userShift + 1) % 26; update();
  });
  document.getElementById("checkBtn").addEventListener("click", ()=>{
    const sol = document.getElementById("cifSolution");
    if(normalize(out.textContent) === normalize(ci.plain)){
      sol.innerHTML = `<b>Decifrato correttamente.</b> Il messaggio dice: &laquo;${ci.plain}&raquo;.`;
      progress.ciphers[ci.id] = true;
      saveProgress();
      updateCounts();
    } else {
      sol.innerHTML = `<b>Non ancora.</b> Prova a cambiare lo scarto della rotella e verifica di nuovo.`;
    }
    sol.classList.add("show");
  });
}

// ---------- SUDOKU ----------
const viewSud = document.getElementById("view-sudoku");

function renderSudFull(){
  viewSud.innerHTML = `
    <p class="intro-text">Tre sudoku, dal facile al difficile: giusto il tempo che manca prima dell'atterraggio.</p>
    <div id="sudList"></div>
  `;
  const list = document.getElementById("sudList");
  SUDOKUS.forEach(s=>{
    const done = !!progress.sudokus[s.id];
    const card = document.createElement("div");
    card.className = "card" + (done ? " done":"");
    card.innerHTML = `
      <span class="badge ${s.difficulty}">${s.difficulty.toUpperCase()}</span>
      ${done ? '<span class="badge solved">RISOLTO</span>' : ''}
      <h3>Sudoku #${s.id}</h3>
      <p class="meta">Griglia 9&times;9</p>
    `;
    card.addEventListener("click", ()=> renderSudokuDetail(s));
    list.appendChild(card);
  });
}

function renderSudokuDetail(s){
  viewSud.innerHTML = `
    <button class="back-btn">&larr; Torna ai sudoku</button>
    <div class="panel">
      <span class="badge ${s.difficulty}">${s.difficulty.toUpperCase()}</span>
      <h2>Sudoku #${s.id}</h2>
      <div class="sudoku-grid" id="sudGrid"></div>
      <div class="sud-actions">
        <button id="sudCheck" class="primary">Verifica</button>
        <button id="sudClear">Pulisci i miei numeri</button>
      </div>
      <div class="solution" id="sudSolution"></div>
    </div>
  `;
  viewSud.querySelector(".back-btn").addEventListener("click", renderSudFull);
  const grid = document.getElementById("sudGrid");
  for(let r=0;r<9;r++){
    for(let c=0;c<9;c++){
      const val = s.puzzle[r][c];
      const inp = document.createElement("input");
      inp.maxLength = 1;
      inp.inputMode = "numeric";
      inp.dataset.r = r; inp.dataset.c = c;
      let cls = "";
      if(c%3===2 && c!==8) cls += " thick-r";
      if(r%3===2 && r!==8) cls += " thick-b";
      inp.className = cls.trim();
      if(val !== 0){
        inp.value = val;
        inp.readOnly = true;
        inp.classList.add("given");
      } else {
        inp.addEventListener("input", ()=>{
          inp.value = inp.value.replace(/[^1-9]/g,"").slice(0,1);
          inp.classList.remove("right","wrong");
        });
      }
      grid.appendChild(inp);
    }
  }
  document.getElementById("sudClear").addEventListener("click", ()=>{
    grid.querySelectorAll("input:not(.given)").forEach(inp=>{
      inp.value=""; inp.classList.remove("right","wrong");
    });
  });
  document.getElementById("sudCheck").addEventListener("click", ()=>{
    let allCorrect = true, allFilled = true;
    grid.querySelectorAll("input").forEach(inp=>{
      const r = +inp.dataset.r, c = +inp.dataset.c;
      const expected = s.solution[r][c];
      if(inp.classList.contains("given")) return;
      if(!inp.value){ allFilled = false; return; }
      if(+inp.value === expected){
        inp.classList.add("right"); inp.classList.remove("wrong");
      } else {
        inp.classList.add("wrong"); inp.classList.remove("right");
        allCorrect = false;
      }
    });
    const sol = document.getElementById("sudSolution");
    if(!allFilled){
      sol.innerHTML = "<b>Mancano ancora dei numeri.</b> Riempi tutte le caselle bianche prima di verificare.";
    } else if(allCorrect){
      sol.innerHTML = "<b>Perfetto.</b> Il sudoku è risolto correttamente.";
      progress.sudokus[s.id] = true;
      saveProgress();
      updateCounts();
    } else {
      sol.innerHTML = "<b>Non ancora.</b> Le caselle rosse contengono un numero sbagliato.";
    }
    sol.classList.add("show");
  });
}

// ---------- CRUCIVERBA ----------
const viewCru = document.getElementById("view-cruciverba");

function buildCwMap(){
  const map = {};
  CROSSWORD.filled.forEach(cell=>{ map[cell.r+"_"+cell.c] = cell; });
  return map;
}

function renderCruFull(){
  const done = !!progress.crossword[1];
  viewCru.innerHTML = `
    <p class="intro-text">Un cruciverba a tema investigativo. Le caselle numerate segnano l'inizio di ogni parola, orizzontale o verticale.</p>
    <div class="card${done? ' done':''}" id="cruCard">
      ${done ? '<span class="badge solved">RISOLTO</span>' : ''}
      <h3>Il gergo dell'investigatore</h3>
      <p class="meta">7 parole &middot; ${CROSSWORD.filled.length} caselle</p>
    </div>
  `;
  document.getElementById("cruCard").addEventListener("click", renderCrosswordDetail);
}

function renderCrosswordDetail(){
  const map = buildCwMap();
  viewCru.innerHTML = `
    <button class="back-btn">&larr; Torna al cruciverba</button>
    <div class="panel">
      <h2>Il gergo dell'investigatore</h2>
      <div class="crossword-grid" id="cruGrid" style="grid-template-columns:repeat(${CROSSWORD.cols},1fr);"></div>
      <div class="cw-clues">
        <h4>ORIZZONTALI</h4>
        ${CROSSWORD.clues.filter(cl=>cl.dir==="across").map(cl=>`<p>${cl.num}. ${cl.text} (${cl.answer.length})</p>`).join("")}
        <h4>VERTICALI</h4>
        ${CROSSWORD.clues.filter(cl=>cl.dir==="down").map(cl=>`<p>${cl.num}. ${cl.text} (${cl.answer.length})</p>`).join("")}
      </div>
      <div class="sud-actions">
        <button id="cruCheck" class="primary">Verifica</button>
        <button id="cruClear">Pulisci</button>
      </div>
      <div class="solution" id="cruSolution"></div>
    </div>
  `;
  viewCru.querySelector(".back-btn").addEventListener("click", renderCruFull);
  const grid = document.getElementById("cruGrid");
  for(let r=0;r<CROSSWORD.rows;r++){
    for(let c=0;c<CROSSWORD.cols;c++){
      const key = r+"_"+c;
      const cellDiv = document.createElement("div");
      if(map[key]){
        cellDiv.className = "cw-cell filled";
        if(map[key].num) cellDiv.innerHTML = `<span class="cw-num">${map[key].num}</span>`;
        const inp = document.createElement("input");
        inp.maxLength = 1;
        inp.dataset.r = r; inp.dataset.c = c;
        inp.addEventListener("input", ()=>{
          inp.value = inp.value.replace(/[^a-zA-Zà-öø-ÿ]/g,"").slice(0,1).toUpperCase();
          inp.classList.remove("right","wrong");
        });
        cellDiv.appendChild(inp);
      } else {
        cellDiv.className = "cw-cell blocked";
      }
      grid.appendChild(cellDiv);
    }
  }
  document.getElementById("cruClear").addEventListener("click", ()=>{
    grid.querySelectorAll("input").forEach(inp=>{ inp.value=""; inp.classList.remove("right","wrong"); });
  });
  document.getElementById("cruCheck").addEventListener("click", ()=>{
    let allCorrect = true, allFilled = true;
    grid.querySelectorAll("input").forEach(inp=>{
      const key = inp.dataset.r+"_"+inp.dataset.c;
      const expected = map[key].letter;
      if(!inp.value){ allFilled = false; return; }
      if(inp.value.toUpperCase() === expected){
        inp.classList.add("right"); inp.classList.remove("wrong");
      } else {
        inp.classList.add("wrong"); inp.classList.remove("right");
        allCorrect = false;
      }
    });
    const sol = document.getElementById("cruSolution");
    if(!allFilled){
      sol.innerHTML = "<b>Mancano ancora delle lettere.</b> Riempi tutte le caselle bianche prima di verificare.";
    } else if(allCorrect){
      sol.innerHTML = "<b>Perfetto.</b> Il cruciverba è completo.";
      progress.crossword[1] = true;
      saveProgress();
      updateCounts();
    } else {
      sol.innerHTML = "<b>Non ancora.</b> Le caselle rosse contengono una lettera sbagliata.";
    }
    sol.classList.add("show");
  });
}

// ---------- INIT ----------
renderCasiFull();
renderEngFull();
renderCifFull();
renderSudFull();
renderCruFull();
updateCounts();
