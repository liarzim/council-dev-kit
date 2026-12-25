// Checks that skills, rules, guides and version numbers are complete and match. No packages needed.
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const problems = [];
const check = (ok, text) => { if (!ok) problems.push(text); };

const { version, name } = JSON.parse(read('plugin/.claude-plugin/plugin.json'));
const market = JSON.parse(read('.claude-plugin/marketplace.json'));
check(market.plugins[0].name === name, 'plugin names differ');
check(read('plugin/skills/connect-council/assets/council.yml').includes(`uses: liarzim/council-dev-kit@v${version}\n`), 'council.yml uses another version');
JSON.parse(read('plugin/skills/connect-council/assets/council.json'));

const skills = readdirSync(new URL('plugin/skills', root));
for (const skill of skills) {
  const path = `plugin/skills/${skill}/SKILL.md`;
  const text = read(path);
  const head = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] || '';
  const field = (key) => head.match(new RegExp(`^${key}: (.+)$`, 'm'))?.[1] || '';
  const description = field('description');
  check(field('name') === skill, `${path}: name must be "${skill}"`);
  check(description.length > 40 && description.length <= 1024, `${path}: description must be 40-1024 characters`);
  check(!/[<>]|: /.test(description), `${path}: description has angle brackets or ": "`);
  check(/[\u0590-\u05FF]/.test(description) && /[a-z]/.test(description), `${path}: description needs Hebrew and English triggers`);
  check(text.split('\n').length <= 200, `${path} is longer than 200 lines`);
  for (const [, asset] of text.matchAll(/`(assets\/[\w.-]+)`/g)) check(existsSync(new URL(`plugin/skills/${skill}/${asset}`, root)), `${path}: ${asset} is missing`);
  for (const guide of ['README.md', 'README.he.md']) check(read(guide).includes(`\`${skill}\``), `${guide} does not mention ${skill}`);
}

// Both languages must have the same structure and the same fields to fill in.
const shape = (path) => (read(path).match(/^(#+|- |\d+\. |\|)|\{\{\w+\}\}/gm) || []).join(' ');
const en = 'plugin/skills/setup-project/assets/rules.en.md';
const he = 'plugin/skills/setup-project/assets/rules.he.md';
check(shape(en) === shape(he), 'the Hebrew and English rules differ in structure');
for (const path of [en, he]) check(read(path).startsWith(`<!-- council-dev-kit rules v${version} start -->`), `${path} has another version`);
const headings = (path) => read(path).match(/^#+ /gm).join('');
check(headings('README.md') === headings('README.he.md'), 'the Hebrew and English guides differ in structure');

if (problems.length) { console.error(problems.map((p) => `FAIL: ${p}`).join('\n')); process.exit(1); }
console.log(`OK: ${skills.length} skills, version ${version}`);
