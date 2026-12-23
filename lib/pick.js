// Picks the few PYQ lines that look like the student's question, so a big bank
// costs only a handful of lines per request instead of the whole chapter.
const STOP = new Set("then that this with from which where what their there these those value equal equals given find sum terms term series first let such each also into have number numbers will than more most less".split(" "));

function features(text) {
  const t = text.toLowerCase().replace(/[−–]/g, "-");
  const nums = new Set((t.match(/\d+(?:\.\d+)?/g) || []).filter(n => n.length > 1 || +n > 3));
  const words = new Set((t.match(/[a-z]{4,}/g) || []).filter(w => !STOP.has(w)));
  return { nums, words };
}

const cache = new WeakMap();

export function pickPYQ(bank, query, { max = 6, min = 7 } = {}) {
  if (!query || !query.trim()) return [];
  let feats = cache.get(bank);
  if (!feats) { feats = bank.map(features); cache.set(bank, feats); }
  const q = features(query);
  const scored = [];
  feats.forEach((f, i) => {
    let s = 0;
    for (const n of q.nums) if (f.nums.has(n)) s += 3;
    for (const w of q.words) if (f.words.has(w)) s += 1;
    if (s >= min) scored.push([s, i]);
  });
  scored.sort((a, b) => b[0] - a[0]);
  return scored.slice(0, max).map(([, i]) => bank[i]);
}
