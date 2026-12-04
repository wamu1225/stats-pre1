// 演習場の全生成器から問題を作って JSON に書き出す（検算は study-apps-pipeline/tmp-tools/stats-pre1-practice-check.py）
// usage: npx tsx scripts/practice-check.ts <出力.json> [1型あたりの数=300]
import fs from 'fs';
import { GENERATORS } from '../src/data/practice/generators';
const out = process.argv[2] || 'practice-problems.json';
const N = Number(process.argv[3] || 300);
const all = [];
for (const g of GENERATORS) for (let i = 0; i < N; i++) {
  const p = g.gen(1000003 * (i + 1) + g.id.length);
  all.push({ gid: p.gid, seed: p.seed, answer: p.answer, digits: p.digits, choices: p.choices, correct: p.correct, choiceOnly: !!p.choiceOnly, params: p.params, stem: p.stem, steps: p.steps });
}
fs.writeFileSync(out, JSON.stringify(all));
console.log(`${GENERATORS.length} 型 × ${N} 問 → ${out}`);
