import React, { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Cpu,
  FileText,
  GitBranch,
  HelpCircle,
  Layers,
  Lightbulb,
  MessageSquare,
  Search,
  Shield,
  Sparkles,
  Terminal,
  X,
  XCircle,
} from "lucide-react";
import {
  ARCHITECTURE_LAYERS,
  ArchNode,
  CORNERSTONE_PIPELINE,
} from "./data/architectureData";
import {
  ADRS,
  ARCH_QUESTIONS,
  USE_CASES,
} from "./data/caseStudiesAndAdrs";
import kb from "./data/knowledgeBase.json";
import { MarkdownRenderer } from "./components/MarkdownRenderer";
import { C4Diagram } from "./components/C4Diagram";

type TabId = "architecture" | "cornerstone" | "casestudies" | "cheatsheets" | "sessions";

interface SessionItem {
  id: string;
  index: string;
  speaker: string;
  title: string;
  tags: string[];
  file: string;
  content: string;
}

interface CheatSheetItem {
  id: string;
  title: string;
  file: string;
  content: string;
}

const sessions = kb.sessions as SessionItem[];
const cheatSheets = kb.cheatSheets as CheatSheetItem[];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("architecture");
  const [query, setQuery] = useState("");
  const [selectedNode, setSelectedNode] = useState<ArchNode | null>(
    ARCHITECTURE_LAYERS[0].nodes[0]
  );
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [selectedCheatId, setSelectedCheatId] = useState<string>(
    cheatSheets[0]?.id || ""
  );
  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    sessions[0]?.id || ""
  );
  const [speakerFilter, setSpeakerFilter] = useState<"All" | "User" | "Assistant">(
    "All"
  );
  const [tagFilter, setTagFilter] = useState<string>("All");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const selectNodeById = (id: string) => {
    for (const layer of ARCHITECTURE_LAYERS) {
      const found = layer.nodes.find((n) => n.id === id);
      if (found) {
        setSelectedNode(found);
        break;
      }
    }
  };

  const quizScore = useMemo(() => {
    return ARCH_QUESTIONS.reduce((acc, q) => {
      return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [selectedAnswers]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    sessions.forEach((s) => s.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, []);

  const filteredSessions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sessions.filter((s) => {
      if (speakerFilter !== "All" && s.speaker !== speakerFilter) return false;
      if (tagFilter !== "All" && !s.tags.includes(tagFilter)) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.content.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, speakerFilter, tagFilter]);

  const activeCheatSheet = useMemo(
    () => cheatSheets.find((c) => c.id === selectedCheatId) || cheatSheets[0],
    [selectedCheatId]
  );

  const activeSession = useMemo(
    () =>
      filteredSessions.find((s) => s.id === selectedSessionId) ||
      filteredSessions[0] ||
      sessions[0],
    [filteredSessions, selectedSessionId]
  );

  const openSessionFromNode = (sessionId: string) => {
    setSelectedSessionId(sessionId);
    setActiveTab("sessions");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 shadow-lg shadow-cyan-500/20">
              <Layers className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
                IBM Cloud & AI Architecture Hub
              </h1>
              <p className="text-xs text-slate-400">
                Phase 1–3 Blueprint • Cornerstone CI/CD • {sessions.length} Sessions •{" "}
                {cheatSheets.length} Master Cheat Sheets
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ModelMesh, VIG, Instana, Argo CD..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-2 pl-9 pr-8 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6">
          {[
            { id: "architecture", label: "Full Architecture", icon: Layers },
            { id: "cornerstone", label: "Cornerstone CI/CD", icon: GitBranch },
            { id: "casestudies", label: "Use Cases, ADRs & Q&A", icon: Lightbulb },
            { id: "cheatsheets", label: `Cheat Sheets (${cheatSheets.length})`, icon: BookOpen },
            { id: "sessions", label: `Sessions (${filteredSessions.length})`, icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabId)}
                className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "border-cyan-400 text-cyan-300"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {/* TAB 1: FULL ARCHITECTURE */}
        {activeTab === "architecture" && (
          <div className="space-y-6">
            <C4Diagram onSelectNodeId={selectNodeById} />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Layered Stack */}
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                      5-Layer Enterprise Stack (Phase 1 → Phase 3)
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Click any component to inspect its mental model, exam triggers, and linked sessions.
                    </p>
                  </div>
                  <span className="hidden rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-300 sm:inline-flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5" /> Interactive
                  </span>
                </div>
              </div>

              {ARCHITECTURE_LAYERS.map((layer) => {
                const matchingNodes = layer.nodes.filter((n) => {
                  if (!query.trim()) return true;
                  const q = query.toLowerCase();
                  return (
                    n.name.toLowerCase().includes(q) ||
                    n.shortRole.toLowerCase().includes(q) ||
                    n.mentalModel.toLowerCase().includes(q) ||
                    n.keyFacts.some((f) => f.toLowerCase().includes(q))
                  );
                });
                if (matchingNodes.length === 0) return null;
                return (
                  <section
                    key={layer.id}
                    className={`rounded-2xl border ${layer.border} bg-gradient-to-br ${layer.bg} p-4 shadow-sm`}
                  >
                    <div className="mb-3">
                      <h3 className={`text-sm font-bold ${layer.accent}`}>
                        {layer.title}
                      </h3>
                      <p className="text-xs text-slate-400">{layer.subtitle}</p>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {matchingNodes.map((node) => {
                        const isSelected = selectedNode?.id === node.id;
                        return (
                          <button
                            key={node.id}
                            onClick={() => setSelectedNode(node)}
                            className={`group rounded-xl border p-3 text-left transition-all ${
                              isSelected
                                ? "border-cyan-400 bg-slate-900/95 ring-1 ring-cyan-400/50 shadow-lg shadow-cyan-500/10"
                                : "border-slate-800/80 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900/80"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-semibold text-white group-hover:text-cyan-200">
                                {node.name}
                              </span>
                              <span className="shrink-0 rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                                {node.badge}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                              {node.shortRole}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>

            {/* Component Inspector */}
            <aside className="lg:col-span-5">
              {selectedNode && (
                <div className="sticky top-32 rounded-2xl border border-slate-800 bg-slate-900/75 p-5 shadow-xl">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-xs font-medium text-cyan-300 border border-cyan-500/30">
                          {selectedNode.phase}
                        </span>
                        <span className="rounded-full bg-slate-800 px-2.5 py-0.5 font-mono text-xs text-slate-300">
                          {selectedNode.badge}
                        </span>
                      </div>
                      <h2 className="mt-2 text-lg font-bold text-white">
                        {selectedNode.name}
                      </h2>
                    </div>
                  </div>

                  <div className="mt-4 space-y-4">
                    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                        <Cpu className="h-3.5 w-3.5" /> Mental Model
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                        {selectedNode.mentalModel}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Architecture & Exam Facts
                      </h4>
                      <ul className="mt-2 space-y-2">
                        {selectedNode.keyFacts.map((fact, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-slate-300"
                          >
                            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                        Quick Exam Triggers
                      </h4>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedNode.examTriggers.map((t, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Linked Conversation Sessions
                      </h4>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedNode.relatedSessions.map((sid) => (
                          <button
                            key={sid}
                            onClick={() => openSessionFromNode(sid)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500 hover:text-cyan-300"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            {sid}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </aside>
            </div>
          </div>
        )}

        {/* TAB: USE CASES, ADRs & ARCHITECTURAL Q&A */}
        {activeTab === "casestudies" && (
          <div className="space-y-8">
            {/* Enterprise Use Cases */}
            <section className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-white">
                  Real-World Enterprise Use Cases
                </h2>
                <p className="text-xs text-slate-400">
                  Production reference patterns combining Phase 1–3 components.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {USE_CASES.map((uc) => (
                  <div
                    key={uc.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                  >
                    <div className="space-y-3">
                      <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                        {uc.industry}
                      </span>
                      <h3 className="text-base font-bold text-white">{uc.title}</h3>
                      <p className="text-xs leading-relaxed text-slate-300">
                        <strong className="text-slate-200">Problem:</strong> {uc.problem}
                      </p>
                      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                          End-to-End Flow
                        </div>
                        <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-xs text-slate-300">
                          {uc.flow.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2 border-t border-slate-800 pt-3">
                      <div className="text-xs text-emerald-300">
                        <strong>Outcome:</strong> {uc.outcome}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {uc.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Architecture Decision Records */}
            <section className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-white">
                  Architecture Decision Records (ADRs)
                </h2>
                <p className="text-xs text-slate-400">
                  Key engineering trade-offs documented in{" "}
                  <code className="text-cyan-300">docs/adr/</code>.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {ADRS.map((adr) => (
                  <div
                    key={adr.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-cyan-300">
                        {adr.id}
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] text-emerald-300 border border-emerald-500/30">
                        {adr.status} • {adr.phase}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white">{adr.title}</h3>
                    <p className="text-xs text-slate-400">
                      <strong className="text-slate-200">Context:</strong> {adr.context}
                    </p>
                    <p className="text-xs text-slate-300">
                      <strong className="text-cyan-300">Decision:</strong> {adr.decision}
                    </p>
                    <ul className="list-disc pl-4 text-xs text-slate-400 space-y-1">
                      {adr.consequences.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Architectural Questions */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                    <HelpCircle className="h-5 w-5 text-cyan-400" />
                    Architectural Scenario Questions
                  </h2>
                  <p className="text-xs text-slate-400">
                    Test your understanding of RHOAI, OpenShift, Observability, VIG, PAM, and Storage.
                  </p>
                </div>
                <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-300">
                  Score: {quizScore} / {ARCH_QUESTIONS.length}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {ARCH_QUESTIONS.map((q, qIdx) => {
                  const chosen = selectedAnswers[q.id];
                  const answered = chosen !== undefined;
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono text-cyan-400">
                          Q{qIdx + 1}
                        </span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                          {q.domain}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-white">
                        {q.question}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isChosen = chosen === optIdx;
                          const isCorrect = optIdx === q.correctIndex;
                          let btnStyle =
                            "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700";
                          if (answered) {
                            if (isCorrect) {
                              btnStyle =
                                "border-emerald-500/60 bg-emerald-500/15 text-emerald-200";
                            } else if (isChosen) {
                              btnStyle =
                                "border-rose-500/60 bg-rose-500/15 text-rose-200";
                            } else {
                              btnStyle =
                                "border-slate-800/60 bg-slate-950/40 text-slate-500";
                            }
                          }
                          return (
                            <button
                              key={optIdx}
                              onClick={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: optIdx,
                                }))
                              }
                              className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-all ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {answered && isCorrect && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                              )}
                              {answered && isChosen && !isCorrect && (
                                <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-xs leading-relaxed text-slate-300">
                          <strong className="text-cyan-300">Why:</strong>{" "}
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: CORNERSTONE CI/CD PIPELINE */}
        {activeTab === "cornerstone" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-violet-950/40 p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-300 border border-cyan-500/30">
                    <Terminal className="h-3.5 w-3.5" /> Phase 3 Continuous Thread
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-white">
                    Cornerstone End-to-End Cloud-Native & LLMOps Pipeline
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">
                    Source → Container → Kubernetes / OpenShift → OpenTelemetry → Instana → SLIs/SLOs → CI/CD → RHOAI LLMOps
                  </p>
                </div>
              </div>
            </div>

            {/* Horizontal / Grid Pipeline Steps */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CORNERSTONE_PIPELINE.map((stage, idx) => {
                const active = selectedStageIdx === idx;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setSelectedStageIdx(idx)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? "border-cyan-400 bg-slate-900 ring-1 ring-cyan-400/50 shadow-lg shadow-cyan-500/10"
                        : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/15 font-mono text-xs font-bold text-cyan-300 border border-cyan-500/30">
                        0{stage.step}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">
                        {stage.tool}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                      {stage.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Stage Detail */}
            {CORNERSTONE_PIPELINE[selectedStageIdx] && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <span className="font-mono text-xs text-cyan-400">
                      STAGE 0{CORNERSTONE_PIPELINE[selectedStageIdx].step}
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      {CORNERSTONE_PIPELINE[selectedStageIdx].title} —{" "}
                      <span className="text-cyan-300">
                        {CORNERSTONE_PIPELINE[selectedStageIdx].tool}
                      </span>
                    </h3>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                    <Shield className="h-4 w-4" />
                    Gate: {CORNERSTONE_PIPELINE[selectedStageIdx].sloOrGate}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {CORNERSTONE_PIPELINE[selectedStageIdx].summary}
                </p>
                <div className="mt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Key Artifacts
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {CORNERSTONE_PIPELINE[selectedStageIdx].artifacts.map((a) => (
                      <code
                        key={a}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-xs text-cyan-300"
                      >
                        {a}
                      </code>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CHEAT SHEETS */}
        {activeTab === "cheatsheets" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <aside className="space-y-2 lg:col-span-4">
              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3 text-xs text-slate-400">
                Extracted from your local `.docx` Master Handbooks & Cram Sheets.
              </div>
              {cheatSheets.map((cs) => {
                const active = activeCheatSheet?.id === cs.id;
                return (
                  <button
                    key={cs.id}
                    onClick={() => setSelectedCheatId(cs.id)}
                    className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                      active
                        ? "border-cyan-400 bg-slate-900 text-white ring-1 ring-cyan-400/40"
                        : "border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <div className="text-sm font-semibold">{cs.title}</div>
                    <div className="mt-1 font-mono text-[11px] text-slate-500">
                      {cs.file}
                    </div>
                  </button>
                );
              })}
            </aside>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 lg:col-span-8">
              {activeCheatSheet ? (
                <MarkdownRenderer
                  content={activeCheatSheet.content}
                  highlight={query}
                />
              ) : (
                <p className="text-sm text-slate-400">No cheat sheets loaded.</p>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: SESSIONS */}
        {activeTab === "sessions" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <aside className="space-y-3 lg:col-span-4">
              <div className="flex flex-wrap gap-2">
                {(["All", "User", "Assistant"] as const).map((sp) => (
                  <button
                    key={sp}
                    onClick={() => setSpeakerFilter(sp)}
                    className={`rounded-lg px-3 py-1 text-xs font-medium border ${
                      speakerFilter === sp
                        ? "border-cyan-400 bg-cyan-500/15 text-cyan-300"
                        : "border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {sp}
                  </button>
                ))}
                <select
                  value={tagFilter}
                  onChange={(e) => setTagFilter(e.target.value)}
                  className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
                >
                  {allTags.map((t) => (
                    <option key={t} value={t}>
                      Tag: {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="max-h-[70vh] space-y-2 overflow-y-auto pr-1">
                {filteredSessions.map((s) => {
                  const active = activeSession?.id === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSessionId(s.id)}
                      className={`w-full rounded-xl border p-3 text-left transition-all ${
                        active
                          ? "border-cyan-400 bg-slate-900 ring-1 ring-cyan-400/40"
                          : "border-slate-800 bg-slate-900/40 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-mono text-cyan-400">#{s.index}</span>
                        <span
                          className={
                            s.speaker === "Assistant"
                              ? "text-violet-300"
                              : "text-emerald-300"
                          }
                        >
                          {s.speaker}
                        </span>
                      </div>
                      <div className="mt-1 text-sm font-semibold text-white">
                        {s.title}
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {s.tags.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 lg:col-span-8">
              {activeSession ? (
                <div>
                  <div className="mb-4 border-b border-slate-800 pb-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-cyan-300">
                        Session #{activeSession.index}
                      </span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                        {activeSession.speaker}
                      </span>
                      <span className="font-mono text-slate-500">
                        {activeSession.file}
                      </span>
                    </div>
                    <h2 className="mt-2 text-xl font-bold text-white">
                      {activeSession.title}
                    </h2>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeSession.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-slate-700 bg-slate-800/70 px-2.5 py-0.5 text-xs text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <MarkdownRenderer
                    content={activeSession.content}
                    highlight={query}
                  />
                </div>
              ) : (
                <p className="text-sm text-slate-400">No matching sessions found.</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
