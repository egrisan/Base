// ===== タイプ相性テーブル =====
// 攻撃側タイプ → 防御側タイプ の倍率
const TYPE_CHART = {
  ノーマル:  { いわ: 0.625, はがね: 0.625, ゴースト: 0.390625 },
  ほのお:    { ほのお: 0.625, みず: 0.625, いわ: 0.625, ドラゴン: 0.625, くさ: 1.6, こおり: 1.6, むし: 1.6, はがね: 1.6 },
  みず:      { みず: 0.625, くさ: 0.625, ドラゴン: 0.625, ほのお: 1.6, じめん: 1.6, いわ: 1.6 },
  でんき:    { でんき: 0.625, くさ: 0.625, ドラゴン: 0.625, じめん: 0.390625, みず: 1.6, ひこう: 1.6 },
  くさ:      { ほのお: 0.625, くさ: 0.625, どく: 0.625, ひこう: 0.625, むし: 0.625, ドラゴン: 0.625, はがね: 0.625, みず: 1.6, じめん: 1.6, いわ: 1.6 },
  こおり:    { みず: 0.625, こおり: 0.625, はがね: 0.625, ほのお: 0.625, くさ: 1.6, じめん: 1.6, ひこう: 1.6, ドラゴン: 1.6 },
  かくとう:  { どく: 0.625, ひこう: 0.625, エスパー: 0.625, むし: 0.625, ゴースト: 0.390625, フェアリー: 0.625, ノーマル: 1.6, こおり: 1.6, いわ: 1.6, あく: 1.6, はがね: 1.6 },
  どく:      { どく: 0.625, じめん: 0.625, いわ: 0.625, ゴースト: 0.625, はがね: 0.390625, くさ: 1.6, フェアリー: 1.6 },
  じめん:    { くさ: 0.625, むし: 0.625, ひこう: 0.390625, ほのお: 1.6, でんき: 1.6, どく: 1.6, いわ: 1.6, はがね: 1.6 },
  ひこう:    { でんき: 0.625, いわ: 0.625, はがね: 0.625, くさ: 1.6, かくとう: 1.6, むし: 1.6 },
  エスパー:  { エスパー: 0.625, はがね: 0.625, あく: 0.390625, かくとう: 1.6, どく: 1.6 },
  むし:      { ほのお: 0.625, かくとう: 0.625, ひこう: 0.625, ゴースト: 0.625, はがね: 0.625, フェアリー: 0.625, くさ: 1.6, エスパー: 1.6, あく: 1.6 },
  いわ:      { かくとう: 0.625, じめん: 0.625, はがね: 0.625, ほのお: 1.6, こおり: 1.6, ひこう: 1.6, むし: 1.6 },
  ゴースト:  { ノーマル: 0.390625, エスパー: 0.390625, あく: 0.625, ゴースト: 1.6 },
  ドラゴン:  { はがね: 0.625, フェアリー: 0.390625, ドラゴン: 1.6 },
  あく:      { かくとう: 0.625, あく: 0.625, フェアリー: 0.625, エスパー: 1.6, ゴースト: 1.6 },
  はがね:    { ほのお: 0.625, みず: 0.625, でんき: 0.625, はがね: 0.625, こおり: 1.6, いわ: 1.6, フェアリー: 1.6 },
  フェアリー:{ ほのお: 0.625, どく: 0.625, はがね: 0.625, かくとう: 1.6, ドラゴン: 1.6, あく: 1.6 },
};

// ===== レイドボスデータ =====
// tier: 1=T1, 3=T3, 5=T5(伝説), 6=メガ
const RAID_BOSSES = [
  // ===== ティア5 (伝説) =====
  {
    id: 'mewtwo', name: 'ミュウツー', types: ['エスパー'], tier: 5, emoji: '🔮',
    cp: 54148, description: '最強の伝説ポケモン。エスパータイプ。',
  },
  {
    id: 'lugia', name: 'ルギア', types: ['エスパー', 'ひこう'], tier: 5, emoji: '🕊️',
    cp: 45925, description: '海の守護神。エスパー・ひこうタイプ。',
  },
  {
    id: 'hooh', name: 'ホウオウ', types: ['ほのお', 'ひこう'], tier: 5, emoji: '🔥',
    cp: 46047, description: '虹の守護神。ほのお・ひこうタイプ。',
  },
  {
    id: 'kyogre', name: 'カイオーガ', types: ['みず'], tier: 5, emoji: '🌊',
    cp: 54411, description: '海の神。みずタイプ。',
  },
  {
    id: 'groudon', name: 'グラードン', types: ['じめん'], tier: 5, emoji: '🌋',
    cp: 54411, description: '大地の神。じめんタイプ。',
  },
  {
    id: 'rayquaza', name: 'レックウザ', types: ['ドラゴン', 'ひこう'], tier: 5, emoji: '🐉',
    cp: 49808, description: '天空の龍。ドラゴン・ひこうタイプ。',
  },
  {
    id: 'dialga', name: 'ディアルガ', types: ['はがね', 'ドラゴン'], tier: 5, emoji: '⚙️',
    cp: 49741, description: '時間の神。はがね・ドラゴンタイプ。',
  },
  {
    id: 'palkia', name: 'パルキア', types: ['みず', 'ドラゴン'], tier: 5, emoji: '💫',
    cp: 49808, description: '空間の神。みず・ドラゴンタイプ。',
  },
  {
    id: 'giratina-o', name: 'ギラティナ（オリジン）', types: ['ゴースト', 'ドラゴン'], tier: 5, emoji: '👻',
    cp: 44919, description: 'もう一つの世界の神。ゴースト・ドラゴンタイプ。',
  },
  {
    id: 'reshiram', name: 'レシラム', types: ['ドラゴン', 'ほのお'], tier: 5, emoji: '🐲',
    cp: 53992, description: '理想の龍。ドラゴン・ほのおタイプ。',
  },
  {
    id: 'zekrom', name: 'ゼクロム', types: ['ドラゴン', 'でんき'], tier: 5, emoji: '⚡',
    cp: 53992, description: '真実の龍。ドラゴン・でんきタイプ。',
  },
  {
    id: 'xerneas', name: 'ゼルネアス', types: ['フェアリー'], tier: 5, emoji: '🦌',
    cp: 46118, description: '生命の神。フェアリータイプ。',
  },
  {
    id: 'yveltal', name: 'イベルタル', types: ['あく', 'ひこう'], tier: 5, emoji: '🦅',
    cp: 52077, description: '破壊の神。あく・ひこうタイプ。',
  },
  {
    id: 'eternatus', name: 'ムゲンダイナ', types: ['どく', 'ドラゴン'], tier: 5, emoji: '☣️',
    cp: 55480, description: '無限のエネルギー。どく・ドラゴンタイプ。',
  },

  // ===== メガレイド =====
  {
    id: 'mega-charizard-x', name: 'メガリザードンX', types: ['ほのお', 'ドラゴン'], tier: 6, emoji: '🔥',
    cp: 62796, description: 'メガシンカした炎の龍。ほのお・ドラゴンタイプ。',
  },
  {
    id: 'mega-charizard-y', name: 'メガリザードンY', types: ['ほのお', 'ひこう'], tier: 6, emoji: '🦎',
    cp: 73557, description: 'メガシンカした炎の翼。ほのお・ひこうタイプ。',
  },
  {
    id: 'mega-blastoise', name: 'メガカメックス', types: ['みず'], tier: 6, emoji: '🐢',
    cp: 57594, description: 'メガシンカした水の砲台。みずタイプ。',
  },
  {
    id: 'mega-venusaur', name: 'メガフシギバナ', types: ['くさ', 'どく'], tier: 6, emoji: '🌿',
    cp: 54412, description: 'メガシンカした毒の花。くさ・どくタイプ。',
  },
  {
    id: 'mega-gengar', name: 'メガゲンガー', types: ['ゴースト', 'どく'], tier: 6, emoji: '👻',
    cp: 65218, description: 'メガシンカした呪いの幽霊。ゴースト・どくタイプ。',
  },
  {
    id: 'mega-rayquaza', name: 'メガレックウザ', types: ['ドラゴン', 'ひこう'], tier: 6, emoji: '✨',
    cp: 89009, description: 'メガシンカした究極の龍。ドラゴン・ひこうタイプ。',
  },

  // ===== ティア3 =====
  {
    id: 'machamp', name: 'カイリキー', types: ['かくとう'], tier: 3, emoji: '💪',
    cp: 22650, description: '4本腕の格闘王。かくとうタイプ。',
  },
  {
    id: 'arcanine', name: 'ウインディ', types: ['ほのお'], tier: 3, emoji: '🐕',
    cp: 21162, description: '伝説の炎犬。ほのおタイプ。',
  },
  {
    id: 'alakazam', name: 'フーディン', types: ['エスパー'], tier: 3, emoji: '🥄',
    cp: 22646, description: '超高知能の念力使い。エスパータイプ。',
  },
  {
    id: 'gengar', name: 'ゲンガー', types: ['ゴースト', 'どく'], tier: 3, emoji: '👻',
    cp: 19534, description: '呪いの幽霊。ゴースト・どくタイプ。',
  },
  {
    id: 'tyranitar', name: 'バンギラス', types: ['いわ', 'あく'], tier: 3, emoji: '🦖',
    cp: 34707, description: '破壊の鎧恐竜。いわ・あくタイプ。',
  },

  // ===== ティア1 =====
  {
    id: 'snorunt', name: 'ユキワラシ', types: ['こおり'], tier: 1, emoji: '❄️',
    cp: 4911, description: '氷のちびっ子。こおりタイプ。',
  },
  {
    id: 'shinx', name: 'コリンク', types: ['でんき'], tier: 1, emoji: '⚡',
    cp: 4845, description: '電気の仔猫。でんきタイプ。',
  },
  {
    id: 'timburr', name: 'ドッコラー', types: ['かくとう'], tier: 1, emoji: '🪵',
    cp: 6023, description: '丸太を持つ格闘家。かくとうタイプ。',
  },
];

// ===== 対策ポケモンデータ =====
// scores は各タイプに対するDPS評価値（ゲーム内の実際のDPSを参考にした相対値）
const COUNTER_POKEMON = [
  // かくとう
  {
    id: 'machamp', name: 'カイリキー', types: ['かくとう'], emoji: '💪',
    fastMove: 'カウンター', chargedMove: 'ダイナミックパンチ',
    attackTypes: ['かくとう'],
    dps: 14.7,
  },
  {
    id: 'lucario', name: 'ルカリオ', types: ['かくとう', 'はがね'], emoji: '🔵',
    fastMove: 'カウンター', chargedMove: 'オーラスフィア',
    attackTypes: ['かくとう'],
    dps: 18.1,
  },
  {
    id: 'conkeldurr', name: 'ローブシン', types: ['かくとう'], emoji: '💪',
    fastMove: 'カウンター', chargedMove: 'ダイナミックパンチ',
    attackTypes: ['かくとう'],
    dps: 17.5,
  },
  {
    id: 'blaziken', name: 'バシャーモ', types: ['ほのお', 'かくとう'], emoji: '🔥',
    fastMove: 'カウンター', chargedMove: 'ブレイズキック',
    attackTypes: ['かくとう', 'ほのお'],
    dps: 16.8,
  },

  // ほのお
  {
    id: 'charizard', name: 'リザードン', types: ['ほのお', 'ひこう'], emoji: '🦎',
    fastMove: 'ほのおのうず', chargedMove: 'ブラストバーン',
    attackTypes: ['ほのお'],
    dps: 16.1,
  },
  {
    id: 'moltres', name: 'ファイヤー', types: ['ほのお', 'ひこう'], emoji: '🔥',
    fastMove: 'ほのおのうず', chargedMove: 'スカイアタック',
    attackTypes: ['ほのお', 'ひこう'],
    dps: 15.9,
  },
  {
    id: 'entei', name: 'エンテイ', types: ['ほのお'], emoji: '🦁',
    fastMove: 'ほのおのキバ', chargedMove: 'ブラストバーン',
    attackTypes: ['ほのお'],
    dps: 16.3,
  },
  {
    id: 'reshiram', name: 'レシラム', types: ['ドラゴン', 'ほのお'], emoji: '🐲',
    fastMove: 'ほのおのうず', chargedMove: 'オーバーヒート',
    attackTypes: ['ほのお', 'ドラゴン'],
    dps: 18.9,
  },
  {
    id: 'heatran', name: 'ヒードラン', types: ['ほのお', 'はがね'], emoji: '🌋',
    fastMove: 'ほのおのうず', chargedMove: 'マグマストーム',
    attackTypes: ['ほのお', 'はがね'],
    dps: 17.1,
  },

  // みず
  {
    id: 'kyogre', name: 'カイオーガ', types: ['みず'], emoji: '🌊',
    fastMove: 'たきのぼり', chargedMove: 'なみのり',
    attackTypes: ['みず'],
    dps: 19.3,
  },
  {
    id: 'gyarados', name: 'ギャラドス', types: ['みず', 'ひこう'], emoji: '🐟',
    fastMove: 'たきのぼり', chargedMove: 'ハイドロポンプ',
    attackTypes: ['みず'],
    dps: 15.6,
  },
  {
    id: 'vaporeon', name: 'シャワーズ', types: ['みず'], emoji: '💧',
    fastMove: 'みずでっぽう', chargedMove: 'ハイドロポンプ',
    attackTypes: ['みず'],
    dps: 14.2,
  },
  {
    id: 'swampert', name: 'ラグラージ', types: ['みず', 'じめん'], emoji: '🌊',
    fastMove: 'みずでっぽう', chargedMove: 'ハイドロカノン',
    attackTypes: ['みず', 'じめん'],
    dps: 16.8,
  },

  // でんき
  {
    id: 'zekrom', name: 'ゼクロム', types: ['ドラゴン', 'でんき'], emoji: '⚡',
    fastMove: 'チャージビーム', chargedMove: 'ワイルドボルト',
    attackTypes: ['でんき', 'ドラゴン'],
    dps: 19.0,
  },
  {
    id: 'raikou', name: 'ライコウ', types: ['でんき'], emoji: '⚡',
    fastMove: 'サンダーショック', chargedMove: 'ワイルドボルト',
    attackTypes: ['でんき'],
    dps: 16.5,
  },
  {
    id: 'magnezone', name: 'ジバコイル', types: ['でんき', 'はがね'], emoji: '🔌',
    fastMove: 'スパーク', chargedMove: 'ワイルドボルト',
    attackTypes: ['でんき', 'はがね'],
    dps: 15.8,
  },
  {
    id: 'electivire', name: 'エレキブル', types: ['でんき'], emoji: '⚡',
    fastMove: 'サンダーショック', chargedMove: '10まんボルト',
    attackTypes: ['でんき'],
    dps: 15.3,
  },

  // くさ
  {
    id: 'roserade', name: 'ロズレイド', types: ['くさ', 'どく'], emoji: '🌹',
    fastMove: 'はっぱカッター', chargedMove: 'ソーラービーム',
    attackTypes: ['くさ'],
    dps: 16.1,
  },
  {
    id: 'sceptile', name: 'ジュカイン', types: ['くさ'], emoji: '🦎',
    fastMove: 'はっぱカッター', chargedMove: 'はなふぶき',
    attackTypes: ['くさ'],
    dps: 15.5,
  },
  {
    id: 'tangrowth', name: 'モジャンボ', types: ['くさ'], emoji: '🌿',
    fastMove: 'つるのムチ', chargedMove: 'パワーウィップ',
    attackTypes: ['くさ'],
    dps: 15.9,
  },

  // こおり
  {
    id: 'mamoswine', name: 'マンムー', types: ['こおり', 'じめん'], emoji: '🦣',
    fastMove: 'こなゆき', chargedMove: 'なだれ',
    attackTypes: ['こおり', 'じめん'],
    dps: 16.4,
  },
  {
    id: 'glaceon', name: 'グレイシア', types: ['こおり'], emoji: '❄️',
    fastMove: 'こなゆき', chargedMove: 'こごえるかぜ',
    attackTypes: ['こおり'],
    dps: 15.7,
  },
  {
    id: 'weavile', name: 'マニューラ', types: ['あく', 'こおり'], emoji: '🗡️',
    fastMove: 'こなゆき', chargedMove: 'なだれ',
    attackTypes: ['こおり', 'あく'],
    dps: 16.2,
  },
  {
    id: 'galarian-darmanitan', name: 'ガラルヒヒダルマ', types: ['こおり'], emoji: '❄️',
    fastMove: 'こなゆき', chargedMove: 'なだれ',
    attackTypes: ['こおり'],
    dps: 17.5,
  },

  // じめん
  {
    id: 'groudon', name: 'グラードン', types: ['じめん'], emoji: '🌋',
    fastMove: 'マッドショット', chargedMove: 'じしん',
    attackTypes: ['じめん'],
    dps: 17.8,
  },
  {
    id: 'garchomp', name: 'ガブリアス', types: ['ドラゴン', 'じめん'], emoji: '🦈',
    fastMove: 'マッドショット', chargedMove: 'じしん',
    attackTypes: ['じめん', 'ドラゴン'],
    dps: 16.9,
  },
  {
    id: 'rhyperior', name: 'ドサイドン', types: ['じめん', 'いわ'], emoji: '🦏',
    fastMove: 'マッドスラップ', chargedMove: 'じしん',
    attackTypes: ['じめん', 'いわ'],
    dps: 15.7,
  },
  {
    id: 'excadrill', name: 'ドリュウズ', types: ['じめん', 'はがね'], emoji: '⛏️',
    fastMove: 'マッドショット', chargedMove: 'じしん',
    attackTypes: ['じめん', 'はがね'],
    dps: 16.1,
  },

  // ひこう
  {
    id: 'rayquaza', name: 'レックウザ', types: ['ドラゴン', 'ひこう'], emoji: '🐉',
    fastMove: 'りゅうのいぶき', chargedMove: 'ぼうふう',
    attackTypes: ['ひこう', 'ドラゴン'],
    dps: 18.4,
  },
  {
    id: 'staraptor', name: 'ムクホーク', types: ['ノーマル', 'ひこう'], emoji: '🦅',
    fastMove: 'つばさでうつ', chargedMove: 'ぼうふう',
    attackTypes: ['ひこう'],
    dps: 14.8,
  },
  {
    id: 'honchkrow', name: 'ドンカラス', types: ['あく', 'ひこう'], emoji: '🐦',
    fastMove: 'つばさでうつ', chargedMove: 'スカイアタック',
    attackTypes: ['ひこう', 'あく'],
    dps: 14.9,
  },

  // エスパー
  {
    id: 'mewtwo', name: 'ミュウツー', types: ['エスパー'], emoji: '🔮',
    fastMove: 'サイコカッター', chargedMove: 'サイコキネシス',
    attackTypes: ['エスパー'],
    dps: 19.8,
  },
  {
    id: 'espeon', name: 'エーフィ', types: ['エスパー'], emoji: '🔮',
    fastMove: 'ねんりき', chargedMove: 'サイコキネシス',
    attackTypes: ['エスパー'],
    dps: 15.9,
  },
  {
    id: 'latios', name: 'ラティオス', types: ['ドラゴン', 'エスパー'], emoji: '💙',
    fastMove: 'ねんりき', chargedMove: 'サイコキネシス',
    attackTypes: ['エスパー', 'ドラゴン'],
    dps: 16.4,
  },

  // むし
  {
    id: 'pinsir', name: 'カイロス', types: ['むし'], emoji: '🐛',
    fastMove: 'むしくい', chargedMove: 'ゆめくい',
    attackTypes: ['むし'],
    dps: 14.3,
  },
  {
    id: 'scizor', name: 'ハッサム', types: ['むし', 'はがね'], emoji: '✂️',
    fastMove: 'ダブルニードル', chargedMove: 'Xざん',
    attackTypes: ['むし', 'はがね'],
    dps: 14.8,
  },
  {
    id: 'yanmega', name: 'メガヤンマ', types: ['むし', 'ひこう'], emoji: '🦟',
    fastMove: 'むしくい', chargedMove: 'むしのさざめき',
    attackTypes: ['むし'],
    dps: 15.2,
  },

  // いわ
  {
    id: 'tyranitar', name: 'バンギラス', types: ['いわ', 'あく'], emoji: '🦖',
    fastMove: 'かみつく', chargedMove: 'ストーンエッジ',
    attackTypes: ['いわ', 'あく'],
    dps: 16.7,
  },
  {
    id: 'rampardos', name: 'ラムパルド', types: ['いわ'], emoji: '🦕',
    fastMove: 'スマートホーン', chargedMove: 'ストーンエッジ',
    attackTypes: ['いわ'],
    dps: 17.5,
  },
  {
    id: 'rhyperior2', name: 'ドサイドン', types: ['じめん', 'いわ'], emoji: '🦏',
    fastMove: 'スマートホーン', chargedMove: 'ストーンエッジ',
    attackTypes: ['いわ', 'じめん'],
    dps: 15.9,
  },
  {
    id: 'terrakion', name: 'テラキオン', types: ['いわ', 'かくとう'], emoji: '🗿',
    fastMove: 'スマートホーン', chargedMove: 'ストーンエッジ',
    attackTypes: ['いわ', 'かくとう'],
    dps: 17.2,
  },

  // ゴースト
  {
    id: 'gengar', name: 'ゲンガー', types: ['ゴースト', 'どく'], emoji: '👻',
    fastMove: 'たたりめ', chargedMove: 'シャドーボール',
    attackTypes: ['ゴースト', 'どく'],
    dps: 17.2,
  },
  {
    id: 'chandelure', name: 'シャンデラ', types: ['ゴースト', 'ほのお'], emoji: '🕯️',
    fastMove: 'たたりめ', chargedMove: 'シャドーボール',
    attackTypes: ['ゴースト', 'ほのお'],
    dps: 18.0,
  },
  {
    id: 'giratina-o', name: 'ギラティナ（オリジン）', types: ['ゴースト', 'ドラゴン'], emoji: '👻',
    fastMove: 'シャドークロー', chargedMove: 'シャドーボール',
    attackTypes: ['ゴースト', 'ドラゴン'],
    dps: 17.6,
  },
  {
    id: 'gholdengo', name: 'アルカナイド', types: ['はがね', 'ゴースト'], emoji: '👻',
    fastMove: 'たたりめ', chargedMove: 'シャドーボール',
    attackTypes: ['ゴースト', 'はがね'],
    dps: 18.2,
  },

  // ドラゴン
  {
    id: 'rayquaza2', name: 'レックウザ', types: ['ドラゴン', 'ひこう'], emoji: '🐉',
    fastMove: 'りゅうのいぶき', chargedMove: 'げきりん',
    attackTypes: ['ドラゴン'],
    dps: 19.1,
  },
  {
    id: 'dialga', name: 'ディアルガ', types: ['はがね', 'ドラゴン'], emoji: '⚙️',
    fastMove: 'りゅうのいぶき', chargedMove: 'りゅうせいぐん',
    attackTypes: ['ドラゴン', 'はがね'],
    dps: 17.8,
  },
  {
    id: 'dragonite', name: 'カイリュー', types: ['ドラゴン', 'ひこう'], emoji: '🐲',
    fastMove: 'りゅうのいぶき', chargedMove: 'げきりん',
    attackTypes: ['ドラゴン'],
    dps: 16.8,
  },
  {
    id: 'salamence', name: 'ボーマンダ', types: ['ドラゴン', 'ひこう'], emoji: '🦕',
    fastMove: 'りゅうのいぶき', chargedMove: 'げきりん',
    attackTypes: ['ドラゴン'],
    dps: 17.0,
  },

  // あく
  {
    id: 'darkrai', name: 'ダークライ', types: ['あく'], emoji: '🌑',
    fastMove: 'ふいうち', chargedMove: 'あくのはどう',
    attackTypes: ['あく'],
    dps: 18.6,
  },
  {
    id: 'weavile2', name: 'マニューラ', types: ['あく', 'こおり'], emoji: '🗡️',
    fastMove: 'ふいうち', chargedMove: 'あくのはどう',
    attackTypes: ['あく', 'こおり'],
    dps: 16.5,
  },
  {
    id: 'tyranitar2', name: 'バンギラス', types: ['いわ', 'あく'], emoji: '🦖',
    fastMove: 'かみつく', chargedMove: 'あくのはどう',
    attackTypes: ['あく', 'いわ'],
    dps: 15.9,
  },
  {
    id: 'yveltal', name: 'イベルタル', types: ['あく', 'ひこう'], emoji: '🦅',
    fastMove: 'ふいうち', chargedMove: 'あくのはどう',
    attackTypes: ['あく', 'ひこう'],
    dps: 17.9,
  },

  // はがね
  {
    id: 'metagross', name: 'メタグロス', types: ['はがね', 'エスパー'], emoji: '⚙️',
    fastMove: 'バレットパンチ', chargedMove: 'コメットパンチ',
    attackTypes: ['はがね'],
    dps: 16.9,
  },
  {
    id: 'dialga2', name: 'ディアルガ', types: ['はがね', 'ドラゴン'], emoji: '⚙️',
    fastMove: 'メタルクロー', chargedMove: 'アイアンヘッド',
    attackTypes: ['はがね', 'ドラゴン'],
    dps: 16.5,
  },
  {
    id: 'genesect', name: 'ゲノセクト', types: ['むし', 'はがね'], emoji: '🤖',
    fastMove: 'メタルクロー', chargedMove: 'Xざん',
    attackTypes: ['はがね', 'むし'],
    dps: 16.1,
  },

  // フェアリー
  {
    id: 'togekiss', name: 'トゲキッス', types: ['フェアリー', 'ひこう'], emoji: '🕊️',
    fastMove: 'みりょく', chargedMove: 'フェアリーウィンド',
    attackTypes: ['フェアリー'],
    dps: 15.3,
  },
  {
    id: 'gardevoir', name: 'サーナイト', types: ['エスパー', 'フェアリー'], emoji: '💃',
    fastMove: 'みりょく', chargedMove: 'マジカルシャイン',
    attackTypes: ['フェアリー', 'エスパー'],
    dps: 15.8,
  },
  {
    id: 'xerneas', name: 'ゼルネアス', types: ['フェアリー'], emoji: '🦌',
    fastMove: 'みりょく', chargedMove: 'マジカルシャイン',
    attackTypes: ['フェアリー'],
    dps: 17.1,
  },

  // どく
  {
    id: 'nihilego', name: 'フェローチェ', types: ['いわ', 'どく'], emoji: '☣️',
    fastMove: 'どくづき', chargedMove: 'スラッジボム',
    attackTypes: ['どく', 'いわ'],
    dps: 16.3,
  },
  {
    id: 'beedrill', name: 'スピアー', types: ['むし', 'どく'], emoji: '🐝',
    fastMove: 'どくづき', chargedMove: 'スラッジボム',
    attackTypes: ['どく', 'むし'],
    dps: 13.8,
  },
];
