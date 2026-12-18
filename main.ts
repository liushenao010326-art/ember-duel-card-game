// Ember Duel — dossier generator for the make.fun card-game entry.
// The playable game lives in game/index.html; this module describes it.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
export const game = {
  title: "Ember Duel",
  genre: "single-player pocket card duel against a telegraphed rival",
  startingHealth: 20,
  handSize: 5,
  energyPerTurn: "3, growing to 6",
  screens: ["title", "battle", "victory", "defeat"],
  mechanics: [
    "play cards from hand with ember energy",
    "enemy intent telegraphs attack, shield or heavy attack",
    "shield absorbs damage before health",
    "burn deals damage at end of turn and decays",
    "heal, draw and energy cards support tempo plays",
  ],
};

export function dossier(): string {
  const lines = [
    `# ${game.title}`,
    "",
    `${game.genre}; both duelists start at ${game.startingHealth} health.`,
    `Opening hand ${game.handSize} cards; energy ${game.energyPerTurn}.`,
    "",
    "Mechanics:",
    ...game.mechanics.map((m) => `- ${m}`),
    "",
    `Screens: ${game.screens.join(", ")}.`,
  ];
  return lines.join("\n");
}

if (import.meta.main) {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const here = new URL(".", import.meta.url).pathname;
  mkdirSync(out, { recursive: true });
  cpSync(join(here, "game"), join(out, "game"), { recursive: true });
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
  const manifest = { ...game, play: "game/index.html", description: dossier() };
  writeFileSync(join(out, "dossier.json"), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`dossier.json written to ${out}`);
}
