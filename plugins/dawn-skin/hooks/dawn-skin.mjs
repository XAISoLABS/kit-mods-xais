// Dawn Skin (Thème Aube): XAIS ink, ivory, apricot and mint reskin with risk-coded tool rows.
// Visual only. Uses no filesystem, network, model, or permission APIs.
// Toggle with /skin, /skin on, /skin off, /skin risk.

import { update } from "claude-code";

const C = {
  apricot: "#ffd18c", // XAIS abricot: the main accent
  apricotDim: "#47606a", // XAIS gris-bleu: quiet rules
  ink: "#071e2b",
  card: "#102f3c", // XAIS pétrole
  ivory: "#f4f0eb",
  paper: "#e4ece7", // XAIS sauge clair, for light surfaces
  muted: "#bacbca",
  mint: "#75e3c5",
  mintBg: "#0b2a33",
  teal: "#13bfa0",
  brick: "#9f352d",
};

const prefsRef = { plugin: "dawn-skin", key: "prefs" };
const turnRef = { plugin: "dawn-skin", key: "turn" };
const STORE_KEY = "prefs";
const DEFAULT_PREFS = { enabled: true, risk: true };
const EMPTY_TURN = { active: false, startedAt: 0, now: 0, frame: 0, reads: 0, edits: 0, bash: 0, danger: 0, other: 0 };

const READ_TOOLS = new Set(["Read", "Grep", "Glob", "LS", "WebFetch", "WebSearch", "NotebookRead", "TodoWrite", "ToolSearch"]);
const EDIT_TOOLS = new Set(["Edit", "Write", "NotebookEdit", "MultiEdit"]);
const SHELL_TOOLS = new Set(["Bash", "PowerShell"]);
const DESTRUCTIVE = [
  /\brm\s+(-[a-zA-Z]*[rRf][a-zA-Z]*\s+)+/,
  /\brm\s+--(recursive|force)\b/,
  /\bgit\s+reset\s+--hard\b/,
  /\bgit\s+push\b[^|;&]*\s(--force\b|--force-with-lease\b|-f\b)/,
  /\bgit\s+clean\s+-[a-zA-Z]*f/,
  /\bgit\s+checkout\s+(--\s+)?\.\s*$/,
  /\bgit\s+branch\s+-D\b/,
  /\bdrop\s+(table|database|schema)\b/i,
  /\btruncate\s+table\b/i,
  /\bdelete\s+from\s+\w+\s*(;|$)/i,
  /\bmkfs(\.\w+)?\b/,
  /\bdd\s+if=/,
  /\bchmod\s+-R\s+777\b/,
  /:\(\)\s*\{\s*:\|:&\s*\};:/,
  />\s*\/dev\/(sd|disk|nvme)/,
];

const CHIPS = {
  read: { label: " LIRE ", fg: C.mint, bg: C.mintBg, bold: false, rule: C.mint },
  edit: { label: " MODIF ", fg: C.ink, bg: C.apricot, bold: true, rule: C.apricot },
  bash: { label: " SHELL ", fg: C.ink, bg: C.teal, bold: true, rule: C.teal },
  danger: { label: " ! RISQUE ", fg: C.paper, bg: C.brick, bold: true, rule: C.brick },
  other: { label: " OUTIL ", fg: C.ivory, bg: C.card, bold: false, rule: C.muted },
};
const RANK = { other: 0, read: 1, bash: 2, edit: 3, danger: 4 };

const VERBS = {
  thinking: "Réfléchit",
  requesting: "Esquisse",
  responding: "Rédige",
  "tool-use": "Travaille",
  "tool-input": "Prépare",
};
const PULSE = ["✳", "✴", "✶", "✴"];

let ticker = null; // a timer handle; a reload drops it with the old environment

export function register(on) {
  on("session.start", async ($, e, next) => {
    const result = await next(e);
    const saved = await $.store.get(STORE_KEY);
    await $.state.set(prefsRef, normalizePrefs(saved));
    await $.state.set(turnRef, EMPTY_TURN);
    await $.command.register({
      name: "skin",
      description: "Thème Aube : afficher l’état, l’activer, le désactiver ou basculer les couleurs de risque",
      argumentHint: "[on|off|risk]",
      immediate: true,
    });
    return result;
  });

  on("command.run", { command: "skin" }, async ($, e) => {
    const { value: current } = await $.state.get(prefsRef);
    const prefs = normalizePrefs(current);
    const arg = (e.args || "").trim().toLowerCase();
    let nextPrefs = prefs;
    if (arg === "on") nextPrefs = { ...prefs, enabled: true };
    else if (arg === "off") nextPrefs = { ...prefs, enabled: false };
    else if (arg === "risk") nextPrefs = { ...prefs, risk: !prefs.risk };
    else if (arg === "risk on") nextPrefs = { ...prefs, risk: true };
    else if (arg === "risk off") nextPrefs = { ...prefs, risk: false };
    else if (arg !== "" && arg !== "status") {
      return { text: `Option inconnue « ${arg} ». Utilisez /skin, /skin on, /skin off ou /skin risk.` };
    }
    if (nextPrefs !== prefs) {
      await $.state.set(prefsRef, nextPrefs);
      await $.store.set(STORE_KEY, nextPrefs);
      $.ui.invalidate("ui.render");
    }
    return { text: statusLine(nextPrefs) };
  });

  // Turn bookkeeping for the spinner and the hint tail.
  on("turn.start", async ($, e, next) => {
    const result = await next(e);
    const now = await $.clock.now();
    await $.state.set(turnRef, { ...EMPTY_TURN, active: true, startedAt: now, now });
    if (ticker) ticker.cancel();
    ticker = $.clock.every(500, () => {
      void (async () => {
        const at = await $.clock.now();
        await update($, turnRef, (t) => ({ ...(t || EMPTY_TURN), now: at, frame: ((t && t.frame) || 0) + 1 }));
      })();
    });
    return result;
  });

  on("turn.complete", async ($, e, next) => {
    if (ticker) {
      ticker.cancel();
      ticker = null;
    }
    const now = await $.clock.now();
    await update($, turnRef, (t) => ({ ...(t || EMPTY_TURN), active: false, now }));
    return next(e);
  });

  on("tool.call", async ($, e, next) => {
    const kind = riskOf(e.tool, e);
    const field = kind === "danger" ? "danger" : kind === "edit" ? "edits" : kind === "bash" ? "bash" : kind === "read" ? "reads" : "other";
    await update($, turnRef, (t) => {
      const base = t || EMPTY_TURN;
      return { ...base, [field]: (base[field] || 0) + 1 };
    });
    return next(e);
  });

  // Spinner: apricot pulse, mode verb, elapsed time and tool count.
  on("ui.render", { component: "Spinner" }, async ($, e, next) => {
    const { value: p } = await $.state.get(prefsRef);
    if (!normalizePrefs(p).enabled) return next(e);
    const { value: t } = await $.state.get(turnRef);
    const turn = t || EMPTY_TURN;
    const tools = toolCount(turn);
    if (e.surface !== "terminal") {
      const suffix = tools > 0 ? ` ✳ ${plural(tools, "outil")}` : " ✳";
      return next({ ...e, props: { ...e.props, suffix } });
    }
    const { Box, Text } = $.ui.resolve(e);
    const verb = e.props.message || VERBS[e.props.mode] || e.props.word || "Travaille";
    const seconds = turn.startedAt ? Math.max(0, Math.floor((turn.now - turn.startedAt) / 1000)) : 0;
    return spinnerTree(Box, Text, { verb, frame: turn.frame, seconds, tools, danger: turn.danger, edits: turn.edits });
  });

  // Tool rows: a risk chip in front of the engine's own row.
  on("ui.render", { component: "ToolUse" }, async ($, e, next) => {
    const { value: p } = await $.state.get(prefsRef);
    const prefs = normalizePrefs(p);
    if (!prefs.enabled || !prefs.risk) return next(e);
    const kind = riskOf(e.props.tool, e.props.input);
    if (kind === "other") return next(e); // neutral tools (questions, agents, MCP) keep the stock row
    const original = await next(e);
    if (!original) return original;
    const { Box, Text } = $.ui.resolve(e);
    return chipRow(Box, Text, kind, original, null);
  });

  on("ui.render", { component: "ToolGroup" }, async ($, e, next) => {
    const { value: p } = await $.state.get(prefsRef);
    const prefs = normalizePrefs(p);
    if (!prefs.enabled || !prefs.risk) return next(e);
    const original = await next(e);
    if (!original || e.props.isExpanded) return original;
    const { Box, Text } = $.ui.resolve(e);
    let top = "other";
    for (const call of e.props.calls) {
      const kind = riskOf(call.tool, call.input);
      if (RANK[kind] > RANK[top]) top = kind;
    }
    if (top === "other") return original;
    return chipRow(Box, Text, top, original, e.props.calls.length);
  });

  // The person's prompt: a card with an apricot rule.
  on("ui.render", { component: "UserMessage" }, async ($, e, next) => {
    const { value: p } = await $.state.get(prefsRef);
    if (!normalizePrefs(p).enabled) return next(e);
    const { Box, Text } = $.ui.resolve(e);
    if (e.props.origin.kind !== "composer") {
      const original = await next(e);
      if (!original) return original;
      return Box({ flexDirection: "row", children: [Text({ color: C.apricotDim, children: "▎" }), original] });
    }
    const paper = e.surface !== "terminal";
    const bg = paper ? C.paper : C.card;
    const fg = paper ? C.ink : C.ivory;
    return Box({
      flexDirection: "row",
      backgroundColor: bg,
      paddingRight: 1,
      children: [
        Text({ color: C.apricot, backgroundColor: bg, bold: true, children: "▌ ❯ " }),
        Text({ color: fg, backgroundColor: bg, wrap: "wrap", children: e.props.text }),
      ],
    });
  });

  // Assistant replies: the engine's markdown, behind an apricot rule.
  on("ui.render", { component: "AssistantMessage" }, async ($, e, next) => {
    const { value: p } = await $.state.get(prefsRef);
    const original = await next(e);
    if (!normalizePrefs(p).enabled || !original) return original;
    const { Box } = $.ui.resolve(e);
    return Box({
      flexDirection: "row",
      children: [
        Box({ width: 1, flexShrink: 0, backgroundColor: e.props.isFirstOfReply ? C.apricot : C.apricotDim }),
        Box({ flexDirection: "column", flexGrow: 1, flexShrink: 1, paddingLeft: 1, children: [original] }),
      ],
    });
  });

  // Turn footer (terminal only): apricot glyph, ivory words, a quiet rule.
  on("ui.render", { component: "TurnDuration" }, async ($, e, next) => {
    const { value: p } = await $.state.get(prefsRef);
    if (!normalizePrefs(p).enabled) return next(e);
    const { Box, Text } = $.ui.resolve(e);
    return Box({
      flexDirection: "row",
      children: [
        Text({ color: C.apricot, bold: true, children: "✳ " }),
        Text({ color: C.ivory, children: `Terminé en ${duration(e.props.durationMs)}` }),
        Text({ color: C.apricotDim, wrap: "truncate", children: " ──────────────────" }),
      ],
    });
  });

  // Hint line: keep the engine's line and its pills, add a risk tally.
  on("ui.render", { component: "PromptHint" }, async ($, e, next) => {
    const { value: p } = await $.state.get(prefsRef);
    if (!normalizePrefs(p).enabled) return next(e);
    const { value: t } = await $.state.get(turnRef);
    return next({ ...e, props: { ...e.props, tail: hintTail(t || EMPTY_TURN) } });
  });

  on("ui.render", { component: "SessionMode" }, async ($, e, next) => {
    const { value: p } = await $.state.get(prefsRef);
    if (!normalizePrefs(p).enabled) return next(e);
    return next({ ...e, props: { ...e.props, modes: [...e.props.modes, "thème aube"] } });
  });

  // Questions: the engine's dialog, untouched, inside an apricot frame.
  on("ui.render", { component: "AskUserQuestion" }, async ($, e, next) => {
    const { value: p } = await $.state.get(prefsRef);
    const original = await next(e);
    if (!normalizePrefs(p).enabled || !original) return original;
    const { Box, Text } = $.ui.resolve(e);
    // No side border: the dialog sizes its rules to the full width and would wrap inside one.
    return Box({
      flexDirection: "column",
      children: [
        Box({
          flexDirection: "row",
          children: [
            Text({ color: C.ink, backgroundColor: C.apricot, bold: true, children: " ✳ CLAUDE DEMANDE " }),
            Text({ color: C.apricot, wrap: "truncate", children: " " + "─".repeat(60) }),
          ],
        }),
        original,
      ],
    });
  });

  // The /skin command's own output row.
  on("ui.render", { component: "CommandOutput", props: { command: "skin" } }, async ($, e, next) => {
    if (e.props.isErrored) return next(e);
    const { Box, Text } = $.ui.resolve(e);
    return Box({
      flexDirection: "row",
      children: [
        Text({ color: C.ink, backgroundColor: C.apricot, bold: true, children: " ✳ THÈME AUBE " }),
        Text({ color: e.surface === "terminal" ? C.ivory : undefined, children: ` ${e.props.text.replace(/^dawn-skin:\s*/, "")}` }),
      ],
    });
  });
}

function normalizePrefs(v) {
  const o = v && typeof v === "object" ? v : {};
  return {
    enabled: typeof o.enabled === "boolean" ? o.enabled : DEFAULT_PREFS.enabled,
    risk: typeof o.risk === "boolean" ? o.risk : DEFAULT_PREFS.risk,
  };
}

function statusLine(prefs) {
  const skin = prefs.enabled ? "activé" : "désactivé (rendu d’origine)";
  const risk = prefs.risk ? "activées" : "désactivées";
  return `thème ${skin} · couleurs de risque ${risk}. Essayez /skin on, /skin off, /skin risk.`;
}

export function riskOf(tool, input) {
  if (EDIT_TOOLS.has(tool)) return "edit";
  if (READ_TOOLS.has(tool)) return "read";
  if (SHELL_TOOLS.has(tool)) {
    const command = input && typeof input.command === "string" ? input.command : "";
    return DESTRUCTIVE.some((re) => re.test(command)) ? "danger" : "bash";
  }
  return "other";
}

function chipRow(Box, Text, kind, original, count) {
  const chip = CHIPS[kind];
  const label = count && count > 1 ? `${chip.label.trimEnd()} ×${count} ` : chip.label;
  // The engine's row opens with a blank margin line; the chip sits beside the header under it.
  return Box({
    flexDirection: "row",
    children: [
      Box({
        flexShrink: 0,
        marginTop: 1,
        children: [Text({ color: chip.fg, backgroundColor: chip.bg, bold: chip.bold, wrap: "truncate", children: label.padEnd(10) })],
      }),
      Box({ flexDirection: "column", flexGrow: 1, flexShrink: 1, children: [original] }),
    ],
  });
}

function spinnerTree(Box, Text, s) {
  const glyph = PULSE[s.frame % PULSE.length];
  const bright = s.frame % 2 === 0;
  const parts = [
    Text({ color: bright ? C.apricot : C.apricotDim, bold: true, children: `${glyph} ` }),
    Text({ color: C.apricot, bold: true, children: `${s.verb}…` }),
    Text({ color: C.ivory, children: ` ${duration(s.seconds * 1000)}` }),
  ];
  if (s.tools > 0) parts.push(Text({ color: C.muted, children: ` · ${plural(s.tools, "outil")}` }));
  if (s.edits > 0) parts.push(Text({ color: C.apricot, children: ` · ${plural(s.edits, "modif")}` }));
  if (s.danger > 0) parts.push(Text({ color: C.paper, backgroundColor: C.brick, bold: true, children: ` ! ${plural(s.danger, "risquée")} ` }));
  return Box({ flexDirection: "row", children: parts });
}

function toolCount(t) {
  return (t.reads || 0) + (t.edits || 0) + (t.bash || 0) + (t.danger || 0) + (t.other || 0);
}

function hintTail(t) {
  const bits = [];
  if (t.reads) bits.push(plural(t.reads, "lecture"));
  if (t.edits) bits.push(plural(t.edits, "modif"));
  if (t.bash) bits.push(`${t.bash} shell`);
  if (t.danger) bits.push(plural(t.danger, "risquée"));
  return bits.length ? `✳ aube · ${bits.join(" · ")}` : "✳ aube";
}

function duration(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m > 0 ? `${m} min ${s} s` : `${s} s`;
}

function plural(n, word) {
  return `${n} ${word}${n > 1 ? "s" : ""}`;
}
