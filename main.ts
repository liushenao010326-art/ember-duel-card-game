// Ember Duel — make.fun entry (Node 22, standard library only).
// Copies the playable game and its screenshots to the output directory and
// writes a dossier.json manifest describing the entry.
import { cpSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const here = new URL('.', import.meta.url).pathname;
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

function list(dir: string, prefix = ''): { path: string; bytes: number }[] {
  return readdirSync(join(here, dir)).sort().flatMap((name) => {
    const rel = prefix ? `${prefix}/${name}` : `${dir}/${name}`;
    const full = join(here, rel);
    return statSync(full).isDirectory()
      ? list(rel, rel)
      : [{ path: rel, bytes: statSync(full).size }];
  });
}

// Manifest describing the entry for the make.fun dossier.
const dossier = {
  title: 'Ember Duel',
  kind: 'card game',
  play: 'game/index.html',
  description:
    'Ember Duel: an original elemental card battler vs AI rival Ashen. ' +
    'Both 20 life, 36-card deck (Fire/Water/Leaf/Stone 1-9), draw to five, ' +
    'attack or shield each turn, elemental edge +3, animated combat, battle ' +
    'log, victory/defeat screens. Fully offline, zero external assets, ' +
    'WebAudio-synthesized sounds.',
  rounds: 'until one duelist reaches 0 life',
  handSize: 5,
  controls: 'click card or keys 1-5, A attack / S shield, Enter play',
  scoring: 'card value (+3 elemental edge) minus shield = damage',
  offline: true,
  externalAssets: 0,
  screenshots: list('screenshots'),
  files: [...list('game'), ...list('screenshots')],
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
console.log(`dossier.json written; game + ${dossier.screenshots.length} screenshots copied to ${out}`);
