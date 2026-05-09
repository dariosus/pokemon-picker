// ── State ──────────────────────────────────────────────────────────────────
const S = {
  phase: 'home',      // home | round1 | round2 | round3 | round4 | results
  search: '',
  round1: new Set(),  // liked
  round2: new Set(),  // thrilled (subset of round1)
  round3: new Set(),  // favorites (subset of round2)
  ranked: [],         // ordered IDs for round4 (from round3)
  team:   new Set(),  // up to 6 (from ranked)
  mega:   null,       // { pokemonId, megaName } | null
  filterTypes: new Set(), // OR within selected types
  filterGens:  new Set(), // OR within selected gens
  shinies:     new Set(), // pokemon IDs with shiny sprite on results
  importText: '',
  importError: null,
  copied: false,
};

const ROUND_CFG = [
  { n:1, emoji:'❤️',  color:'#FF6B6B', title:'Choose Pokémon You Like',
    desc:'Select every Pokémon you like — be generous, you\'ll narrow things down over the next rounds. ✨ You\'ll be able to choose shiny sprites on the results screen.' },
  { n:2, emoji:'⚡',  color:'#FF9F43', title:'Pokémon You\'d Be Thrilled to Have',
    desc:'From your liked picks, choose the ones you\'d genuinely be thrilled to have. Be more selective this time.' },
  { n:3, emoji:'⭐',  color:'#A29BFE', title:'Your Favorites',
    desc:'From your thrilled picks, select your absolute favorites. These will be ranked and used to build your team.' },
  { n:4, emoji:'🏆',  color:'#00CEC9', title:'Rank & Build Your Team',
    desc:'Reorder from most to least loved using ▲▼. Mark up to 6 as your team and pick a Mega Evolution if one is available.' },
];

// ── Helpers ────────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const app = () => $('app');

function getPokemon(id) {
  return ALL_POKEMON.find(p => p.id === id || p.id === String(id));
}

function spriteUrl(p) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.spriteId}.png`;
}

function typeColor(type) { return TYPE_COLORS[type] || '#888'; }

const GEN_RANGES = [[1,151],[152,251],[252,386],[387,493],[494,649],[650,721],[722,809],[810,905],[906,1025]];
function pokemonGen(p) {
  const n = parseInt(p.id);
  return GEN_RANGES.findIndex(([lo,hi]) => n >= lo && n <= hi) + 1 || 9;
}

function filtered(pool) {
  let result = pool;
  const q = S.search.trim().toLowerCase();
  if (q) result = result.filter(p => p.name.toLowerCase().includes(q) || p.types.some(t => t.includes(q)));
  if (S.filterTypes.size) result = result.filter(p => p.types.some(t => S.filterTypes.has(t)));
  if (S.filterGens.size)  result = result.filter(p => S.filterGens.has(pokemonGen(p)));
  return result;
}

function poolFor(round) {
  if (round === 1) return ALL_POKEMON;
  if (round === 2) return ALL_POKEMON.filter(p => S.round1.has(p.id));
  if (round === 3) return ALL_POKEMON.filter(p => S.round2.has(p.id));
  return [];
}

function teamMegaOptions() {
  const opts = [];
  for (const id of S.team) {
    const megas = MEGA_EVOLUTIONS[typeof id === 'number' ? id : parseInt(id)];
    if (megas) {
      const p = getPokemon(id);
      if (p) megas.forEach(m => opts.push({ id, mega: m, label: `${p.name} → ${m}` }));
    }
  }
  return opts;
}

// ── Sprite component ───────────────────────────────────────────────────────
function spriteTile(p, size, selected, megaSpriteId) {
  const c1 = typeColor(p.types[0]);
  const c2 = p.types[1] ? typeColor(p.types[1]) : c1;
  const numId = typeof p.id === 'number' ? p.id : parseInt(p.id) || 0;
  const initials = p.name.replace(/-/g,' ').split(' ').map(w => w[0] || '').join('').toUpperCase().slice(0,2) || '?';
  const borderRadius = Math.round(size * 0.14);
  const shadow = selected ? `0 0 12px ${c1}99` : '0 1px 5px rgba(0,0,0,0.4)';
  const border = selected ? '1.5px solid rgba(255,255,255,0.55)' : '1.5px solid rgba(255,255,255,0.08)';
  const uid = `sprite-${p.id}-${size}`;

  return `
    <div class="poke-sprite-wrap" style="width:${size}px;height:${size}px;border-radius:${borderRadius}px;
      background:radial-gradient(circle at 35% 32%,${c1}ee,${c2}88);
      box-shadow:${shadow};border:${border};">
      <div class="fallback">
        <span class="fb-num" style="font-size:${Math.round(size*0.13)}px">#${String(numId).padStart(3,'0')}</span>
        <span class="fb-init" style="font-size:${Math.round(size*0.28)}px">${initials}</span>
      </div>
      <img src="${S.shinies.has(p.id) ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${p.spriteId}.png` : megaSpriteId ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${megaSpriteId}.png` : spriteUrl(p)}" alt="${p.name}" data-pokemon-id="${p.id}" data-base-sprite="${p.spriteId}" data-mega-sprite="${megaSpriteId||''}"
        width="${Math.round(size*0.85)}" height="${Math.round(size*0.85)}"
        style="filter:${selected?'brightness(1.1) drop-shadow(0 0 4px rgba(255,255,255,0.3))':'brightness(0.95)'}"
        onerror="this.style.display='none'">
    </div>`;
}

// ── Card component ─────────────────────────────────────────────────────────
function pokeCard(p, selected, small, rank, isTeam, megaSpriteId, showShiny) {
  const c1 = typeColor(p.types[0]);
  const c2 = p.types[1] ? typeColor(p.types[1]) : null;
  const size = small ? 56 : 84;
  const bg = selected
    ? `linear-gradient(135deg,${c1}33,${c2 ? c2+'22' : c1+'11'})`
    : 'rgba(255,255,255,0.03)';
  const borderCol = selected ? c1 : 'rgba(255,255,255,0.06)';
  const shadow = selected ? `0 0 18px ${c1}55,0 2px 8px rgba(0,0,0,0.4)` : '0 1px 4px rgba(0,0,0,0.3)';

  return `
    <div class="poke-card${selected?' selected':''}"
      style="border-color:${borderCol};background:${bg};box-shadow:${shadow};"
      data-id="${p.id}" role="button" aria-pressed="${selected}">
      ${rank != null ? `<div class="rank-badge">${rank}</div>` : ''}
      ${isTeam ? `<div class="team-badge">⚔️</div>` : ''}
      ${spriteTile(p, size, selected, megaSpriteId)}
      <div class="poke-card__name" style="color:${selected?'#fff':'#ccc'}">${p.name.replace(/-/g,' ')}</div>
      <div class="poke-card__types">
        <span class="type-dot" style="background:${c1}"></span>
        ${c2 ? `<span class="type-dot" style="background:${c2}"></span>` : ''}
      </div>
      ${selected ? '<div class="check-mark">✓</div>' : ''}
      ${showShiny ? `<button class="shiny-btn${S.shinies.has(p.id)?' active':''}" data-shiny-id="${p.id}" title="Toggle shiny">✨</button>` : ''}
    </div>`;
}


function makeHeader(cfg, selectedCount, totalCount, doneLabel, backPhase) {
  const dis = selectedCount === 0;
  const btnStyle = `background:${dis?'#333':cfg.color};color:${dis?'#666':'#1a1a2e'};box-shadow:${dis?'none':'0 4px 20px '+cfg.color+'66'}`;
  return `
    <div class="phase-header">
      <div class="phase-header__left">
        ${backPhase ? `<button class="btn btn-ghost btn-small back-btn" id="back-btn" data-phase="${backPhase}">← Back</button>` : ''}
        <div>
          <div class="round-label" style="color:${cfg.color}">${cfg.emoji} Round ${cfg.n}</div>
          <div class="round-title">${cfg.title}</div>
        </div>
      </div>
      <div class="phase-header__right">
        <div class="phase-header__count">
          <div class="count-num" style="color:${cfg.color}">${selectedCount}</div>
          <div class="count-of">/ ${totalCount}</div>
        </div>
        <button class="btn" id="done-btn" style="${btnStyle}" ${dis?'disabled':''}>
          ${doneLabel}
        </button>
      </div>
    </div>`;
}

const BACK_PHASE = { round1:'home', round2:'round1', round3:'round2', round4:'round3', results:'round4' };

function goBack() {
  S.search = '';
  S.phase = BACK_PHASE[S.phase] || 'home';
  render();
}

function searchBar() {
  return `<input class="search-bar" id="search-input" type="text" placeholder="🔍 Search Pokémon..." value="${escHtml(S.search)}">`;
}

function filterBar() {
  const activeCount = S.filterTypes.size + S.filterGens.size;
  const genChips = GEN_RANGES.map((_, i) => {
    const g = i + 1;
    return `<button class="fchip${S.filterGens.has(g) ? ' active' : ''}" data-fgen="${g}">Gen ${g}</button>`;
  }).join('');
  const typeChips = Object.entries(TYPE_COLORS).map(([t, c]) => {
    return `<button class="fchip type-fchip${S.filterTypes.has(t) ? ' active' : ''}" data-ftype="${t}" style="--tc:${c}">${t}</button>`;
  }).join('');
  return `
    <div class="filter-bar" id="filter-bar">
      <button class="filter-toggle" id="filter-toggle">
        ▼ Filters${activeCount ? ` <span class="filter-count">${activeCount}</span>` : ''}
      </button>
      <div class="filter-content" id="filter-content">
        <div class="filter-row">
          <span class="filter-label">Gen</span>
          <div class="filter-chips">${genChips}</div>
        </div>
        <div class="filter-row">
          <span class="filter-label">Type</span>
          <div class="filter-chips">${typeChips}</div>
        </div>
        ${activeCount ? `<button class="btn btn-ghost btn-small" id="filter-clear">✕ Clear filters</button>` : ''}
      </div>
    </div>`;
}

function attachFilterListeners(refreshFn) {
  const bar = $('filter-bar');
  if (!bar) return;

  const toggle = $('filter-toggle');
  const content = $('filter-content');
  if (toggle) {
    toggle.onclick = () => {
      const open = content.classList.toggle('open');
      toggle.innerHTML = `${open ? '▲' : '▼'} Filters${(S.filterTypes.size + S.filterGens.size) ? ` <span class="filter-count">${S.filterTypes.size + S.filterGens.size}</span>` : ''}`;
    };
  }

  bar.addEventListener('click', e => {
    const chip = e.target.closest('[data-fgen],[data-ftype]');
    if (chip) {
      if (chip.dataset.fgen) {
        const g = parseInt(chip.dataset.fgen);
        S.filterGens.has(g) ? S.filterGens.delete(g) : S.filterGens.add(g);
        bar.querySelectorAll('[data-fgen]').forEach(el => el.classList.toggle('active', S.filterGens.has(parseInt(el.dataset.fgen))));
      } else {
        const t = chip.dataset.ftype;
        S.filterTypes.has(t) ? S.filterTypes.delete(t) : S.filterTypes.add(t);
        bar.querySelectorAll('[data-ftype]').forEach(el => el.classList.toggle('active', S.filterTypes.has(el.dataset.ftype)));
      }
      // Update toggle label count
      const count = S.filterTypes.size + S.filterGens.size;
      if (toggle) toggle.innerHTML = `${content.classList.contains('open') ? '▲' : '▼'} Filters${count ? ` <span class="filter-count">${count}</span>` : ''}`;
      // Show/hide clear button
      const content2 = $('filter-content');
      let clr = $('filter-clear');
      if (count && !clr) {
        clr = document.createElement('button');
        clr.className = 'btn btn-ghost btn-small';
        clr.id = 'filter-clear';
        clr.textContent = '✕ Clear filters';
        content2.appendChild(clr);
      } else if (!count && clr) {
        clr.remove();
      }
      refreshFn();
    } else if (e.target.id === 'filter-clear') {
      S.filterTypes.clear(); S.filterGens.clear();
      bar.querySelectorAll('.fchip').forEach(el => el.classList.remove('active'));
      e.target.remove();
      const count = 0;
      if (toggle) toggle.innerHTML = `${content.classList.contains('open') ? '▲' : '▼'} Filters`;
      refreshFn();
    }
  });
}

function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ── Render phases ──────────────────────────────────────────────────────────
function renderHome() {
  const err = S.importError ? `<div class="import-error">${escHtml(S.importError)}</div>` : '';
  const saved = hasSavedProgress();
  const continuePhase = S.phase === 'home' ? 'round1' : S.phase;
  const phaseLabel = { round1:'Round 1', round2:'Round 2', round3:'Round 3', round4:'Round 4', results:'Results' };
  app().innerHTML = `
    <div class="home animate-in">
      <div>
        <div class="home__title">Pokémon<br>Picker</div>
        <p class="home__sub">Four rounds of choices to find your perfect team and favorites.</p>
      </div>
      ${saved ? `
        <div class="home-actions">
          <button class="btn btn-primary" id="continue-btn" style="font-size:18px;padding:14px 36px;">
            ▶ Continue (${phaseLabel[continuePhase]})
          </button>
          <button class="btn btn-danger" id="reset-btn" style="padding:14px 28px;">🔄 Reset</button>
        </div>
        <button class="btn btn-ghost btn-small" id="start-fresh-btn" style="margin-top:4px;align-self:center">🚀 Start fresh instead</button>
      ` : `
        <button class="btn btn-primary" id="start-btn" style="font-size:18px;padding:14px 36px;">🚀 Start</button>
      `}
      <div class="home__import">
        <p style="font-size:13px;color:#aaa;margin-bottom:8px;">Have previous results? Paste them below to jump straight to the results page.</p>
        <textarea id="import-textarea" placeholder="Paste exported results here…">${escHtml(S.importText)}</textarea>
        ${err}
        <div class="import-actions">
          <button class="btn btn-primary btn-small" id="import-btn">Load →</button>
        </div>
      </div>
    </div>`;

  if (saved) {
    $('continue-btn').onclick = () => { S.phase = continuePhase; render(); };
    $('reset-btn').onclick = resetAll;
    $('start-fresh-btn').onclick = resetAll;
  } else {
    $('start-btn').onclick = () => { S.phase = 'round1'; S.search = ''; render(); };
  }

  const ta = $('import-textarea');
  ta.oninput = e => { S.importText = e.target.value; S.importError = null; };
  $('import-btn').onclick = () => importResults();
}

function renderGrid(pool, selected, toggleFn) {
  const cards = filtered(pool).map(p => pokeCard(p, selected.has(p.id))).join('');
  return `<div class="poke-grid" id="poke-grid">${cards || '<p style="color:#888;text-align:center;padding:40px 0">No Pokémon match your search.</p>'}</div>`;
}

function attachGridListeners(pool, selected, toggleFn, afterToggle) {
  const grid = $('poke-grid');
  if (!grid) return;
  grid.addEventListener('click', e => {
    const card = e.target.closest('.poke-card');
    if (!card) return;
    const rawId = card.dataset.id;
    const id = isNaN(rawId) ? rawId : parseInt(rawId);
    toggleFn(id);
    afterToggle(id, card, selected.has(id));
  });
}

// Optimistic toggle — update single card without full re-render
function patchCard(card, p, selected) {
  const c1 = typeColor(p.types[0]);
  const c2 = p.types[1] ? typeColor(p.types[1]) : null;
  const bg = selected
    ? `linear-gradient(135deg,${c1}33,${c2 ? c2+'22' : c1+'11'})`
    : 'rgba(255,255,255,0.03)';
  card.style.borderColor = selected ? c1 : 'rgba(255,255,255,0.06)';
  card.style.background = bg;
  card.style.boxShadow = selected ? `0 0 18px ${c1}55,0 2px 8px rgba(0,0,0,0.4)` : '0 1px 4px rgba(0,0,0,0.3)';
  card.classList.toggle('selected', selected);
  card.setAttribute('aria-pressed', String(selected));
  const nameEl = card.querySelector('.poke-card__name');
  if (nameEl) nameEl.style.color = selected ? '#fff' : '#ccc';
  let check = card.querySelector('.check-mark');
  if (selected && !check) {
    check = document.createElement('div');
    check.className = 'check-mark';
    check.textContent = '✓';
    card.appendChild(check);
  } else if (!selected && check) {
    check.remove();
  }
  // Update sprite border/glow
  const wrap = card.querySelector('.poke-sprite-wrap');
  if (wrap) {
    wrap.style.boxShadow = selected ? `0 0 12px ${c1}99` : '0 1px 5px rgba(0,0,0,0.4)';
    wrap.style.border = selected ? '1.5px solid rgba(255,255,255,0.55)' : '1.5px solid rgba(255,255,255,0.08)';
  }
}

function updateCounter(cfg, count, total) {
  const el = document.querySelector('.count-num');
  if (el) el.textContent = count;
  const btn = $('done-btn');
  if (btn) {
    const dis = count === 0;
    btn.disabled = dis;
    btn.style.background = dis ? '#333' : cfg.color;
    btn.style.color = dis ? '#666' : '#1a1a2e';
    btn.style.boxShadow = dis ? 'none' : `0 4px 20px ${cfg.color}66`;
  }
}

function renderRound(roundNum) {
  const cfg = ROUND_CFG[roundNum - 1];
  const pool = poolFor(roundNum);
  const selected = roundNum === 1 ? S.round1 : roundNum === 2 ? S.round2 : S.round3;
  const doneLabels = ['Done ❤️ →', 'Done ⚡ →', 'Done ⭐ →'];

  const backPhase = roundNum === 1 ? 'home' : `round${roundNum - 1}`;
  const selectAllBar = roundNum > 1 ? `
    <div class="select-all-bar">
      <button class="btn btn-ghost btn-small" id="select-all-btn">Select All</button>
      <button class="btn btn-ghost btn-small" id="deselect-all-btn">Deselect All</button>
    </div>` : '';
  app().innerHTML =
    makeHeader(cfg, selected.size, pool.length, doneLabels[roundNum-1], backPhase) +
    `<p class="round-desc">${cfg.desc}</p>` +
    searchBar() +
    filterBar() +
    selectAllBar +
    renderGrid(pool, selected);

  function refreshGrid() {
    $('poke-grid').innerHTML = filtered(pool).map(p => pokeCard(p, selected.has(p.id))).join('') ||
      '<p style="color:#888;text-align:center;padding:40px 0">No Pokémon match your search.</p>';
    updateCounter(cfg, selected.size, pool.length);
  }

  if ($('select-all-btn')) {
    $('select-all-btn').onclick = () => { pool.forEach(p => selected.add(p.id)); refreshGrid(); saveState(); };
    $('deselect-all-btn').onclick = () => { pool.forEach(p => selected.delete(p.id)); refreshGrid(); saveState(); };
  }

  attachFilterListeners(() => { refreshGrid(); saveState(); });

  // Search
  $('search-input').oninput = e => { S.search = e.target.value; refreshGrid(); saveState(); };
  if (window.innerWidth >= 900) $('search-input').focus();

  function toggle(id) {
    if (selected.has(id)) selected.delete(id); else selected.add(id);
  }
  function afterToggle(id, card, nowSelected) {
    const p = getPokemon(id);
    if (p) patchCard(card, p, selected.has(id));
    updateCounter(cfg, selected.size, pool.length);
    saveState();
  }

  attachGridListeners(pool, selected, toggle, afterToggle);

  if ($('back-btn')) $('back-btn').onclick = goBack;

  $('done-btn').onclick = () => {
    S.search = '';
    S.filterTypes = new Set();
    S.filterGens  = new Set();
    if (roundNum === 1) {
      // Drop round2+ picks no longer in round1
      S.round2 = new Set([...S.round2].filter(id => S.round1.has(id)));
      S.round3 = new Set([...S.round3].filter(id => S.round2.has(id)));
      S.phase = 'round2';
    } else if (roundNum === 2) {
      // Drop round3+ picks no longer in round2
      S.round3 = new Set([...S.round3].filter(id => S.round2.has(id)));
      S.phase = 'round3';
    } else {
      // Preserve existing rank order; add new round3 picks at the end
      const kept = S.ranked.filter(id => S.round3.has(id));
      const added = Array.from(S.round3).filter(id => !S.ranked.includes(id));
      S.ranked = [...kept, ...added];
      S.team = new Set([...S.team].filter(id => S.round3.has(id)));
      if (S.mega && !S.round3.has(S.mega.id)) S.mega = null;
      S.phase = 'round4';
    }
    render();
  };
}

// ── Round 4 ────────────────────────────────────────────────────────────────
function renderRound4() {
  saveState();
  const cfg = ROUND_CFG[3];
  const megaOpts = teamMegaOptions();
  const hasMegas = megaOpts.length > 0;

  const megaSelectVal = S.mega ? `${S.mega.id}||${S.mega.mega}` : '';

  const teamPreview = S.team.size > 0 ? `
    <div class="team-preview">
      <div class="team-preview__title">⚔️ My Team (${S.team.size}/6) <span class="team-hint">tap to remove</span></div>
      <div class="team-preview__cards" id="team-preview-cards">
        ${Array.from(S.team).map(id => {
          const p = getPokemon(id);
          const megaId = S.mega && S.mega.id === id ? MEGA_SPRITE_IDS[S.mega.mega] : null;
          return p ? `<div class="team-card-wrap" data-team-id="${id}">${pokeCard(p, true, true, null, false, megaId)}</div>` : '';
        }).join('')}
      </div>
      ${hasMegas ? `
        <div class="mega-select-wrap">
          <label>⚡ Choose one Mega Evolution for your team:</label>
          <select id="mega-select">
            <option value="">No Mega</option>
            ${megaOpts.map(o => `<option value="${o.id}||${escHtml(o.mega)}" ${megaSelectVal===`${o.id}||${o.mega}`?'selected':''}>${escHtml(o.label)}</option>`).join('')}
          </select>
        </div>` : ''}
    </div>` : '';

  const rankRows = S.ranked.map((id, idx) => {
    const p = getPokemon(id);
    if (!p) return '';
    const inTeam = S.team.has(id);
    const c1 = typeColor(p.types[0]);
    return `
      <div class="rank-row${inTeam?' in-team':''}" data-id="${id}">
        <div class="rank-num">#${idx+1}</div>
        <div class="rank-arrows">
          <button class="move-up" data-id="${id}" ${idx===0?'disabled':''}>▲</button>
          <button class="move-dn" data-id="${id}" ${idx===S.ranked.length-1?'disabled':''}>▼</button>
        </div>
        ${spriteTile(p, 44, inTeam)}
        <div class="rank-info">
          <div class="rank-name">${p.name.replace(/-/g,' ')}</div>
          <div class="rank-type" style="color:${c1}">${p.types.join(' / ')}</div>
        </div>
        <button class="team-btn${inTeam?' in-team':''}" data-id="${id}">
          ${inTeam ? '⚔️' : '+ Team'}
        </button>
      </div>`;
  }).join('');

  const headerRight = `
    <div class="phase-header__right">
      <div class="phase-header__count">
        <div class="count-num" style="color:#00CEC9">${S.team.size}/6</div>
        <div class="count-of">team</div>
      </div>
      <button class="btn btn-teal" id="done-btn">Results 🏆</button>
    </div>`;

  app().innerHTML = `
    <div class="phase-header">
      <div class="phase-header__left">
        <button class="btn btn-ghost btn-small back-btn" id="back-btn">← Back</button>
        <div>
          <div class="round-label" style="color:${cfg.color}">${cfg.emoji} Round 4 — Final</div>
          <div class="round-title">${cfg.title}</div>
        </div>
      </div>
      ${headerRight}
    </div>
    ${teamPreview}
    <p class="hint">Tap ▲▼ to reorder &nbsp;|&nbsp; Tap "+ Team" to add (max 6)</p>
    <div class="rank-list">${rankRows}</div>`;

  $('back-btn').onclick = goBack;
  $('done-btn').onclick = () => { S.phase = 'results'; render(); };

  const teamCards = $('team-preview-cards');
  if (teamCards) {
    teamCards.addEventListener('click', e => {
      const wrap = e.target.closest('[data-team-id]');
      if (!wrap) return;
      const id = parseId(wrap.dataset.teamId);
      S.team.delete(id);
      if (S.mega && S.mega.id === id) S.mega = null;
      renderRound4();
    });
  }

  if ($('mega-select')) {
    $('mega-select').onchange = e => {
      if (!e.target.value) { S.mega = null; return; }
      const [rawId, mega] = e.target.value.split('||');
      const id = isNaN(rawId) ? rawId : parseInt(rawId);
      S.mega = { id, mega };
    };
  }

  // Move buttons — animate swap then re-render
  let _swapping = false;
  function animatedSwap(idA, idB) {
    if (_swapping) return;
    const rowA = document.querySelector(`.rank-row[data-id="${idA}"]`);
    const rowB = document.querySelector(`.rank-row[data-id="${idB}"]`);
    if (!rowA || !rowB) return;
    _swapping = true;
    const aGoesDown = S.ranked.indexOf(idA) < S.ranked.indexOf(idB);
    const dy = Math.abs(rowB.offsetTop - rowA.offsetTop);
    rowA.style.transform = `translateY(${aGoesDown ? dy : -dy}px)`;
    rowB.style.transform = `translateY(${aGoesDown ? -dy : dy}px)`;
    const onEnd = e => {
      if (e.propertyName !== 'transform') return;
      rowA.removeEventListener('transitionend', onEnd);
      const i = S.ranked.indexOf(idA), j = S.ranked.indexOf(idB);
      [S.ranked[i], S.ranked[j]] = [S.ranked[j], S.ranked[i]];
      _swapping = false;
      renderRound4();
    };
    rowA.addEventListener('transitionend', onEnd);
  }

  document.querySelectorAll('.move-up').forEach(btn => {
    btn.onclick = () => {
      const id = parseId(btn.dataset.id);
      const i = S.ranked.indexOf(id);
      if (i > 0) animatedSwap(id, S.ranked[i - 1]);
    };
  });
  document.querySelectorAll('.move-dn').forEach(btn => {
    btn.onclick = () => {
      const id = parseId(btn.dataset.id);
      const i = S.ranked.indexOf(id);
      if (i < S.ranked.length - 1) animatedSwap(id, S.ranked[i + 1]);
    };
  });

  // Team buttons
  document.querySelectorAll('.team-btn').forEach(btn => {
    btn.onclick = () => {
      const id = parseId(btn.dataset.id);
      if (S.team.has(id)) {
        S.team.delete(id);
        if (S.mega && S.mega.id === id) S.mega = null;
      } else {
        if (S.team.size >= 6) return;
        S.team.add(id);
      }
      renderRound4();
    };
  });
}

function parseId(raw) {
  return isNaN(raw) ? raw : parseInt(raw);
}

// ── Results ────────────────────────────────────────────────────────────────
function renderResults() {
  const teamPokemon   = S.ranked.filter(id => S.team.has(id)).map(id => getPokemon(id)).filter(Boolean);
  const favPokemon    = S.ranked.map(id => getPokemon(id)).filter(Boolean);
  const thrilledPoke  = Array.from(S.round2).filter(id => !S.round3.has(id)).map(id => getPokemon(id)).filter(Boolean);
  const likedPoke     = Array.from(S.round1).filter(id => !S.round2.has(id)).map(id => getPokemon(id)).filter(Boolean);

  function section(title, emoji, color, pokemon) {
    if (!pokemon.length) return '';
    return `
      <div class="results-section">
        <div class="results-section__header" style="color:${color};border-color:${color}44">
          <span>${emoji}</span> ${title}
          <span class="section-count">(${pokemon.length})</span>
        </div>
        <div class="results-grid">
          ${pokemon.map(p => {
            const megaId = S.mega && S.mega.id === p.id ? MEGA_SPRITE_IDS[S.mega.mega] : null;
            return pokeCard(p, true, false, null, S.team.has(p.id), megaId, true);
          }).join('')}
        </div>
      </div>`;
  }

  const favList = favPokemon.map((p, i) => {
    const inTeam = S.team.has(p.id);
    const c1 = typeColor(p.types[0]);
    const hasMega = S.mega && S.mega.id === p.id;
    const megaNote = hasMega ? `<div class="mega-note">⚡ ${escHtml(S.mega.mega)}</div>` : '';
    return `
      <div class="fav-row${inTeam?' in-team':''}">
        <div class="fav-rank">#${i+1}</div>
        ${spriteTile(p, 44, inTeam)}
        <div class="fav-info">
          <div class="fav-name" style="color:${inTeam?'#00CEC9':'#fff'}">${p.name.replace(/-/g,' ')}</div>
          <div class="fav-type" style="color:${c1}">${p.types.join(' / ')}</div>
          ${megaNote}
        </div>
        <button class="shiny-btn${S.shinies.has(p.id)?' active':''}" data-shiny-id="${p.id}" title="Toggle shiny">✨</button>
        ${inTeam ? '<div class="fav-team-badge">⚔️ Team</div>' : ''}
      </div>`;
  }).join('');

  app().innerHTML = `
    <div class="phase-header">
      <div class="phase-header__left">
        <button class="btn btn-ghost btn-small back-btn" id="back-btn-top">← Back</button>
      </div>
      <div class="phase-header__right">
        <div class="round-label" style="color:#00CEC9">🏆 Results</div>
      </div>
    </div>
    <div class="results-hero animate-in">
      <div class="trophy">🏆</div>
      <div class="results-title">Your Pokémon Results</div>
      <div class="results-sub">
        ${S.round1.size} liked → ${S.round2.size} thrilled → ${S.round3.size} favorites
      </div>
    </div>

    ${section('My Team', '⚔️', '#00CEC9', teamPokemon)}

    <div class="results-section">
      <div class="results-section__header" style="color:#A29BFE;border-color:#A29BFE44">
        <span>⭐</span> My Favorites (ranked)
        <span class="section-count">(${favPokemon.length})</span>
      </div>
      <div class="favorites-list">${favList}</div>
    </div>

    ${section('Thrilled to Have', '⚡', '#FF9F43', thrilledPoke)}
    ${section('Also Like', '❤️', '#FF6B6B', likedPoke)}

    <div class="results-actions">
      <button class="btn btn-ghost" id="back-btn" style="padding:14px 28px;font-size:15px">
        ← Edit
      </button>
      <button class="btn btn-ghost" id="copy-btn" style="padding:14px 28px;font-size:15px">
        📋 Copy Results
      </button>
      <button class="btn btn-danger" id="reset-btn" style="padding:14px 28px;font-size:15px">
        🔄 Start Over
      </button>
    </div>`;

  $('back-btn-top').onclick = goBack;
  $('back-btn').onclick = goBack;
  $('copy-btn').onclick = () => {
    const txt = exportResults();
    navigator.clipboard.writeText(txt).then(() => {
      const btn = $('copy-btn');
      btn.textContent = '✅ Copied!';
      btn.style.color = '#00CEC9';
      btn.style.borderColor = '#00CEC9';
      setTimeout(() => {
        btn.textContent = '📋 Copy Results';
        btn.style.color = '';
        btn.style.borderColor = '';
      }, 2000);
    });
  };

  $('reset-btn').onclick = resetAll;
}

// ── Export / Import ────────────────────────────────────────────────────────
function exportResults() {
  const data = {
    v: 1,
    r1: Array.from(S.round1),
    r2: Array.from(S.round2),
    r3: Array.from(S.round3),
    ranked: S.ranked,
    team: Array.from(S.team),
    mega: S.mega,
    shinies: Array.from(S.shinies),
  };
  const json = JSON.stringify(data);
  return btoa(String.fromCharCode(...new TextEncoder().encode(json)));
}

function importResults() {
  const txt = S.importText.trim();
  if (!txt) return;
  try {
    const bytes = Uint8Array.from(atob(txt), c => c.charCodeAt(0));
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (!data.v || !data.ranked) throw new Error('Invalid data');
    S.round1 = new Set(data.r1 || []);
    S.round2 = new Set(data.r2 || []);
    S.round3 = new Set(data.r3 || []);
    S.ranked  = data.ranked || [];
    S.team    = new Set(data.team || []);
    S.mega    = data.mega || null;
    S.shinies = new Set(data.shinies || []);
    S.importText = '';
    S.importError = null;
    S.phase = 'results';
    render();
  } catch(e) {
    S.importError = 'Could not load results — the pasted data looks invalid.';
    renderHome();
  }
}

function resetAll() {
  try { localStorage.removeItem(SAVE_KEY); } catch(e) {}
  Object.assign(S, {
    phase:'home', search:'', filterTypes: new Set(), filterGens: new Set(), shinies: new Set(),
    round1: new Set(), round2: new Set(), round3: new Set(),
    ranked:[], team: new Set(), mega:null,
    importText:'', importError:null, copied:false,
  });
  render();
}

// ── Persistence ────────────────────────────────────────────────────────────
const SAVE_KEY = 'pokemon-picker-save';

function saveState() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      phase: S.phase, search: S.search,
      r1: Array.from(S.round1), r2: Array.from(S.round2), r3: Array.from(S.round3),
      ranked: S.ranked, team: Array.from(S.team), mega: S.mega,
      shinies: Array.from(S.shinies),
    }));
  } catch(e) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const d = JSON.parse(raw);
    S.phase       = d.phase || 'home';
    S.search      = d.search || '';
    S.round1      = new Set(d.r1 || []);
    S.round2      = new Set(d.r2 || []);
    S.round3      = new Set(d.r3 || []);
    S.ranked      = d.ranked || [];
    S.team        = new Set(d.team || []);
    S.mega        = d.mega || null;
    S.shinies     = new Set(d.shinies || []);
    return true;
  } catch(e) { return false; }
}

function hasSavedProgress() {
  return S.phase !== 'home' || S.round1.size > 0;
}

// ── Main render ────────────────────────────────────────────────────────────
function render() {
  window.scrollTo(0,0);
  saveState();
  switch(S.phase) {
    case 'home':   return renderHome();
    case 'round1': return renderRound(1);
    case 'round2': return renderRound(2);
    case 'round3': return renderRound(3);
    case 'round4': return renderRound4();
    case 'results':return renderResults();
  }
}

// ── Shiny handler (attached once; DOM-patched, never re-added) ─────────────
app().addEventListener('click', e => {
  const btn = e.target.closest('[data-shiny-id]');
  if (!btn) return;
  e.stopPropagation();
  const id = parseId(btn.dataset.shinyId);
  S.shinies.has(id) ? S.shinies.delete(id) : S.shinies.add(id);
  saveState();
  const isShiny = S.shinies.has(id);
  document.querySelectorAll(`[data-shiny-id="${id}"]`).forEach(b => b.classList.toggle('active', isShiny));
  document.querySelectorAll(`img[data-pokemon-id="${id}"]`).forEach(img => {
    const base  = img.dataset.baseSprite;
    const mega  = img.dataset.megaSprite;
    const sprId = (!isShiny && mega) ? mega : base;
    img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon${isShiny ? '/shiny' : ''}/${sprId}.png`;
  });
});

loadState();
render();
