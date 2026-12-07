import React, { useEffect, useMemo, useRef, useState } from "react";
import { buildMolecularGraph, GraphNode } from "./data/molecularGraph";
import { MarkdownRenderer } from "./components/MarkdownRenderer";

const ACCENT = "#0055FF";

export default function App() {
  const { nodes, edges } = useMemo(() => buildMolecularGraph(), []);
  const nodeMap = useMemo(() => {
    const m = new Map<string, GraphNode>();
    nodes.forEach((n) => m.set(n.id, n));
    return m;
  }, [nodes]);

  const adjacency = useMemo(() => {
    const adj = new Map<string, Set<string>>();
    nodes.forEach((n) => adj.set(n.id, new Set()));
    edges.forEach((e) => {
      adj.get(e.source)?.add(e.target);
      adj.get(e.target)?.add(e.source);
    });
    return adj;
  }, [nodes, edges]);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  // Pan & Zoom state (world origin centered in viewport)
  const containerRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ x: 0, y: 0, scale: 0.78 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, vx: 0, vy: 0, moved: false });

  // Center initial view
  const resetView = () => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) {
      setView({ x: 500, y: 380, scale: 0.72 });
      return;
    }
    setView({
      x: rect.width / 2,
      y: rect.height / 2,
      scale: Math.min(0.85, Math.max(0.48, Math.min(rect.width, rect.height) / 1150)),
    });
  };

  useEffect(() => {
    resetView();
  }, []);

  // Cmd/Ctrl + K search shortcut & Escape to close drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === "Escape") {
        if (document.activeElement === searchRef.current) {
          setSearch("");
          searchRef.current?.blur();
        } else {
          setSelectedNodeId(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Search matching
  const normalizedQuery = search.trim().toLowerCase();
  const matchingIds = useMemo(() => {
    if (!normalizedQuery) return null;
    const set = new Set<string>();
    nodes.forEach((n) => {
      if (
        n.label.toLowerCase().includes(normalizedQuery) ||
        n.meta.toLowerCase().includes(normalizedQuery) ||
        n.tags.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
        n.markdown.toLowerCase().includes(normalizedQuery)
      ) {
        set.add(n.id);
      }
    });
    return set;
  }, [nodes, normalizedQuery]);

  // Dynamic breadcrumb trail for selected node
  const breadcrumbs = useMemo(() => {
    if (!selectedNodeId) return [nodeMap.get("root")!].filter(Boolean);
    const trail: GraphNode[] = [];
    let curr: GraphNode | undefined = nodeMap.get(selectedNodeId);
    while (curr) {
      trail.unshift(curr);
      curr = curr.parentId ? nodeMap.get(curr.parentId) : undefined;
    }
    return trail;
  }, [selectedNodeId, nodeMap]);

  const selectedNode = selectedNodeId ? nodeMap.get(selectedNodeId) || null : null;

  // Focus mode sets
  const focusId = hoveredNodeId || selectedNodeId;
  const focusedNeighbors = focusId ? adjacency.get(focusId) : null;

  // Zoom helpers
  const zoomBy = (factor: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    const cx = rect ? rect.width / 2 : 400;
    const cy = rect ? rect.height / 2 : 300;
    setView((prev) => {
      const nextScale = Math.min(2.4, Math.max(0.28, prev.scale * factor));
      const ratio = nextScale / prev.scale;
      return {
        scale: nextScale,
        x: cx - (cx - prev.x) * ratio,
        y: cy - (cy - prev.y) * ratio,
      };
    });
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.1 : 0.9;
    setView((prev) => {
      const nextScale = Math.min(2.4, Math.max(0.28, prev.scale * factor));
      const ratio = nextScale / prev.scale;
      return {
        scale: nextScale,
        x: mx - (mx - prev.x) * ratio,
        y: my - (my - prev.y) * ratio,
      };
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      vx: view.x,
      vy: view.y,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragStart.current.moved = true;
    }
    setView((prev) => ({
      ...prev,
      x: dragStart.current.vx + dx,
      y: dragStart.current.vy + dy,
    }));
  };

  const handleMouseUp = () => {
    setDragging(false);
  };

  const selectAndCenter = (node: GraphNode) => {
    setSelectedNodeId(node.id);
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const targetCenterX = (rect.width - (rect.width > 900 ? 480 : 0)) / 2;
    const targetCenterY = rect.height / 2;
    setView((prev) => ({
      ...prev,
      x: targetCenterX - node.x * prev.scale,
      y: targetCenterY - node.y * prev.scale,
    }));
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-white text-[#111111]">
      {/* Top 48px Utility Bar */}
      <header className="z-20 flex h-12 shrink-0 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4">
        <div className="flex min-w-0 items-center gap-4">
          <button
            onClick={() => {
              setSelectedNodeId(null);
              resetView();
            }}
            className="shrink-0 font-mono text-xs font-semibold tracking-tight text-[#111111] hover:text-[#0055FF]"
          >
            IBM_ARCH_HUB
          </button>

          <span className="h-4 w-px bg-[#E2E8F0]" />

          {/* Dynamic Breadcrumb Trail */}
          <nav
            aria-label="Breadcrumb"
            className="hidden min-w-0 items-center gap-1.5 overflow-hidden font-mono text-[11px] text-[#64748B] md:flex"
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.id}>
                  {idx > 0 && <span className="text-[#CBD5E1]">/</span>}
                  <button
                    onClick={() => {
                      if (crumb.id === "root") {
                        setSelectedNodeId(null);
                        resetView();
                      } else {
                        selectAndCenter(crumb);
                      }
                    }}
                    className={`truncate max-w-[180px] transition-colors ${
                      isLast
                        ? "font-semibold text-[#0055FF]"
                        : "hover:text-[#111111]"
                    }`}
                  >
                    {crumb.shortLabel.toUpperCase()}
                  </button>
                </React.Fragment>
              );
            })}
          </nav>
        </div>

        {/* Search Input (Cmd/Ctrl + K) */}
        <div className="relative flex items-center">
          <input
            ref={searchRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter nodes (Ctrl+K)"
            className="h-7 w-48 border border-[#E2E8F0] bg-white px-2.5 pr-12 font-mono text-xs text-[#111111] placeholder-[#64748B] focus:border-[#0055FF] focus:outline-none sm:w-64"
          />
          {search ? (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2 font-mono text-[10px] text-[#64748B] hover:text-[#111111]"
            >
              ESC
            </button>
          ) : (
            <span className="pointer-events-none absolute right-2 font-mono text-[10px] text-[#64748B]">
              ⌘K
            </span>
          )}
        </div>
      </header>

      {/* Main Workspace: Interactive Molecular Canvas + Slide-Over Drawer */}
      <div className="relative flex-1 overflow-hidden">
        <div
          ref={containerRef}
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className={`h-full w-full select-none bg-white ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <svg className="h-full w-full">
            <g transform={`translate(${view.x}, ${view.y}) scale(${view.scale})`}>
              {/* Chemical Bonds (Edges) */}
              {edges.map((edge) => {
                const s = nodeMap.get(edge.source);
                const t = nodeMap.get(edge.target);
                if (!s || !t) return null;

                const isFocusEdge =
                  focusId !== null &&
                  (edge.source === focusId || edge.target === focusId);

                const isSearchDimmed =
                  matchingIds !== null &&
                  !matchingIds.has(edge.source) &&
                  !matchingIds.has(edge.target);

                let stroke = "#CBD5E1";
                let strokeWidth = 1;
                let opacity = 1;

                if (isSearchDimmed) {
                  opacity = 0.2;
                } else if (focusId !== null) {
                  if (isFocusEdge) {
                    stroke = ACCENT;
                    strokeWidth = 1.5;
                    opacity = 1;
                  } else {
                    opacity = 0.3;
                  }
                }

                return (
                  <line
                    key={edge.id}
                    x1={s.x}
                    y1={s.y}
                    x2={t.x}
                    y2={t.y}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    opacity={opacity}
                  />
                );
              })}

              {/* Molecular Nodes */}
              {nodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isHovered = hoveredNodeId === node.id;
                const isNeighbor = focusedNeighbors?.has(node.id) ?? false;
                const isMatch = matchingIds?.has(node.id) ?? false;

                let opacity = 1;
                if (matchingIds !== null) {
                  opacity = isMatch || isSelected ? 1 : 0.22;
                } else if (focusId !== null) {
                  opacity = isSelected || isHovered || isNeighbor ? 1 : 0.3;
                }

                const activeStroke =
                  isSelected || isHovered || isMatch ? ACCENT : "#111111";

                const handleClick = (e: React.MouseEvent) => {
                  e.stopPropagation();
                  if (dragStart.current.moved) return;
                  if (node.kind === "root") {
                    setSelectedNodeId("root");
                  } else {
                    setSelectedNodeId(node.id);
                  }
                };

                if (node.kind === "root" || node.kind === "pillar") {
                  const r = node.kind === "root" ? 28 : 40;
                  const words = node.shortLabel.split(" ");
                  const mid = Math.ceil(words.length / 2);
                  const line1 = words.slice(0, mid).join(" ");
                  const line2 = words.slice(mid).join(" ");

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      opacity={opacity}
                      onMouseEnter={() => setHoveredNodeId(node.id)}
                      onMouseLeave={() => setHoveredNodeId(null)}
                      onClick={handleClick}
                      className="cursor-pointer"
                    >
                      <circle
                        r={r}
                        fill="#FFFFFF"
                        stroke={activeStroke}
                        strokeWidth={isHovered || isSelected ? 2.2 : 1.5}
                      />
                      <text
                        textAnchor="middle"
                        y={line2 ? -2 : 3}
                        fill={isSelected || isMatch ? ACCENT : "#111111"}
                        fontSize={node.kind === "root" ? 10 : 9.5}
                        fontWeight={700}
                        fontFamily="Inter, sans-serif"
                      >
                        {line1}
                      </text>
                      {line2 && (
                        <text
                          textAnchor="middle"
                          y={10}
                          fill={isSelected || isMatch ? ACCENT : "#111111"}
                          fontSize={9.5}
                          fontWeight={700}
                          fontFamily="Inter, sans-serif"
                        >
                          {line2}
                        </text>
                      )}
                    </g>
                  );
                }

                if (node.kind === "subtopic") {
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      opacity={opacity}
                      onMouseEnter={() => setHoveredNodeId(node.id)}
                      onMouseLeave={() => setHoveredNodeId(null)}
                      onClick={handleClick}
                      className="cursor-pointer"
                    >
                      <circle
                        r={13}
                        fill="#FFFFFF"
                        stroke={activeStroke}
                        strokeWidth={isHovered || isSelected ? 1.8 : 1}
                      />
                      <text
                        x={18}
                        y={3}
                        fill={isSelected || isMatch ? ACCENT : "#111111"}
                        fontSize={10}
                        fontWeight={600}
                        fontFamily="Inter, sans-serif"
                      >
                        {node.shortLabel}
                      </text>
                    </g>
                  );
                }

                // Terminal node: small solid dot (7px diameter) + floating right-aligned text label
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    opacity={opacity}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    onClick={handleClick}
                    className="cursor-pointer"
                  >
                    <circle
                      r={isHovered || isSelected ? 4.5 : 3.5}
                      fill={isSelected || isHovered || isMatch ? ACCENT : "#111111"}
                    />
                    <text
                      x={9}
                      y={3}
                      fill={isSelected || isMatch ? ACCENT : "#64748B"}
                      fontSize={9}
                      fontWeight={isSelected || isHovered ? 600 : 400}
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.shortLabel}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Bottom-Left Minimal [ + | - | Reset ] Control Pill */}
        <div className="fixed bottom-4 left-4 z-10 flex items-center border border-[#E2E8F0] bg-white font-mono text-xs text-[#111111]">
          <button
            onClick={() => zoomBy(1.2)}
            className="px-3 py-1.5 hover:bg-[#F8FAFC] hover:text-[#0055FF]"
            aria-label="Zoom in"
          >
            +
          </button>
          <span className="h-4 w-px bg-[#E2E8F0]" />
          <button
            onClick={() => zoomBy(0.8)}
            className="px-3 py-1.5 hover:bg-[#F8FAFC] hover:text-[#0055FF]"
            aria-label="Zoom out"
          >
            -
          </button>
          <span className="h-4 w-px bg-[#E2E8F0]" />
          <button
            onClick={resetView}
            className="px-3 py-1.5 hover:bg-[#F8FAFC] hover:text-[#0055FF]"
          >
            Reset
          </button>
        </div>

        {/* Bottom-Left Legend / Node Count */}
        <div className="pointer-events-none fixed bottom-4 left-44 z-10 hidden items-center gap-4 border border-[#E2E8F0] bg-white px-3 py-1.5 font-mono text-[10px] text-[#64748B] sm:flex">
          <span>NODES: {nodes.length}</span>
          <span>BONDS: {edges.length}</span>
          {matchingIds && (
            <span className="text-[#0055FF]">MATCHES: {matchingIds.size}</span>
          )}
        </div>

        {/* Slide-Over Reading Drawer (500px wide, 1px solid #111111 left border) */}
        <aside
          className={`fixed right-0 top-12 z-30 flex h-[calc(100vh-3rem)] w-full flex-col border-l border-[#111111] bg-white transition-transform duration-200 ease-out sm:w-[500px] ${
            selectedNode ? "translate-x-0" : "translate-x-full"
          }`}
          aria-hidden={!selectedNode}
        >
          {selectedNode && (
            <>
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#64748B]">
                    {selectedNode.meta}
                  </div>
                  <h2 className="mt-1 text-base font-bold leading-snug text-[#111111]">
                    {selectedNode.label}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedNodeId(null)}
                  className="shrink-0 border border-[#E2E8F0] px-2.5 py-1 font-mono text-[11px] text-[#111111] hover:border-[#111111]"
                >
                  CLOSE
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5">
                <MarkdownRenderer
                  content={selectedNode.markdown}
                  highlight={normalizedQuery}
                />
              </div>

              {selectedNode.tags.length > 0 && (
                <div className="flex shrink-0 flex-wrap gap-1.5 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3">
                  {selectedNode.tags.slice(0, 6).map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearch(tag)}
                      className="border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-[10px] text-[#64748B] hover:border-[#0055FF] hover:text-[#0055FF]"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
