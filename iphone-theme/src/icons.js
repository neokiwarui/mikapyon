const L = require('./lib');
const { C } = L;

// [file, phosphor glyph, 日本語ラベル, 使い道]
const APPS = [
  ['phone', 'phone', '電話', '電話'],
  ['messages', 'chat-circle-dots', 'メッセージ', 'メッセージ'],
  ['line', 'chats-teardrop', 'LINE', 'LINE'],
  ['camera', 'camera', 'カメラ', 'カメラ'],
  ['photos', 'flower-tulip', '写真', '写真'],
  ['settings', 'gear-six', '設定', '設定'],
  ['safari', 'compass', 'Safari', 'Safari / Chrome'],
  ['mail', 'envelope-simple', 'メール', 'メール / Gmail'],
  ['calendar', 'calendar-heart', 'カレンダー', 'カレンダー'],
  ['clock', 'alarm', '時計', '時計 / アラーム'],
  ['notes', 'note-pencil', 'メモ', 'メモ'],
  ['goodnotes', 'notebook', 'GoodNotes', 'GoodNotes / ノートアプリ'],
  ['music', 'music-notes', 'ミュージック', 'ミュージック'],
  ['spotify', 'headphones', 'Spotify', 'Spotify / 音楽アプリ'],
  ['youtube', 'play-circle', 'YouTube', 'YouTube'],
  ['instagram', 'heart', 'Instagram', 'Instagram'],
  ['x', 'hash', 'X', 'X / Threads'],
  ['tiktok', 'film-strip', 'TikTok', 'TikTok'],
  ['tv', 'television-simple', 'Netflix', 'Netflix / Prime Video / 動画'],
  ['appstore', 'storefront', 'App Store', 'App Store'],
  ['shopping', 'shopping-bag', 'ショッピング', 'Amazon / 楽天 / ZOZO'],
  ['maps', 'map-pin', 'マップ', 'マップ / Google マップ'],
  ['weather', 'cloud-sun', '天気', '天気'],
  ['reminders', 'list-checks', 'リマインダー', 'リマインダー / ToDo'],
  ['files', 'folder-simple', 'ファイル', 'ファイル'],
  ['facetime', 'video-camera', 'FaceTime', 'FaceTime'],
  ['wallet', 'wallet', 'ウォレット', 'ウォレット'],
  ['money', 'piggy-bank', 'お金', 'PayPay / 銀行 / 家計簿'],
  ['health', 'heartbeat', 'ヘルスケア', 'ヘルスケア'],
  ['calculator', 'calculator', '計算機', '計算機'],
  ['shortcuts', 'lightning', 'ショートカット', 'ショートカット'],
  ['books', 'book-open', 'ブック', 'ブック / Kindle'],
  ['translate', 'translate', '翻訳', '翻訳 / 辞書'],
  ['podcast', 'microphone', 'Podcast', 'Podcast / ボイスメモ'],
  ['findmy', 'binoculars', '探す', '探す'],
  ['search', 'magnifying-glass', '検索', 'Google'],
  ['ai', 'sparkle', 'AI', 'Claude などのAIアプリ'],
  ['train', 'train', '乗換案内', '乗換案内 / Suica'],
  ['food', 'fork-knife', 'ごはん', 'Uber Eats / 出前館 / レシピ'],
  ['game', 'game-controller', 'ゲーム', 'ゲーム'],
  ['diary', 'pencil-line', '日記', '日記アプリ'],
  ['study', 'graduation-cap', '勉強', '勉強アプリ / 単語帳'],
  ['pinterest', 'push-pin', 'Pinterest', 'Pinterest'],
  ['home', 'house', 'ホーム', 'ホーム'],
  ['fitness', 'sneaker', 'フィットネス', 'フィットネス / 歩数計'],
  ['work', 'briefcase', 'しごと', 'Slack / Teams / 仕事'],
  ['cafe', 'coffee', 'カフェ', 'スタバ / カフェ'],
  ['art', 'paint-brush', 'おえかき', 'アイビス / Procreate'],
  ['travel', 'airplane', 'おでかけ', '旅行 / 航空'],
  ['bank', 'bank', '銀行', '銀行'],
  ['gift', 'gift', 'ギフト', 'ギフト / ポイント'],
  ['night', 'moon-stars', 'おやすみ', '睡眠 / 集中モード'],
  ['cat', 'cat', 'ねこ', 'なんでも'],
  ['butterfly', 'butterfly', 'ちょうちょ', 'なんでも'],
];

// accent decorations, rotated through the set
function accent(i, s) {
  const k = i % 4;
  if (k === 0 || k === 2) return L.goldStar(s * 0.775, s * 0.215, s * 0.105, -8) + L.goldStar(s * 0.875, s * 0.33, s * 0.05, 12);
  if (k === 1) return L.heart(s * 0.8, s * 0.22, s * 0.11) + L.sparkle(s * 0.2, s * 0.8, s * 0.06, '#b9a3dc');
  return L.sparkle(s * 0.79, s * 0.21, s * 0.075, '#b9a3dc') + L.goldStar(s * 0.21, s * 0.8, s * 0.055, 8);
}

function background(sec, s, pid) {
  return `<defs>${L.dotPattern(pid, { spacing: s / 12, r: s * 0.0085, color: '#ffffff', offset: s / 24 })}</defs>
    <rect width="${s}" height="${s}" fill="${sec.bg}"/>
    <rect width="${s}" height="${s}" fill="url(#${pid})" opacity=".85"/>`;
}

function glyphIcon(app, i, s = 1024, colorIdx = null) {
  const sec = C.sec[colorIdx ?? (i % 6)];
  const pid = L.id('dots');
  const cx = s / 2, cy = s * 0.52, r = s * 0.345;
  const g = s * 0.41;
  const body = background(sec, s, pid) +
    L.sticker(cx, cy, r, () => L.phosphor(app[1], cx - g / 2, cy - g / 2, g, { fill: sec.deep, shadow: C.pinkShadow, line: C.plum })) +
    accent(i, s);
  return L.svgDoc(s, s, body);
}

// typewriter "tab" icons
function textIcon(label, num, colorIdx, s = 1024) {
  const sec = C.sec[colorIdx];
  const pid = L.id('dots');
  const fs = label.length > 5 ? s * 0.17 : label.length > 4 ? s * 0.19 : s * 0.22;
  const body = background(sec, s, pid) +
    L.paperCard(s * 0.12, s * 0.26, s * 0.76, s * 0.5, -3, { seed: colorIdx + 3, shadow: sec.deep }) +
    `<g transform="rotate(-3 ${s / 2} ${s / 2})">` +
    `<text x="${s * 0.5}" y="${s * 0.43}" text-anchor="middle" font-family="FreeMono" font-size="${s * 0.075}" fill="${C.mauveDeep}" letter-spacing="${s * 0.008}">${num}</text>` +
    L.outlinedText(label, s * 0.5, s * 0.61, fs, { sw: fs * 0.06 }) +
    `<text x="${s * 0.5}" y="${s * 0.7}" text-anchor="middle" font-family="IPAGothic" font-size="${s * 0.05}" fill="${C.mauveDeep}">${sec.jp}</text>` +
    `</g>` +
    L.goldStar(s * 0.8, s * 0.24, s * 0.1, -8) + L.goldStar(s * 0.9, s * 0.35, s * 0.05, 10) +
    L.tape(s * 0.3, s * 0.255, s * 0.3, s * 0.07, -8, '#e6b9cf', true);
  return L.svgDoc(s, s, body);
}

// artwork sticker icons
function artIcon(key, i, s = 1024) {
  const pid = L.id('g');
  const bgs = [
    () => `<defs>${L.ginghamPattern(pid, { size: s / 7 })}</defs><rect width="${s}" height="${s}" fill="url(#${pid})"/>`,
    () => L.scallopRect(-s * 0.1, -s * 0.1, s * 1.2, s * 1.2, { bump: s * 0.06, dashed: false }),
    () => { const sec = C.sec[(i * 2) % 6]; return background(sec, s, pid); },
  ];
  const body = bgs[i % 3]() +
    L.sticker(s / 2, s * 0.52, s * 0.36, (cx, cy, r) => L.artCircle(key, cx, cy, r), { ring: 0.085 }) +
    (i % 2 === 0
      ? L.goldStar(s * 0.8, s * 0.2, s * 0.1, -8) + L.goldStar(s * 0.9, s * 0.31, s * 0.05, 12)
      : L.heart(s * 0.81, s * 0.2, s * 0.11) + L.sparkle(s * 0.18, s * 0.83, s * 0.06, '#b9a3dc'));
  return L.svgDoc(s, s, body);
}

module.exports = { APPS, glyphIcon, textIcon, artIcon };
