import { ARCHITECTURE_LAYERS, CORNERSTONE_PIPELINE } from "./architectureData";
import { ADRS, USE_CASES } from "./caseStudiesAndAdrs";
import kb from "./knowledgeBase.json";

export type NodeKind = "root" | "pillar" | "subtopic" | "terminal";

export interface GraphNode {
  id: string;
  label: string;
  shortLabel: string;
  kind: NodeKind;
  parentId: string | null;
  pillarId: string;
  meta: string;
  tags: string[];
  markdown: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
}

interface RawSession {
  id: string;
  index: string;
  speaker: string;
  title: string;
  tags: string[];
  file: string;
  content: string;
}

interface RawCheatSheet {
  id: string;
  title: string;
  file: string;
  content: string;
}

const sessions = kb.sessions as RawSession[];
const cheatSheets = kb.cheatSheets as RawCheatSheet[];

function truncate(s: string, max: number): string {
  return s.length > max ? s.slice(0, max - 1) + "…" : s;
}

export function buildMolecularGraph(): {
  nodes: GraphNode[];
  edges: GraphEdge[];
} {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  const addNode = (n: Omit<GraphNode, "x" | "y">) => {
    nodes.push({ ...n, x: 0, y: 0 });
    if (n.parentId) {
      edges.push({
        id: `${n.parentId}__${n.id}`,
        source: n.parentId,
        target: n.id,
      });
    }
  };

  // 0. Root Index Node
  addNode({
    id: "root",
    label: "INDEX",
    shortLabel: "INDEX",
    kind: "root",
    parentId: null,
    pillarId: "root",
    meta: "IBM CLOUD & AI ARCHITECTURE // PHASE 1–3",
    tags: ["index", "architecture", "phase-1", "phase-2", "phase-3"],
    markdown: `# IBM Cloud & AI Architecture Hub\n\nA structured molecular map of the complete Phase 1–3 learning journey, Cornerstone CI/CD blueprint, Architecture Decision Records (ADRs), and converted Master Cheat Sheets.\n\n- **Core Pillars:** 6 primary architectural domains\n- **Subtopics:** Platform components, ADRs, Use Cases, and Master Cheat Sheets\n- **Terminal Nodes:** Exam triggers, pipeline gates, and chronological sessions`,
  });

  // 1. Five Architecture Layers as Core Pillars
  ARCHITECTURE_LAYERS.forEach((layer) => {
    const pillarId = `pillar-${layer.id}`;
    const shortPillar = layer.title.replace(/^Layer \d+\s*—\s*/, "");
    addNode({
      id: pillarId,
      label: shortPillar,
      shortLabel: truncate(shortPillar, 24),
      kind: "pillar",
      parentId: "root",
      pillarId,
      meta: layer.title.toUpperCase(),
      tags: [layer.id, "pillar"],
      markdown: `# ${layer.title}\n\n${layer.subtitle}\n\n## Included Components\n${layer.nodes
        .map((n) => `- **${n.name}** (${n.badge}): ${n.shortRole}`)
        .join("\n")}`,
    });

    layer.nodes.forEach((node) => {
      const subId = `sub-${node.id}`;
      addNode({
        id: subId,
        label: node.name,
        shortLabel: truncate(node.name, 26),
        kind: "subtopic",
        parentId: pillarId,
        pillarId,
        meta: `${node.phase} // ${node.badge}`,
        tags: [node.phase, node.badge, ...node.examTriggers],
        markdown: `# ${node.name}\n\n> **Mental Model:** ${node.mentalModel}\n\n## Architecture & Exam Facts\n${node.keyFacts
          .map((f) => `- ${f}`)
          .join("\n")}\n\n## Quick Exam Triggers\n${node.examTriggers
          .map((t) => `- \`${t}\``)
          .join("\n")}`,
      });

      // Terminal nodes: Exam Triggers & Linked Sessions
      node.examTriggers.forEach((trig, idx) => {
        addNode({
          id: `term-${node.id}-trig-${idx}`,
          label: trig,
          shortLabel: truncate(trig, 30),
          kind: "terminal",
          parentId: subId,
          pillarId,
          meta: `EXAM TRIGGER // ${node.badge}`,
          tags: [node.badge, "exam-trigger", trig],
          markdown: `# Exam Trigger: ${trig}\n\n**Parent Component:** ${node.name} (${node.phase})\n\n> ${node.mentalModel}\n\n## Supporting Facts\n${node.keyFacts
            .map((f) => `- ${f}`)
            .join("\n")}`,
        });
      });

      node.relatedSessions.slice(0, 2).forEach((sid) => {
        const sess = sessions.find((s) => s.id === sid);
        if (sess) {
          addNode({
            id: `term-${node.id}-sess-${sess.index}`,
            label: `#${sess.index} ${sess.title}`,
            shortLabel: truncate(`#${sess.index} ${sess.title}`, 28),
            kind: "terminal",
            parentId: subId,
            pillarId,
            meta: `SESSION #${sess.index} // ${sess.speaker.toUpperCase()}`,
            tags: sess.tags,
            markdown: `# ${sess.title}\n\n**Speaker:** ${sess.speaker} | **File:** \`${sess.file}\`\n\n${sess.content}`,
          });
        }
      });
    });
  });

  // 2. Sixth Core Pillar: Blueprints, ADRs & Cheat Sheets
  const docsPillarId = "pillar-blueprints-cheats";
  addNode({
    id: docsPillarId,
    label: "ADRs, Use Cases & Cheat Sheets",
    shortLabel: "ADRs & Cheat Sheets",
    kind: "pillar",
    parentId: "root",
    pillarId: docsPillarId,
    meta: "DECISION RECORDS // REFERENCE",
    tags: ["adr", "use-case", "cheat-sheet", "cornerstone"],
    markdown: `# ADRs, Enterprise Use Cases & Master Cheat Sheets\n\nCentralized engineering decision records, Cornerstone CI/CD pipeline stages, production use cases, and converted Phase 1–2 Master Cheat Sheets.`,
  });

  // Subtopic: Cornerstone 8-Stage Pipeline
  const cornerSubId = "sub-cornerstone-pipeline";
  addNode({
    id: cornerSubId,
    label: "Cornerstone 8-Stage Pipeline",
    shortLabel: "Cornerstone Pipeline",
    kind: "subtopic",
    parentId: docsPillarId,
    pillarId: docsPillarId,
    meta: "PHASE 3 // CI/CD & LLMOPS",
    tags: ["cornerstone", "cicd", "gitops"],
    markdown: `# Cornerstone End-to-End Pipeline\n\n${CORNERSTONE_PIPELINE.map(
      (s) => `### 0${s.step}. ${s.title} (${s.tool})\n${s.summary}\n- **Gate:** \`${s.sloOrGate}\``
    ).join("\n\n")}`,
  });

  CORNERSTONE_PIPELINE.forEach((stage) => {
    addNode({
      id: `term-stage-${stage.id}`,
      label: `0${stage.step} ${stage.title}`,
      shortLabel: `0${stage.step} ${stage.title}`,
      kind: "terminal",
      parentId: cornerSubId,
      pillarId: docsPillarId,
      meta: `STAGE 0${stage.step} // ${stage.tool.toUpperCase()}`,
      tags: ["cornerstone", stage.tool],
      markdown: `# Stage 0${stage.step}: ${stage.title}\n\n**Primary Tooling:** ${stage.tool}\n\n${stage.summary}\n\n- **SLO / Quality Gate:** \`${stage.sloOrGate}\`\n- **Artifacts:** ${stage.artifacts
        .map((a) => `\`${a}\``)
        .join(", ")}`,
    });
  });

  // Subtopic: Architecture Decision Records
  const adrSubId = "sub-adrs";
  addNode({
    id: adrSubId,
    label: "Architecture Decision Records",
    shortLabel: "ADRs (001–004)",
    kind: "subtopic",
    parentId: docsPillarId,
    pillarId: docsPillarId,
    meta: "DOCS/ADR // TRADE-OFFS",
    tags: ["adr", "architecture"],
    markdown: `# Architecture Decision Records\n\n${ADRS.map(
      (a) => `### ${a.id}: ${a.title}\n**Context:** ${a.context}\n\n**Decision:** ${a.decision}`
    ).join("\n\n")}`,
  });

  ADRS.forEach((adr) => {
    addNode({
      id: `term-${adr.id}`,
      label: `${adr.id}: ${truncate(adr.title, 26)}`,
      shortLabel: `${adr.id} ${truncate(adr.title, 20)}`,
      kind: "terminal",
      parentId: adrSubId,
      pillarId: docsPillarId,
      meta: `${adr.id} // ${adr.status.toUpperCase()}`,
      tags: ["adr", adr.phase],
      markdown: `# ${adr.id}: ${adr.title}\n\n**Status:** ${adr.status} | **Phase:** ${adr.phase}\n\n## Context\n${adr.context}\n\n## Decision\n${adr.decision}\n\n## Consequences\n${adr.consequences
        .map((c) => `- ${c}`)
        .join("\n")}`,
    });
  });

  // Subtopic: Enterprise Use Cases
  const ucSubId = "sub-use-cases";
  addNode({
    id: ucSubId,
    label: "Enterprise Use Cases",
    shortLabel: "Enterprise Use Cases",
    kind: "subtopic",
    parentId: docsPillarId,
    pillarId: docsPillarId,
    meta: "REFERENCE PATTERNS",
    tags: ["use-case", "enterprise"],
    markdown: `# Enterprise Reference Use Cases\n\n${USE_CASES.map(
      (u) => `### ${u.title}\n**Industry:** ${u.industry}\n\n${u.problem}`
    ).join("\n\n")}`,
  });

  USE_CASES.forEach((uc) => {
    addNode({
      id: `term-${uc.id}`,
      label: uc.title,
      shortLabel: truncate(uc.title, 28),
      kind: "terminal",
      parentId: ucSubId,
      pillarId: docsPillarId,
      meta: `USE CASE // ${uc.industry.toUpperCase()}`,
      tags: ["use-case", ...uc.stack],
      markdown: `# ${uc.title}\n\n**Industry:** ${uc.industry}\n\n## Problem\n${uc.problem}\n\n## Architecture Pattern\n${uc.architecturePattern}\n\n## End-to-End Flow\n${uc.flow
        .map((f, i) => `${i + 1}. ${f}`)
        .join("\n")}\n\n## Outcome\n${uc.outcome}`,
    });
  });

  // Subtopic: Master Cheat Sheets
  const csSubId = "sub-cheat-sheets";
  addNode({
    id: csSubId,
    label: "Master Cheat Sheets",
    shortLabel: "Master Cheat Sheets",
    kind: "subtopic",
    parentId: docsPillarId,
    pillarId: docsPillarId,
    meta: "4 CONVERTED HANDBOOKS",
    tags: ["cheat-sheet", "cram", "handbook"],
    markdown: `# Master Cheat Sheets & Question Bank\n\n${cheatSheets
      .map((c) => `- **${c.title}** (\`${c.file}\`)`)
      .join("\n")}`,
  });

  cheatSheets.forEach((cs) => {
    addNode({
      id: `term-${cs.id}`,
      label: cs.title,
      shortLabel: truncate(cs.title, 28),
      kind: "terminal",
      parentId: csSubId,
      pillarId: docsPillarId,
      meta: `CHEAT SHEET // ${cs.file}`,
      tags: ["cheat-sheet", cs.id],
      markdown: cs.content,
    });
  });

  // --- Deterministic Radial Layout + Collision Repulsion ---
  const nodeMap = new Map<string, GraphNode>();
  nodes.forEach((n) => nodeMap.set(n.id, n));

  const childrenOf = new Map<string, GraphNode[]>();
  nodes.forEach((n) => {
    if (n.parentId) {
      const list = childrenOf.get(n.parentId) || [];
      list.push(n);
      childrenOf.set(n.parentId, list);
    }
  });

  const pillars = childrenOf.get("root") || [];
  const pillarRadius = 310;
  const subRadius = 210;
  const termRadius = 125;

  pillars.forEach((p, pIdx) => {
    const pAngle = (pIdx / pillars.length) * Math.PI * 2 - Math.PI / 2;
    p.x = Math.cos(pAngle) * pillarRadius;
    p.y = Math.sin(pAngle) * pillarRadius;

    const subs = childrenOf.get(p.id) || [];
    const subSpread = Math.min(Math.PI * 0.9, Math.max(0.45, subs.length * 0.34));
    subs.forEach((s, sIdx) => {
      const offset =
        subs.length === 1
          ? 0
          : ((sIdx / (subs.length - 1)) - 0.5) * subSpread;
      const sAngle = pAngle + offset;
      s.x = p.x + Math.cos(sAngle) * subRadius;
      s.y = p.y + Math.sin(sAngle) * subRadius;

      const terms = childrenOf.get(s.id) || [];
      const termSpread = Math.min(Math.PI * 0.95, Math.max(0.4, terms.length * 0.28));
      terms.forEach((t, tIdx) => {
        const tOffset =
          terms.length === 1
            ? 0
            : ((tIdx / (terms.length - 1)) - 0.5) * termSpread;
        const tAngle = sAngle + tOffset;
        t.x = s.x + Math.cos(tAngle) * termRadius;
        t.y = s.y + Math.sin(tAngle) * termRadius;
      });
    });
  });

  // Gentle repulsion pass to prevent label overlap
  for (let iter = 0; iter < 45; iter++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        if (a.kind === "root" || b.kind === "root") continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.01;
        const minDist =
          a.kind === "terminal" && b.kind === "terminal"
            ? 56
            : a.kind === "pillar" || b.kind === "pillar"
            ? 110
            : 80;
        if (dist < minDist) {
          const push = ((minDist - dist) / dist) * 0.35;
          const px = dx * push;
          const py = dy * push;
          if (a.kind !== "pillar") {
            a.x -= px;
            a.y -= py;
          }
          if (b.kind !== "pillar") {
            b.x += px;
            b.y += py;
          }
        }
      }
    }
  }

  return { nodes, edges };
}
