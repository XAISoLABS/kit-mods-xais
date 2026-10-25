export type DawnSkinPrefs = { enabled: boolean; risk: boolean };
export type DawnSkinTurn = {
  active: boolean;
  startedAt: number;
  now: number;
  frame: number;
  reads: number;
  edits: number;
  bash: number;
  danger: number;
  other: number;
};

declare module "claude-code" {
  interface PluginState {
    "dawn-skin": { prefs: DawnSkinPrefs; turn: DawnSkinTurn };
  }
}
