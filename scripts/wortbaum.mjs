// Zeichnet den Wortbaum der App: eine SVG je Seite in src/images/baum-<name>.svg.
// Ein Baum, ein Datensatz je Seite: welche Teile zu sehen sind und welche auf der Seite neu wachsen.
// Aufruf: node scripts/wortbaum.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const W = 640;
const H = 620;
const ROOT_Y = 436;

// Wortart: Farbe und Form, nie nur Farbe.
const CLASS = {
  verb: { fill: "#d6edca", stroke: "#2e6b2e", shape: "ellipse", name: "Verb: rund" },
  noun: { fill: "#f6d2c5", stroke: "#8c3a1e", shape: "rect", name: "Substantiv: eckig" },
  adj: { fill: "#f4e4ad", stroke: "#7a5f0c", shape: "round", name: "Adjektiv: abgerundet" },
  plain: { fill: "#e3efd9", stroke: "#4c7a3c", shape: "ellipse", name: "" },
};

// Die Blätter: id, Wort, Wortart, Lage, Ast (von welchem Stammpunkt aus).
const LEAVES = [
  { id: "capere", word: "capere", cls: "verb", x: 200, y: 62, from: [200, 230] },
  { id: "accipere", word: "ac-cipere", cls: "verb", x: 78, y: 118, from: [195, 250] },
  { id: "recipere", word: "re-cipere", cls: "verb", x: 70, y: 178, from: [195, 262] },
  { id: "incipere", word: "in-cipere", cls: "verb", x: 92, y: 236, from: [195, 272] },
  { id: "captivus", word: "capt-īvus", cls: "adj", x: 316, y: 118, from: [205, 250] },
  { id: "captivitas", word: "captīv-itās", cls: "noun", x: 322, y: 178, from: [205, 262] },
  { id: "captio", word: "capt-iō", cls: "noun", x: 304, y: 236, from: [205, 272] },
  { id: "ducere", word: "dūcere", cls: "verb", x: 520, y: 150, from: [520, 268] },
  { id: "educere", word: "ē-dūcere", cls: "verb", x: 436, y: 40, from: [516, 272] },
  { id: "adducere", word: "ad-dūcere", cls: "verb", x: 572, y: 96, from: [524, 272] },
  { id: "dux", word: "dux", cls: "noun", x: 452, y: 250, from: [512, 300] },
  { id: "ductor", word: "duct-or", cls: "noun", x: 578, y: 250, from: [528, 300] },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function leaf(l, { hi, classes }) {
  const c = classes ? CLASS[l.cls] : CLASS.plain;
  const w = Math.max(60, l.word.length * 13 + 22);
  const h = 44;
  const op = hi ? 1 : 0.35;
  const sw = hi ? 2.5 : 1.5;
  const branch = `<path d="M${l.from[0]} ${l.from[1]} Q${(l.from[0] + l.x) / 2} ${l.y + 40} ${l.x} ${l.y + h / 2}" stroke="#7a5230" stroke-width="5" fill="none" opacity="${op}"/>`;
  let shape;
  if (c.shape === "ellipse")
    shape = `<ellipse cx="${l.x}" cy="${l.y}" rx="${w / 2}" ry="${h / 2}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="${sw}"/>`;
  else
    shape = `<rect x="${l.x - w / 2}" y="${l.y - h / 2}" width="${w}" height="${h}" rx="${c.shape === "round" ? 14 : 2}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="${sw}"/>`;
  const text = `<text x="${l.x}" y="${l.y + 6}" text-anchor="middle" font-style="italic"${hi ? ' font-weight="bold"' : ""}>${esc(l.word)}</text>`;
  return { branch, body: `<g opacity="${op}">${shape}${text}</g>` };
}

function tree(page) {
  const show = new Set(page.show);
  const hi = new Set(page.hi);
  const branches = [];
  const bodies = [];
  for (const base of LEAVES) {
    if (!show.has(base.id)) continue;
    const l = { ...base, ...page.move?.[base.id] };
    if (!(page.split ?? []).includes(l.id)) l.word = l.word.replace("-", "");
    const r = leaf(l, { hi: hi.has(l.id), classes: page.classes });
    branches.push(r.branch);
    bodies.push(r.body);
  }
  const rootHi = hi.has("root");
  const rootOp = rootHi ? 1 : 0.6;
  const parts = [];
  parts.push(`<rect width="${W}" height="${H}" fill="#fbfaf4"/>`);
  parts.push(`<path d="M0 378 H${W}" stroke="#b7a98a" stroke-width="2"/>`);
  // Hauptbaum capere
  parts.push(
    `<g opacity="${rootOp}"><path d="M200 378 q-40 22 -86 30 M200 378 q40 22 86 30 M200 378 v34" stroke="#7a5230" stroke-width="7" fill="none"/>` +
      `<text x="200" y="${ROOT_Y}" text-anchor="middle"${rootHi ? ' font-weight="bold"' : ""}>${esc(page.rootLabel ?? "cap- · cēp- · capt-")}</text></g>`,
  );
  if (page.sound)
    parts.push(
      `<g stroke="#2a5d8f" stroke-width="3" fill="none"><path d="M262 392 q10 -14 0 -28"/><path d="M276 398 q16 -20 0 -40"/><path d="M138 392 q-10 -14 0 -28"/><path d="M124 398 q-16 -20 0 -40"/></g>`,
    );
  parts.push(
    `<rect x="186" y="${page.trunkTop ?? 222}" width="28" height="${378 - (page.trunkTop ?? 222)}" fill="#7a5230" rx="4"/>`,
  );
  if (page.sapling) {
    const sOp = hi.has("sapling-root") ? 1 : 0.6;
    parts.push(
      `<g opacity="${sOp}"><path d="M520 378 q-24 18 -54 24 M520 378 q24 18 54 24" stroke="#7a5230" stroke-width="5" fill="none"/>` +
        `<text x="520" y="${ROOT_Y}" text-anchor="middle"${hi.has("sapling-root") ? ' font-weight="bold"' : ""}>dūc- · duc- · duct-</text></g>`,
    );
    parts.push(`<rect x="510" y="262" width="20" height="116" fill="#7a5230" rx="3"/>`);
  }
  parts.push(...branches, ...bodies);
  for (const lab of page.labels ?? [])
    parts.push(
      `<text x="${lab.x}" y="${lab.y}" text-anchor="middle" fill="#3b3b3b"${lab.size ? ` font-size="${lab.size}"` : ""}${lab.bold ? ' font-weight="bold"' : ""}>${esc(lab.text)}</text>`,
    );
  if (page.classes) {
    const spots = [
      [14, 474],
      [14, 504],
      [14, 534],
    ];
    parts.push(`<g font-size="22">`);
    ["verb", "noun", "adj"].forEach((k, i) => {
      const c = CLASS[k];
      const [x, y] = spots[i];
      const shape =
        c.shape === "ellipse"
          ? `<ellipse cx="${x + 16}" cy="${y}" rx="16" ry="10" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.5"/>`
          : `<rect x="${x}" y="${y - 10}" width="32" height="20" rx="${c.shape === "round" ? 8 : 1}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.5"/>`;
      parts.push(`${shape}<text x="${x + 40}" y="${y + 7}">${c.name}</text>`);
    });
    parts.push(`</g>`);
  }
  const dim = page.show.some((id) => !hi.has(id));
  if (dim)
    parts.push(
      `<g font-size="22"><rect x="14" y="${page.classes ? 554 : 464}" width="32" height="20" rx="4" fill="#e3efd9" stroke="#4c7a3c" opacity="0.35"/><text x="54" y="${page.classes ? 571 : 481}">${esc(page.dimNote ?? "blass: schon da · kräftig: neu")}</text></g>`,
    );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${page.viewBox ?? `0 0 ${W} ${H}`}" font-family="system-ui, sans-serif" font-size="24" fill="#1f1f1f" role="img">\n<title>${esc(page.title)}</title>\n${parts.join("\n")}\n</svg>\n`;
}

const ALL_CAP = ["capere", "accipere", "recipere", "incipere", "captivus", "captivitas", "captio"];
const ALL_DUC = ["ducere", "educere", "adducere", "dux", "ductor"];

const PAGES = {
  aussprache: {
    title: "Der Wortbaum: Die Wurzel klingt",
    show: ["capere"],
    hi: ["root", "capere"],
    sound: true,
    trunkTop: 300,
    move: { capere: { y: 262, from: [200, 300] } },
    viewBox: "40 220 420 230",
    labels: [{ x: 345, y: 270, text: "KA-pe-re", bold: true }],
  },
  "vokabeln-lernen": {
    title: "Der Wortbaum: die ersten Blätter",
    show: ["capere", "dux"],
    hi: ["capere", "dux"],
    sapling: true,
  },
  wortarten: {
    title: "Der Wortbaum: Die Blätter bekommen ihre Farbe",
    show: ["capere", "captivus", "captivitas", "ducere", "dux"],
    hi: ["capere", "captivus", "captivitas", "ducere", "dux"],
    classes: true,
    sapling: true,
  },
  "wortfamilien-und-sachfelder": {
    title: "Der Wortbaum: zwei Wortfamilien",
    show: ["capere", "captivus", "captivitas", "ducere", "dux", "ductor"],
    hi: ["root", "sapling-root", "capere", "captivus", "captivitas", "ducere", "dux", "ductor"],
    classes: true,
    sapling: true,
    labels: [
      { x: 200, y: 22, text: "Familie capere", bold: true },
      { x: 520, y: 50, text: "Familie dūcere", bold: true },
    ],
  },
  lautgesetze: {
    title: "Der Wortbaum: Der Klang der Wurzel ändert sich",
    show: ["capere", "accipere", "captivus", "captivitas", "ducere", "dux", "ductor"],
    hi: ["root", "accipere"],
    rootLabel: "cap- → cip- (ac-cipere)",
    split: ["accipere"],
    classes: true,
    sapling: true,
    labels: [{ x: 96, y: 78, text: "ad + capere", bold: true }],
  },
  "kapitel-1": {
    title: "Der Wortbaum nach Kapitel 1",
    rootLabel: "cap- · cēp- · capt- · cip-",
    show: ["capere", "accipere", "captivus", "captivitas", "ducere", "dux", "ductor"],
    hi: ["root", "sapling-root", "capere", "accipere", "captivus", "captivitas", "ducere", "dux", "ductor"],
    split: ["accipere"],
    classes: true,
    sapling: true,
  },
  praefixe: {
    title: "Der Wortbaum: Zweige mit Präfixen",
    show: [...ALL_CAP.filter((x) => x !== "captio"), ...ALL_DUC],
    hi: ["accipere", "recipere", "incipere", "educere", "adducere"],
    split: ["accipere", "recipere", "incipere", "educere", "adducere"],
    classes: true,
    sapling: true,
    labels: [
      { x: 80, y: 78, text: "Präfixe", bold: true },
      { x: 585, y: 24, text: "Präfixe", bold: true },
    ],
  },
  "bedeutung-im-kontext": {
    title: "Der Wortbaum: Ein Blatt, viele Bedeutungen",
    show: [...ALL_CAP.filter((x) => x !== "captio"), "ducere", "dux", "ductor"],
    hi: ["capere"],
    split: ["accipere", "recipere", "incipere", "educere", "adducere"],
    classes: true,
    sapling: true,
    labels: [{ x: 300, y: 26, text: "fassen · nehmen · fangen · erobern", bold: true, size: 28 }],
    dimNote: "blass: schon da · kräftig: das Blatt dieser Seite",
  },
  "kapitel-2": {
    title: "Der Wortbaum nach Kapitel 2",
    rootLabel: "cap- · cēp- · capt- · cip- · cept-",
    show: [...ALL_CAP.filter((x) => x !== "captio"), ...ALL_DUC],
    hi: ["root", "sapling-root", ...ALL_CAP, ...ALL_DUC],
    split: ["accipere", "recipere", "incipere", "educere", "adducere"],
    classes: true,
    sapling: true,
  },
  suffixe: {
    title: "Der Wortbaum: Zweige mit Suffixen",
    show: [...ALL_CAP, ...ALL_DUC],
    hi: ["captivus", "captivitas", "captio", "ductor"],
    split: [...ALL_CAP, ...ALL_DUC],
    classes: true,
    sapling: true,
    labels: [{ x: 322, y: 78, text: "Suffixe", bold: true }],
  },
  ganz: {
    title: "Der ganze Wortbaum",
    split: [...ALL_CAP, ...ALL_DUC],
    show: [...ALL_CAP, ...ALL_DUC],
    hi: ["root", "sapling-root", ...ALL_CAP, ...ALL_DUC],
    classes: true,
    sapling: true,
  },
};

mkdirSync(new URL("../src/images/", import.meta.url), { recursive: true });
for (const [name, page] of Object.entries(PAGES)) {
  writeFileSync(new URL(`../src/images/baum-${name}.svg`, import.meta.url), tree(page));
}
console.log(`wortbaum: ${Object.keys(PAGES).length} Bilder in src/images/`);
