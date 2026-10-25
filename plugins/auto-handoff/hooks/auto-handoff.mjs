// Auto Handoff: writes a cold-start handoff to <project>/handoff/ before the
// context fills up or compacts, and offers to resume from it next session.

const CWD = { plugin: "auto-handoff", key: "cwd" };
const INTERACTIVE = { plugin: "auto-handoff", key: "isInteractive" };
const FIRED = { plugin: "auto-handoff", key: "fired" };
const BUSY = { plugin: "auto-handoff", key: "busy" };
const LAST = { plugin: "auto-handoff", key: "last" };
const COMPACTED = { plugin: "auto-handoff", key: "compactedAt" };
const OFFER = { plugin: "auto-handoff", key: "offer" };

const DEFAULT_THRESHOLD = 85;

// Why a handoff was skipped, as the person reads it; other reasons come from the host.
const SKIPPED = { "no-cwd": "aucun dossier de travail", busy: "une passation est déjà en cours", error: "erreur d’écriture" };

export const HANDOFF_PROMPT = `Write a cold-start handoff for this session, so a new agent with no access to this conversation can pick up the work exactly where it stands. Do not call any tools. Answer with the document only.

Line 1 must be exactly "LATEST: " followed by one sentence on where the session landed. Then a blank line, then the handoff in markdown with these sections, each as a "##" heading:

## 1. Intention de la session
The goal and what the user actually wanted.
## 2. Les échanges
The meaningful requests, responses and pivots, in order, and why they happened.
## 3. Outils et compétences utilisés
Each material tool or skill used and what it accomplished.
## 4. Recherches, données et sources
Outside information brought in and the findings that shaped decisions. "Aucun" if none.
## 5. Itérations et productions
Versions, generated assets and what changed each pass. "Aucun" if none.
## 6. Décisions arrêtées
Settled decisions and why each was made. List unresolved decisions separately.
## 7. État actuel
What is done, in progress or blocked. Say plainly what was verified (tests run, output seen) and what was not.
## 8. Carte des fichiers
Every file created, changed or important to the work, with its path and what it is for.
## 9. Questions ouvertes et prochaines étapes
Open questions, then the exact next steps in order, with the commands to run where they matter.
## 10. Pour le prochain agent
What to read first and the traps a cold start is likely to hit.

Rules: use only facts from this conversation and mark anything assumed. Include exact paths, commands, branch names, ports and test results when they matter. Never include passwords, API keys, tokens or other secrets. Do not use em dashes. Write the handoff in French.`;

export const RESUME_PROMPT =
  "Lis handoff/LATEST.md, puis le fichier de passation nommé sur sa première ligne (dans handoff/). Résume-moi en quelques lignes où on en est resté, vérifie l’état actuel de tout ce qu’il donne pour fait, puis continue avec les prochaines étapes qu’il liste. Là où il dit qu’une étape attend mon accord, demande au lieu de faire.";

export function register(on, options) {
  const fallbackThreshold = toThreshold(options?.threshold) ?? DEFAULT_THRESHOLD;
  const fallbackEnabled = options?.enabled !== false;

  on("session.start", async ($, e, next) => {
    const result = await next(e);
    await $.command.register({
      name: "autohandoff",
      description: "État de la passation automatique, ou now | resume | threshold <n> | on | off",
      argumentHint: "[now|resume|threshold <n>|on|off]",
    });
    await $.state.set(CWD, e.cwd);
    await $.state.set(INTERACTIVE, e.isInteractive);
    // Offer a handoff from an earlier session only: this hook runs again when
    // the module reloads, and one written since the session began is its own.
    const latest = `${e.cwd}/handoff/LATEST.md`;
    if (await $.fs.exists(latest)) {
      const text = await $.fs.read(latest).catch(() => "");
      const stat = await $.fs.stat(latest).catch(() => undefined);
      const { startedAt } = await $.session.usage();
      const file = firstLine(text);
      const at = stat?.mtimeMs ?? 0;
      const isEarlier = !(startedAt > 0) || at < startedAt;
      if (file && isEarlier) await $.state.set(OFFER, { at, file });
    }
    return result;
  });

  // The offer goes once the first main-thread turn is done.
  on("turn.complete", async ($, e, next) => {
    const result = await next(e);
    if (!e.agentId) {
      const { value: offer = null } = await $.state.get(OFFER);
      if (offer) await $.state.set(OFFER, null);
    }
    return result;
  });

  // Pushed after each main-thread turn: past the threshold, write one handoff
  // in the background; below it again (a compaction), arm for the next crossing.
  on("session.measure", async ($, e, next) => {
    const result = await next(e);
    if (!e.changed.includes("context")) return result;
    const percent = e.context?.percent;
    if (percent === undefined) return result;
    const settings = readSettings(await $.store.get("settings"), fallbackThreshold, fallbackEnabled);
    const { value: fired = false } = await $.state.get(FIRED);
    if (percent < settings.threshold) {
      if (fired) await $.state.set(FIRED, false);
      return result;
    }
    if (fired || !settings.isEnabled) return result;
    const { value: busy = false } = await $.state.get(BUSY);
    if (busy) return result;
    await $.state.set(FIRED, true);
    const { value: cwd = "" } = await $.state.get(CWD);
    const io = {
      fork: (prompt) => $.model.fork({ prompt }),
      read: (path) => $.fs.read(path),
      write: (path, text) => $.fs.write(path, text),
      exists: (path) => $.fs.exists(path),
      now: () => $.clock.now(),
      isBusy: async () => (await $.state.get(BUSY)).value === true,
      setBusy: (v) => $.state.set(BUSY, v),
      setLast: (v) => $.state.set(LAST, v),
      toast: (text) => $.ui.toast(text, { timeoutMs: 6000 }),
      log: (text) => $.ui.log(text),
    };
    const reason = `contexte à ${percent} %, seuil ${settings.threshold} %`;
    $.ui.log(`${reason} : écriture d’une passation en arrière-plan`);
    $.clock.after(0, () => {
      void writeHandoff(io, { cwd, reason }).then(saved => {
        if (!saved.path) return $.state.set(FIRED, false);
      });
    });
    return result;
  });

  // Before a compaction of the main conversation: save a handoff first unless
  // one was already written since the last compaction.
  on("session.compact", async ($, e, next) => {
    if (e.trigger === "precompute" || !!e.agentId) return next(e);
    const settings = readSettings(await $.store.get("settings"), fallbackThreshold, fallbackEnabled);
    const { value: last = null } = await $.state.get(LAST);
    const { value: compactedAt = 0 } = await $.state.get(COMPACTED);
    const { value: busy = false } = await $.state.get(BUSY);
    if (!settings.isEnabled) {
      $.ui.log("compactage sans passation : les passations automatiques sont désactivées");
    } else if (last && last.at > compactedAt) {
      $.ui.log(`${last.path} couvre déjà ce contexte, compactage`);
    } else if (busy) {
      $.ui.log("une passation est déjà en cours d’écriture, compactage");
    } else {
      const { value: cwd = "" } = await $.state.get(CWD);
      const io = {
        fork: (prompt) => $.model.fork({ prompt }),
        read: (path) => $.fs.read(path),
        write: (path, text) => $.fs.write(path, text),
        exists: (path) => $.fs.exists(path),
        now: () => $.clock.now(),
        isBusy: async () => (await $.state.get(BUSY)).value === true,
        setBusy: (v) => $.state.set(BUSY, v),
        setLast: (v) => $.state.set(LAST, v),
        toast: (text) => $.ui.toast(text, { timeoutMs: 6000 }),
        log: (text) => $.ui.log(text),
      };
      $.ui.log(`écriture d’une passation avant le compactage (${e.trigger})`);
      await writeHandoff(io, { cwd, reason: `avant le compactage (${e.trigger})` });
    }
    const result = await next(e);
    if (!result?.skip) {
      await $.state.set(COMPACTED, await $.clock.now());
      await $.state.set(FIRED, false);
    }
    return result;
  });

  on("command.run", { command: "autohandoff" }, async ($, e) => {
    const [verb = "", value = ""] = (e.args ?? "").trim().split(/\s+/);
    const stored = await $.store.get("settings");
    const settings = readSettings(stored, fallbackThreshold, fallbackEnabled);
    const { value: cwd = "" } = await $.state.get(CWD);

    if (verb === "" || verb === "status") {
      const { value: last = null } = await $.state.get(LAST);
      const usage = await $.session.usage();
      const now = await $.clock.now();
      let lastLine = "Aucune passation écrite dans cette session.";
      if (last) {
        lastLine = `Dernière passation : ${last.path}, ${ago(now - last.at)} (${last.reason}).`;
      } else if (cwd && (await $.fs.exists(`${cwd}/handoff/LATEST.md`))) {
        const file = firstLine(await $.fs.read(`${cwd}/handoff/LATEST.md`).catch(() => ""));
        const stat = await $.fs.stat(`${cwd}/handoff/LATEST.md`).catch(() => undefined);
        if (file) lastLine = `Aucune passation dans cette session. La plus récente sur le disque est handoff/${file}, ${ago(now - (stat?.mtimeMs ?? now))}.`;
      }
      return { text: statusText(settings, usage.context?.percent, lastLine) };
    }

    if (verb === "on" || verb === "off") {
      await $.store.set("settings", { ...asObject(stored), isEnabled: verb === "on" });
      return { text: `Passation automatique ${verb === "on" ? "activée" : "désactivée"}.` };
    }

    if (verb === "threshold") {
      const n = toThreshold(value);
      if (n === undefined) return { text: "Usage : /autohandoff threshold <1-99>" };
      await $.store.set("settings", { ...asObject(stored), threshold: n });
      await $.state.set(FIRED, false);
      return { text: `Seuil de la passation automatique réglé à ${n} %.` };
    }

    if (verb === "resume") {
      if (!cwd || !(await $.fs.exists(`${cwd}/handoff/LATEST.md`))) {
        return { text: "Aucun handoff/LATEST.md dans ce dossier, rien à reprendre." };
      }
      const pointer = firstLine(await $.fs.read(`${cwd}/handoff/LATEST.md`).catch(() => ""));
      if (!pointer || pointer.includes("/") || pointer.includes("\\") || !pointer.endsWith(".md") || !(await $.fs.exists(`${cwd}/handoff/${pointer}`))) {
        return { text: "Le dernier fichier de passation est introuvable, ou le pointeur est invalide. Lancez /autohandoff now dans la conversation d’origine et attendez la confirmation d’enregistrement." };
      }
      await $.state.set(OFFER, null);
      // A command.run hook may not submit (the prompt would wait on this very
      // hook), so the prompt goes from a timer once the command has answered.
      $.clock.after(0, () => {
        void $.prompt.submit({ text: RESUME_PROMPT });
      });
      return { text: "Reprise depuis handoff/LATEST.md" };
    }

    if (verb === "now") {
      const { value: busy = false } = await $.state.get(BUSY);
      if (busy) return { text: "Une passation est déjà en cours d’écriture." };
      const { value: isInteractive = false } = await $.state.get(INTERACTIVE);
      const io = {
        fork: (prompt) => $.model.fork({ prompt }),
        read: (path) => $.fs.read(path),
        write: (path, text) => $.fs.write(path, text),
        exists: (path) => $.fs.exists(path),
        now: () => $.clock.now(),
        isBusy: async () => (await $.state.get(BUSY)).value === true,
        setBusy: (v) => $.state.set(BUSY, v),
        setLast: (v) => $.state.set(LAST, v),
        toast: (text) => $.ui.toast(text, { timeoutMs: 6000 }),
        log: (text) => $.ui.log(text),
      };
      if (isInteractive) {
        $.clock.after(0, () => {
          void writeHandoff(io, { cwd, reason: "/autohandoff now" });
        });
        return { text: "Écriture d’une passation en arrière-plan. Une notification signale son enregistrement." };
      }
      const saved = await writeHandoff(io, { cwd, reason: "/autohandoff now" });
      return { text: saved.path ? `Passation enregistrée dans ${saved.path}` : `Aucune passation écrite (${SKIPPED[saved.skipped] ?? saved.skipped}).` };
    }

    return { text: "Usage : /autohandoff [now|resume|threshold <n>|on|off]" };
  });

  // The resume offer, stacked under whatever other mods draw in the band.
  on("ui.render", { component: "AbovePrompt" }, async ($, e, next) => {
    const original = await next(e);
    if (e.props.hasSurvey || e.props.view?.agentId) return original;
    const { value: offer = null } = await $.state.get(OFFER);
    if (!offer) return original;
    const now = await $.clock.now();
    const { Box, Text } = $.ui.resolve(e);
    const mine = Box({
      flexDirection: "row",
      paddingX: 1,
      children: [
        Text({ color: "cyan", bold: true, children: "↺ " }),
        Text({ children: `Passation disponible, écrite ${ago(now - offer.at)}` }),
        Text({ dimColor: true, children: " · " }),
        Text({ bold: true, children: "/autohandoff resume" }),
      ],
    });
    if (!original) return mine;
    return Box({ flexDirection: "column", children: [original, mine] });
  });
}

// Forks the conversation for a handoff, writes it under <cwd>/handoff/, points
// LATEST.md at it and makes sure git ignores the folder. Takes plain functions.
export async function writeHandoff(io, { cwd, reason }) {
  if (!cwd) return { skipped: "no-cwd" };
  if (await io.isBusy()) return { skipped: "busy" };
  await io.setBusy(true);
  try {
    const reply = await io.fork(HANDOFF_PROMPT);
    if (!reply.isAnswered) {
      io.log(`aucune passation écrite : la copie de la conversation a renvoyé ${reply.reason}`);
      io.toast("Passation non enregistrée. Relancez /autohandoff now.");
      return { skipped: reply.reason };
    }
    const { summary, body } = splitReply(reply.text);
    if (!body.trim()) throw new Error("La passation reçue était vide");
    const now = await io.now();
    const dir = `${cwd}/handoff`;
    const stamp = timestamp(now);
    let name = `handoff-${stamp}.md`;
    for (let n = 2; await io.exists(`${dir}/${name}`); n++) name = `handoff-${stamp}-${n}.md`;
    const project = cwd.split("/").filter(Boolean).pop() ?? "project";
    const header = `# Passation, ${project}, ${humanTime(now)}\n\n_Écrite automatiquement par auto-handoff (${reason})._\n\n`;
    await io.write(`${dir}/${name}`, header + body.trim() + "\n");
    await io.write(`${dir}/LATEST.md`, `${name}\n${summary}\n`);
    await updateActiveProject(io, dir, name, summary);
    const gitignore = await ensureIgnored(io, cwd);
    const path = `handoff/${name}`;
    await io.setLast({ path, at: now, reason });
    io.toast(`Passation enregistrée dans ${path}`);
    io.log(`enregistrée : ${path}${gitignore ? `, ${gitignore}` : ""}`);
    return { path, gitignore };
  } catch (err) {
    io.log(`échec de l’écriture de la passation (${err?.message ?? err})`);
    io.toast("Passation non enregistrée. Relancez /autohandoff now.");
    return { skipped: "error" };
  } finally {
    await io.setBusy(false);
  }
}

// The /prime skill reads ACTIVE_PROJECT.md first; keep it in step when it
// names this folder (".") or is missing, and leave a nested pointer alone.
async function updateActiveProject(io, dir, name, summary) {
  const path = `${dir}/ACTIVE_PROJECT.md`;
  if (await io.exists(path)) {
    const text = await io.read(path).catch(() => "");
    if (firstLine(text) !== ".") return;
  }
  await io.write(path, `.\n${name}\n${summary}\n`);
}

// Appends handoff/ to an existing .gitignore that lacks it, or creates one in
// a git repo that has none. Returns what it did, or "" when nothing changed.
export async function ensureIgnored(io, cwd) {
  const path = `${cwd}/.gitignore`;
  if (await io.exists(path)) {
    const text = await io.read(path);
    if (ignoresHandoff(text)) return "";
    const sep = text === "" || text.endsWith("\n") ? "" : "\n";
    await io.write(path, `${text}${sep}handoff/\n`);
    return "handoff/ ajouté au .gitignore";
  }
  if (await io.exists(`${cwd}/.git`)) {
    await io.write(path, "handoff/\n");
    return ".gitignore créé avec handoff/";
  }
  return "";
}

export function ignoresHandoff(text) {
  return text.split(/\r?\n/).some((line) => /^\/?handoff(\/(\*\*?)?)?$/.test(line.trim()));
}

export function splitReply(text) {
  const lines = text.replace(/^\s+/, "").split("\n");
  const m = /^LATEST:\s*(.+)$/.exec(lines[0] ?? "");
  if (m) return { summary: oneLine(m[1]), body: lines.slice(1).join("\n") };
  return { summary: "Passation écrite automatiquement par auto-handoff.", body: text };
}

export function timestamp(ms) {
  const d = new Date(ms);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

function humanTime(ms) {
  const s = timestamp(ms);
  return `${s.slice(0, 10)} ${s.slice(11, 13)}:${s.slice(13, 15)}:${s.slice(15, 17)}`;
}

export function ago(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return "à l’instant";
  const m = Math.round(s / 60);
  if (m < 60) return `il y a ${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `il y a ${h} h`;
  const d = Math.round(h / 24);
  return d === 1 ? "hier" : `il y a ${d} jours`;
}

function statusText(settings, percent, lastLine) {
  const fill = percent === undefined ? "pas encore mesuré" : `${percent} %`;
  return [
    `Passation automatique ${settings.isEnabled ? "activée" : "désactivée"}, seuil ${settings.threshold} %, remplissage du contexte : ${fill}.`,
    lastLine,
    "Commandes : /autohandoff now, resume, threshold <n>, on, off.",
  ].join("\n");
}

function readSettings(stored, fallbackThreshold, fallbackEnabled) {
  const s = asObject(stored);
  return {
    threshold: toThreshold(s.threshold) ?? fallbackThreshold,
    isEnabled: typeof s.isEnabled === "boolean" ? s.isEnabled : fallbackEnabled,
  };
}

function toThreshold(v) {
  const n = typeof v === "number" ? v : Number.parseInt(String(v ?? ""), 10);
  if (!Number.isFinite(n) || n < 1 || n > 99) return undefined;
  return Math.round(n);
}

function asObject(v) {
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}

function firstLine(text) {
  return (text ?? "").split(/\r?\n/)[0].trim();
}

function oneLine(text) {
  return text.replace(/\s+/g, " ").trim();
}
