// ===== タイプ相性計算 =====

/**
 * 防御側のタイプ配列に対する攻撃タイプの倍率を計算
 * @param {string} attackType - 攻撃タイプ
 * @param {string[]} defenseTypes - 防御側のタイプ配列
 * @returns {number} - 倍率
 */
function getEffectiveness(attackType, defenseTypes) {
  const chart = TYPE_CHART[attackType] || {};
  return defenseTypes.reduce((mult, defType) => {
    const modifier = chart[defType];
    return modifier !== undefined ? mult * modifier : mult;
  }, 1.0);
}

/**
 * 防御タイプに対する弱点・耐性を求める
 * @param {string[]} defenseTypes
 * @returns {{ weaknesses: {type:string, mult:number}[], resistances: {type:string, mult:number}[] }}
 */
function analyzeDefense(defenseTypes) {
  const weaknesses = [];
  const resistances = [];

  for (const attackType of Object.keys(TYPE_CHART)) {
    const mult = getEffectiveness(attackType, defenseTypes);
    if (mult > 1.0) {
      weaknesses.push({ type: attackType, mult });
    } else if (mult < 1.0) {
      resistances.push({ type: attackType, mult });
    }
  }

  weaknesses.sort((a, b) => b.mult - a.mult);
  resistances.sort((a, b) => a.mult - b.mult);

  return { weaknesses, resistances };
}

/**
 * 対策ポケモンをスコアリングして上位を返す
 * @param {string[]} bossTypes - ボスのタイプ
 * @returns {object[]} - スコア順ポケモン配列
 */
function getCounters(bossTypes) {
  const scored = COUNTER_POKEMON.map(pokemon => {
    // 最も有効な攻撃タイプの倍率 × DPS でスコア計算
    const bestMult = Math.max(
      ...pokemon.attackTypes.map(t => getEffectiveness(t, bossTypes))
    );
    const score = bestMult * pokemon.dps;
    return { ...pokemon, score, effectiveness: bestMult };
  });

  // スコア降順、同スコアはDPS降順
  scored.sort((a, b) => b.score - a.score || b.dps - a.dps);

  // 上位10件（重複名を除く）
  const seen = new Set();
  const result = [];
  for (const p of scored) {
    const key = p.name;
    if (!seen.has(key) && p.effectiveness > 1.0) {
      seen.add(key);
      result.push(p);
    }
    if (result.length >= 10) break;
  }

  return result;
}

// ===== UI 制御 =====

let currentBosses = [...RAID_BOSSES];
let selectedTier = 'all';
let searchQuery = '';

function tierLabel(tier) {
  switch (tier) {
    case 1: return 'T1';
    case 3: return 'T3';
    case 5: return 'T5';
    case 6: return 'メガ';
    default: return `T${tier}`;
  }
}

function tierColor(tier) {
  switch (tier) {
    case 1: return '#78c850';
    case 3: return '#f08030';
    case 5: return '#e53935';
    case 6: return '#7038f8';
    default: return '#a8a878';
  }
}

function multLabel(mult) {
  if (mult >= 2.56) return '×2.56';
  if (mult >= 1.6)  return '×1.6';
  return `×${mult.toFixed(2)}`;
}

function renderBossList() {
  const container = document.getElementById('boss-list');
  const filtered = RAID_BOSSES.filter(boss => {
    const tierOk = selectedTier === 'all' || boss.tier === Number(selectedTier);
    const nameOk = boss.name.includes(searchQuery);
    return tierOk && nameOk;
  });

  if (filtered.length === 0) {
    container.innerHTML = '<div class="no-results">該当するボスが見つかりません</div>';
    return;
  }

  container.innerHTML = filtered.map(boss => `
    <div class="boss-card" data-id="${boss.id}" onclick="showCounters('${boss.id}')">
      <span class="tier-badge" style="background:${tierColor(boss.tier)}">${tierLabel(boss.tier)}</span>
      <div class="boss-sprite-placeholder">${boss.emoji}</div>
      <div class="boss-name">${boss.name}</div>
      <div class="boss-types">
        ${boss.types.map(t => `<span class="type-chip type-${t}">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function showCounters(bossId) {
  const boss = RAID_BOSSES.find(b => b.id === bossId);
  if (!boss) return;

  // アニメーションのため先に非表示
  document.getElementById('boss-list-section') && null;
  document.querySelector('.boss-list-section').classList.add('hidden');
  document.querySelector('.search-section').classList.add('hidden');

  const counterSection = document.getElementById('counter-section');
  counterSection.classList.remove('hidden');

  // タイトル
  document.getElementById('counter-title').textContent =
    `${boss.emoji} ${boss.name} 対策ポケモン`;

  // ボス情報
  const { weaknesses, resistances } = analyzeDefense(boss.types);
  document.getElementById('boss-info').innerHTML = `
    <div class="boss-big-sprite">${boss.emoji}</div>
    <div class="boss-details">
      <h3>${boss.name}</h3>
      <p>タイプ: ${boss.types.join(' / ')}</p>
      <p>レイドCP: ${boss.cp.toLocaleString()}</p>
      <p>ティア: ${tierLabel(boss.tier)}</p>
      <p style="margin-top:4px;font-size:0.8rem">${boss.description}</p>
    </div>
  `;

  // 弱点
  document.getElementById('weakness-list').innerHTML =
    weaknesses.length
      ? weaknesses.map(w => `
          <span class="type-chip weakness-chip type-${w.type}">
            ${w.type}<span class="multiplier">${multLabel(w.mult)}</span>
          </span>
        `).join('')
      : '<span style="color:#aaa">なし</span>';

  // 耐性
  document.getElementById('resistance-list').innerHTML =
    resistances.length
      ? resistances.map(r => `
          <span class="type-chip type-${r.type}" style="opacity:0.7">
            ${r.type}
          </span>
        `).join('')
      : '<span style="color:#aaa">なし</span>';

  // 対策ポケモン
  const counters = getCounters(boss.types);
  const counterList = document.getElementById('counter-list');

  if (counters.length === 0) {
    counterList.innerHTML = '<div class="no-results">対策ポケモンのデータがありません</div>';
  } else {
    counterList.innerHTML = counters.map((p, i) => `
      <div class="counter-card">
        <div class="rank">${i + 1}</div>
        <div class="counter-sprite">${p.emoji}</div>
        <div class="counter-info">
          <div class="counter-name">${p.name}</div>
          <div class="counter-moves">
            ⚡ ${p.fastMove} &nbsp;/&nbsp; 💥 ${p.chargedMove}
          </div>
          <div class="counter-types">
            ${p.types.map(t => `<span class="type-chip type-${t}">${t}</span>`).join('')}
          </div>
        </div>
        <div style="font-size:0.75rem;color:#999;text-align:right;flex-shrink:0">
          効果<br><strong style="font-size:1rem;color:#e53935">${multLabel(p.effectiveness)}</strong>
        </div>
      </div>
    `).join('');
  }

  // スクロールを上へ
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showBossList() {
  document.getElementById('counter-section').classList.add('hidden');
  document.querySelector('.boss-list-section').classList.remove('hidden');
  document.querySelector('.search-section').classList.remove('hidden');
}

// ===== イベントリスナー =====

document.getElementById('back-btn').addEventListener('click', showBossList);

document.getElementById('tier-filter').addEventListener('change', e => {
  selectedTier = e.target.value;
  renderBossList();
});

document.getElementById('boss-search').addEventListener('input', e => {
  searchQuery = e.target.value.trim();
  renderBossList();
});

// ===== 初期描画 =====
renderBossList();
