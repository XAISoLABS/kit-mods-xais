#!/usr/bin/env node
// Builds the offline viewer guide from the kit's Markdown guides and creation
// prompts: writes guide-sections.json, catalog.json and VIEWER-GUIDE.html.
// No dependencies. Run from anywhere: node scripts/build-guide.mjs

import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(join(ROOT, file), "utf8");

// ---- sources ------------------------------------------------------------------

const mods = readdirSync(join(ROOT, "guides"))
  .filter((f) => /^\d\d-.+\.md$/.test(f))
  .sort()
  .map((f) => {
    const id = f.slice(3, -3);
    const guide = read(`guides/${f}`);
    // "# 01 · Compagnon du terminal (Terminal Pet)" → "Compagnon du terminal"
    const name = /^# \d\d · (.+?)(?: \([^)]*\))?\s*$/m.exec(guide)?.[1];
    if (!name) throw new Error(`guides/${f}: no "# NN · Name" title`);
    return { id, file: `guides/${f}`, guide, name, prompt: read(`prompts/${f.slice(0, -3)}.txt`).trim() };
  });

const sections = [
  { title: "Commencer ici", file: "START-HERE.md" },
  { title: "Où taper et portées", file: "guides/SETUP-AND-TROUBLESHOOTING.md" },
  { title: "Comment marche un mod", file: "guides/BUILD-YOUR-OWN.md" },
  ...mods.flatMap((m) => [
    { title: m.name, file: m.file, md: m.guide },
    {
      title: `${m.name} · Prompt de création`,
      file: `prompts/${m.file.slice(7, -3)}.txt`,
      md: `# ${m.name} · Prompt de création\n\nCopiez tout ce cahier des charges dans Claude Code, dans un nouveau projet.\n\n${m.prompt}\n`,
    },
  ]),
  { title: "Données et désactivation", file: "guides/DATA-AND-REMOVAL.md" },
].map((s) => ({ ...s, md: s.md ?? read(s.file) }));

// "## 1.1.0 · 25 octobre 2026", the newest entry of the changelog.
const release = /^## (.+)$/m.exec(read("CHANGELOG.md"))?.[1] ?? "";

// ---- catalog ------------------------------------------------------------------

// The blocks under one "##" heading of a guide, down to the next "##".
function part(md, heading) {
  const lines = md.split("\n");
  const start = lines.findIndex((l) => l === `## ${heading}` || l === `### ${heading}`);
  if (start < 0) return [];
  const level = lines[start].indexOf(" ");
  const end = lines.findIndex((l, i) => i > start && /^#+ /.test(l) && l.indexOf(" ") <= level);
  return blocks(lines.slice(start + 1, end < 0 ? undefined : end).join("\n"));
}

const text = (bs) => bs.find((b) => b.type === "p")?.text ?? "";
const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const code = (bs) => bs.find((b) => b.type === "code")?.text.trimEnd() ?? "";

function catalogEntry(m) {
  const intro = blocks(m.guide).find((b) => b.type === "p")?.text ?? "";
  const use = part(m.guide, "L'utiliser dans Claude Code");
  const off = text(part(m.guide, "Le désactiver"));
  const paras = m.prompt.split(/\n\s*\n/);
  const spec = paras.find((p) => p.startsWith("Construis ") && p.includes(" : "));
  const tests = paras.find((p) => p.startsWith("Critères d'acceptation : "));
  return {
    id: m.id,
    name: m.name,
    tag: intro,
    does: text(part(m.guide, "Ce qu'il fait")),
    use: text(use),
    cmd: code(use),
    prompt: code(part(m.guide, "Prompt de démonstration")),
    off: /\/[a-z]+ (?:off|close)\b/.exec(off)?.[0] ?? off.split(/(?<=\.) /)[0],
    nl: text(part(m.guide, "Puis-je le piloter en langage courant ?")),
    limit: text(part(m.guide, "Limites")),
    spec: spec ? capital(spec.slice(spec.indexOf(" : ") + 3)) : "",
    tests: tests ? capital(tests.slice("Critères d'acceptation : ".length)) : "",
  };
}

// ---- Markdown -----------------------------------------------------------------

// The small Markdown subset the guides use: headings, paragraphs, fenced code,
// "-" and "1." lists, bold, inline code and links.
function blocks(md) {
  const out = [];
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("```")) {
      const body = [];
      while (++i < lines.length && !lines[i].startsWith("```")) body.push(lines[i]);
      out.push({ type: "code", text: body.join("\n") + "\n" });
    } else if (/^#{1,3} /.test(line)) {
      out.push({ type: "h", level: line.indexOf(" "), text: line.slice(line.indexOf(" ") + 1).trim() });
    } else if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d/.test(line);
      const items = [];
      for (; i < lines.length && /^(- |\d+\. )/.test(lines[i]); i++) items.push(lines[i].replace(/^(- |\d+\. )/, ""));
      i--;
      out.push({ type: ordered ? "ol" : "ul", items });
    } else if (line.trim()) {
      const para = [line.trim()];
      while (i + 1 < lines.length && lines[i + 1].trim() && !/^(```|#{1,3} |- |\d+\. )/.test(lines[i + 1])) para.push(lines[++i].trim());
      out.push({ type: "p", text: para.join(" ") });
    }
  }
  return out;
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Links in a guide are relative to its folder; the page sits at the kit root.
function href(url, from) {
  if (/^([a-z]+:|#|\/)/i.test(url)) return url;
  return posix.normalize(posix.join(posix.dirname(from), url));
}

function inline(s, from) {
  return esc(s)
    .split(/(`[^`]+`)/)
    .map((part) =>
      part.startsWith("`") && part.endsWith("`") && part.length > 1
        ? `<code>${part.slice(1, -1)}</code>`
        : part
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${esc(href(u.replace(/&amp;/g, "&"), from))}">${t}</a>`),
    )
    .join("");
}

function render(md, from) {
  return blocks(md)
    .map((b) => {
      if (b.type === "h") return `<h${b.level + 1}>${inline(b.text, from)}</h${b.level + 1}>`;
      if (b.type === "code") return `<div class="code"><button type="button" onclick="copyBlock(this)">Copier</button><pre>${esc(b.text)}</pre></div>`;
      if (b.type === "ul" || b.type === "ol") return `<${b.type}>${b.items.map((t) => `<li>${inline(t, from)}</li>`).join("")}</${b.type}>`;
      return `<p>${inline(b.text, from)}</p>`;
    })
    .join("");
}

// ---- page ---------------------------------------------------------------------

// XAIS design system, Aube mode with a Nuit navigation band.
const CSS = `@font-face{font-family:Archivo;src:url(assets/Archivo-wght.woff2) format("woff2");font-weight:100 900}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f4f0eb;color:#071e2b;font:17px/1.75 Archivo,system-ui,sans-serif}nav{position:fixed;left:0;top:0;bottom:0;width:265px;background:#071e2b;color:#f4f0eb;padding:28px 22px;overflow:auto}nav b{display:block;font-weight:400;font-size:23px;line-height:1.2}nav input{margin:24px 0 15px;width:100%;min-height:44px;padding:10px 12px;border:1px solid #47606a;border-radius:4px;background:#102f3c;color:#f4f0eb;font:inherit;font-size:15px}nav input::placeholder{color:#bacbca}nav a{display:block;font-size:13px;line-height:1.4;padding:6px;color:#bacbca;text-decoration:none;transition:color .15s}nav a:hover{color:#ffd18c}main{margin-left:265px;padding:44px;max-width:1190px}header img{display:block;width:100%}article{padding:36px 0 12px;border-top:1px solid #bacbca;scroll-margin-top:20px}h2,h3,h4{font-weight:400;line-height:1.2;letter-spacing:-.3px}h2{font-size:32px;margin:0 0 8px}h3{font-size:23px;margin-top:34px}h4{font-size:18px;font-weight:500;margin-top:26px}p{margin:16px 0}ul,ol{padding-left:24px}li{margin:8px 0}ul{list-style:none;padding-left:0}ul li{padding-left:18px;border-left:3px solid #bacbca}a{color:#102f3c;text-underline-offset:3px}a:hover{color:#47606a}code{background:#e4ece7;padding:2px 5px;font-size:14px}.code{background:#071e2b;color:#f4f0eb;padding:20px 18px;overflow:auto;margin:22px 0}.code pre{white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.7 ui-monospace,Menlo,monospace;margin:12px 0 0}.code button{float:right;min-height:36px;background:#ffd18c;color:#071e2b;border:0;border-radius:4px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer;transition:background .15s}.code button:hover{background:#f4f0eb}:focus-visible{outline:2px solid #13bfa0;outline-offset:2px}article[hidden]{display:none}.note{color:#47606a;font-size:14px}@media(max-width:780px){nav{position:relative;width:100%;max-height:250px}main{margin:0;padding:16px}h2{font-size:26px}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}@media print{nav,button{display:none}main{margin:0}article{break-before:page}}`;

const SCRIPT = `async function copyBlock(b){const s=b.nextElementSibling.textContent;let ok=false;const fallback=()=>{const t=document.createElement('textarea');t.value=s;document.body.append(t);t.select();const result=document.execCommand('copy');t.remove();return result};try{if(location.protocol==='file:'){ok=fallback()}else{await navigator.clipboard.writeText(s);ok=true}}catch{ok=fallback()}b.textContent=ok?'Copié':'Sélectionnez le texte pour le copier';setTimeout(()=>b.textContent='Copier',1800)}const fold=s=>s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();function filter(s){const q=fold(s);document.querySelectorAll('article').forEach(a=>a.hidden=!fold(a.textContent).includes(q))}`;

function page() {
  const nav = sections.map((s, i) => `<a href="#s${i}">${esc(s.title)}</a>`).join("");
  const articles = sections.map((s, i) => `<article id="s${i}">${render(s.md, s.file)}</article>`).join("");
  const note = `${release ? `Publication ${esc(release)} · ` : ""}Lecture hors ligne. Rien sur cette page n’installe de plugin.`;
  return `<!doctype html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Kit de mods XAIS · Guide</title><style>${CSS}</style></head><body><nav><b>Kit de mods XAIS<br>Guide</b><input id="find" type="search" placeholder="Chercher dans le guide" aria-label="Chercher dans le guide" oninput="filter(this.value)">${nav}</nav><main><header><img src="assets/cover.jpg" alt="Kit de mods XAIS : dix mods pour Claude Code, des guides clairs, créez le vôtre"><p class="note">${note}</p></header>${articles}<article><h2>Vérification</h2><p>Voir <a href="VERIFICATION.md">VERIFICATION.md</a> pour les contrôles exacts et les limites restantes.</p></article></main><script>${SCRIPT}</script></body></html>\n`;
}

const json = (v) => JSON.stringify(v, null, 2) + "\n";
writeFileSync(join(ROOT, "guide-sections.json"), json(sections.map((s) => [s.title, s.md])));
writeFileSync(join(ROOT, "catalog.json"), json(mods.map(catalogEntry)));
writeFileSync(join(ROOT, "VIEWER-GUIDE.html"), page());
console.log(`VIEWER-GUIDE.html: ${sections.length} sections, ${mods.length} mods`);
