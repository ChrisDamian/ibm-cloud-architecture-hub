import React from "react";

interface C4DiagramProps {
  onSelectNodeId?: (id: string) => void;
}

export const C4Diagram: React.FC<C4DiagramProps> = ({ onSelectNodeId }) => {
  const click = (id: string) => {
    if (onSelectNodeId) onSelectNodeId(id);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4 shadow-inner">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
            C4 System & Container Blueprint
          </span>
          <h3 className="text-sm font-bold text-white">
            Interactive End-to-End Flow (Click any box to inspect)
          </h3>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-violet-500/70" /> AI & Data
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-cyan-500/70" /> Cornerstone Ops
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/70" /> Zero-Trust
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-500/70" /> Storage/Edge
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 920 300"
          className="w-full min-w-[720px] select-none"
          role="img"
          aria-label="C4 Architecture Diagram"
        >
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
            </marker>
          </defs>

          {/* Outer Platform Boundary */}
          <rect
            x="160"
            y="14"
            width="580"
            height="272"
            rx="14"
            fill="#0f172a"
            stroke="#334155"
            strokeDasharray="6 4"
          />
          <text x="176" y="34" fill="#94a3b8" fontSize="11" fontFamily="monospace">
            Red Hat OpenShift Container Platform (Kubernetes + Istio + Operators)
          </text>

          {/* Left: Actors / Edge */}
          <g className="cursor-pointer" onClick={() => click("cp4i-integration")}>
            <rect x="14" y="42" width="120" height="70" rx="10" fill="#1e1b18" stroke="#f59e0b" strokeOpacity="0.6" />
            <text x="74" y="70" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">
              Edge & APIs
            </text>
            <text x="74" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              DataPower / Aspera
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => click("cicd-gitops")}>
            <rect x="14" y="155" width="120" height="75" rx="10" fill="#0c1926" stroke="#06b6d4" strokeOpacity="0.6" />
            <text x="74" y="185" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">
              CI / GitOps
            </text>
            <text x="74" y="203" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              GH Actions + Argo CD
            </text>
          </g>

          {/* Inside OpenShift: AI Layer */}
          <g className="cursor-pointer" onClick={() => click("rhoai")}>
            <rect x="185" y="52" width="170" height="64" rx="10" fill="#1e1433" stroke="#8b5cf6" strokeOpacity="0.7" />
            <text x="270" y="78" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700">
              RHOAI Serving
            </text>
            <text x="270" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              ModelMesh & KServe
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => click("instructlab")}>
            <rect x="375" y="52" width="160" height="64" rx="10" fill="#1e1433" stroke="#8b5cf6" strokeOpacity="0.7" />
            <text x="455" y="78" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700">
              InstructLab
            </text>
            <text x="455" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              Taxonomy + SDG Tuning
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => click("watsonx-di")}>
            <rect x="555" y="52" width="165" height="64" rx="10" fill="#1e1433" stroke="#8b5cf6" strokeOpacity="0.7" />
            <text x="637" y="78" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700">
              watsonx.data intel
            </text>
            <text x="637" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              Catalog & Lineage
            </text>
          </g>

          {/* Inside OpenShift: Runtime & Security */}
          <g className="cursor-pointer" onClick={() => click("kubernetes-core")}>
            <rect x="185" y="138" width="255" height="62" rx="10" fill="#0b1d2e" stroke="#38bdf8" strokeOpacity="0.7" />
            <text x="312" y="164" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700">
              K8s Workloads & Service Mesh
            </text>
            <text x="312" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              Deployments • Pods • HPA • Istio mTLS
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => click("vig")}>
            <rect x="460" y="138" width="260" height="62" rx="10" fill="#09221c" stroke="#10b981" strokeOpacity="0.7" />
            <text x="590" y="164" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700">
              Zero-Trust Security
            </text>
            <text x="590" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              VIG L4 • PAM Vault • SCC eBPF
            </text>
          </g>

          {/* Inside OpenShift: Storage */}
          <g className="cursor-pointer" onClick={() => click("storage-ai")}>
            <rect x="185" y="216" width="535" height="52" rx="10" fill="#1c1917" stroke="#f59e0b" strokeOpacity="0.6" />
            <text x="452" y="239" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">
              Persistent AI & Enterprise Storage Layer
            </text>
            <text x="452" y="255" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              IBM Storage Scale 6000 (CSI/AFM) • Storage Ceph / COS (Object Lock & STS) • IBM Fusion HCI
            </text>
          </g>

          {/* Right: Observability */}
          <g className="cursor-pointer" onClick={() => click("instana-otel")}>
            <rect x="765" y="52" width="140" height="90" rx="10" fill="#0c1926" stroke="#06b6d4" strokeOpacity="0.7" />
            <text x="835" y="82" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">
              Instana + OTel
            </text>
            <text x="835" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              APM & Traces
            </text>
            <text x="835" y="116" textAnchor="middle" fill="#94a3b8" fontSize="9">
              Argo CD Sensor
            </text>
          </g>

          <g className="cursor-pointer" onClick={() => click("prometheus-mezmo")}>
            <rect x="765" y="162" width="140" height="90" rx="10" fill="#0c1926" stroke="#06b6d4" strokeOpacity="0.7" />
            <text x="835" y="192" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">
              SLOs & Logs
            </text>
            <text x="835" y="210" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              Prometheus/Grafana
            </text>
            <text x="835" y="226" textAnchor="middle" fill="#94a3b8" fontSize="9">
              Mezmo + CloudVyzor
            </text>
          </g>

          {/* Arrows */}
          <line x1="134" y1="77" x2="181" y2="155" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="134" y1="192" x2="181" y2="174" stroke="#06b6d4" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="720" y1="168" x2="761" y2="105" stroke="#06b6d4" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <line x1="720" y1="175" x2="761" y2="205" stroke="#06b6d4" strokeWidth="1.5" markerEnd="url(#arrow)" />
        </svg>
      </div>
    </div>
  );
};
