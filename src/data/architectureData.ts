export interface ArchNode {
  id: string;
  name: string;
  shortRole: string;
  phase: "Phase 1" | "Phase 2" | "Phase 3" | "Cross-Phase";
  badge: string;
  mentalModel: string;
  keyFacts: string[];
  examTriggers: string[];
  relatedSessions: string[];
}

export interface ArchLayer {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  border: string;
  bg: string;
  nodes: ArchNode[];
}

export interface PipelineStage {
  step: number;
  id: string;
  title: string;
  tool: string;
  summary: string;
  artifacts: string[];
  sloOrGate: string;
}

export const ARCHITECTURE_LAYERS: ArchLayer[] = [
  {
    id: "ai-llmops",
    title: "Layer 5 — Enterprise AI & LLMOps",
    subtitle: "Model serving, synthetic data tuning, and AI governance on OpenShift",
    accent: "text-violet-300",
    border: "border-violet-500/30",
    bg: "from-violet-950/40 to-slate-900/60",
    nodes: [
      {
        id: "rhoai",
        name: "Red Hat OpenShift AI (RHOAI)",
        shortRole: "Enterprise AI platform for training, serving & MLOps pipelines",
        phase: "Phase 2",
        badge: "AI L4",
        mentalModel: "Provides unified model serving runtimes (ModelMesh & Single-Model/KServe) plus data science workbenches on OpenShift.",
        keyFacts: [
          "ModelMesh: best for high-density multi-model serving (many small/medium models sharing runtime pods).",
          "Single-Model Serving (KServe): dedicated serving pod per large LLM for GPU isolation & scaling.",
          "Integrates with COS/S3 and IAM for secure model artifact storage."
        ],
        examTriggers: ["Many small models -> ModelMesh", "Large LLM isolation -> Single-Model Serving", "Artifact store -> COS + IAM"],
        relatedSessions: ["01-User-AI-L4-Quiz", "02-Assistant-AI-L4-Answers"]
      },
      {
        id: "instructlab",
        name: "InstructLab",
        shortRole: "Open-source LLM alignment via taxonomy & synthetic data generation",
        phase: "Phase 2",
        badge: "AI L4",
        mentalModel: "Contribute skills & knowledge via YAML taxonomy -> generate synthetic training data -> fine-tune Granite/open models.",
        keyFacts: [
          "Uses a structured taxonomy tree (knowledge vs foundational/compositional skills).",
          "Synthetic Data Generation (SDG) expands small seed examples into training datasets.",
          "Reduces cost of domain adaptation without full pre-training."
        ],
        examTriggers: ["Taxonomy + Synthetic Data Generation -> InstructLab", "Domain skill injection -> qna.yaml"],
        relatedSessions: ["01-User-AI-L4-Quiz", "02-Assistant-AI-L4-Answers"]
      },
      {
        id: "watsonx-di",
        name: "watsonx.data intelligence",
        shortRole: "Data catalog, governance, quality, lineage & trusted data products",
        phase: "Phase 1",
        badge: "Data & AI L2",
        mentalModel: "Governance answers business meaning & policy; Catalog answers discovery; Quality profiles/classifies; Lineage tracks origin-to-consumption.",
        keyFacts: [
          "Metadata enrichment is powered/assisted by IBM Large Language Models.",
          "Governance artifacts = reusable objects (business terms, classifications, data classes, policies).",
          "Packages trusted reusable datasets as Data Products for AI & analytics consumers."
        ],
        examTriggers: ["Open by design -> No vendor lock-in", "Metadata enrichment -> IBM LLMs", "Where data came from -> Lineage"],
        relatedSessions: ["09-User-Update-Phase-2-Documents"]
      }
    ]
  },
  {
    id: "observability-cicd",
    title: "Layer 4 — Observability, Telemetry & CI/CD (Cornerstone)",
    subtitle: "Automated delivery, Golden Signals, distributed tracing, and SLO quality gates",
    accent: "text-cyan-300",
    border: "border-cyan-500/30",
    bg: "from-cyan-950/40 to-slate-900/60",
    nodes: [
      {
        id: "cicd-gitops",
        name: "GitHub Actions + Tekton + Argo CD",
        shortRole: "CI build/test -> OpenShift Pipelines CD -> Declarative GitOps sync",
        phase: "Phase 3",
        badge: "CI/CD",
        mentalModel: "CI (GitHub Actions) builds & scans; CD (Tekton/OpenShift Pipelines) packages & promotes; GitOps (Argo CD) reconciles cluster state.",
        keyFacts: [
          "IaC ensures reproducible environments across dev, staging, and production.",
          "SLO-based quality gates block bad releases before full traffic rollout.",
          "Observable delivery links every deployment commit to runtime telemetry."
        ],
        examTriggers: ["CI -> GitHub Actions", "OpenShift native CD -> Tekton / OpenShift Pipelines", "GitOps -> Argo CD"],
        relatedSessions: ["27-User-CICD-Course-Start", "28-Assistant-CICD-Phase3-Mapping"]
      },
      {
        id: "instana-otel",
        name: "Instana & OpenTelemetry",
        shortRole: "Full-stack APM, automatic distributed tracing & context propagation",
        phase: "Phase 3",
        badge: "Observability",
        mentalModel: "OpenTelemetry standardizes traces/metrics/logs collection; Instana correlates 1-second granularity traces to Kubernetes/OpenShift pods.",
        keyFacts: [
          "Measures the 4 Golden Signals: Latency, Traffic, Errors, Saturation.",
          "Distinguishes Monitoring (known failure modes/thresholds) from Observability (exploring unknown unknowns via high-cardinality telemetry).",
          "Supports Kubernetes configuration for end-to-end distributed tracing."
        ],
        examTriggers: ["4 Golden Signals -> Latency, Traffic, Errors, Saturation", "Monitoring vs Observability", "Automatic APM -> Instana"],
        relatedSessions: ["25-User-Monitoring-Course", "26-Assistant-Monitoring-Explanations"]
      },
      {
        id: "prometheus-mezmo",
        name: "Prometheus, Grafana, Mezmo & CloudVyzor",
        shortRole: "Time-series metrics, dashboards, log parsing templates & root-cause analysis",
        phase: "Phase 3",
        badge: "Telemetry",
        mentalModel: "Prometheus scrapes `/metrics`, Grafana visualizes SLIs/SLOs, Mezmo structures raw logs via parsing templates, CloudVyzor accelerates log RCA.",
        keyFacts: [
          "Prometheus uses a pull-based scraping model with PromQL queries.",
          "Mezmo parsing templates turn unstructured stdout/container logs into queryable JSON fields.",
          "Kubecost integrates container resource metrics for Kubernetes cost visibility."
        ],
        examTriggers: ["Time-series pull scraping -> Prometheus", "Log parsing templates -> Mezmo", "K8s cost visibility -> Kubecost"],
        relatedSessions: ["25-User-Monitoring-Course", "26-Assistant-Monitoring-Explanations"]
      }
    ]
  },
  {
    id: "identity-security",
    title: "Layer 3 — Identity, Privilege & Workload Security",
    subtitle: "Zero-trust governance, least-privilege access, and runtime container protection",
    accent: "text-emerald-300",
    border: "border-emerald-500/30",
    bg: "from-emerald-950/40 to-slate-900/60",
    nodes: [
      {
        id: "vig",
        name: "IBM Verify Identity Governance (VIG L4)",
        shortRole: "Role mining, access-risk controls, policy compliance & Identity Analytics",
        phase: "Phase 2",
        badge: "VIG L4",
        mentalModel: "Governs who has access to what, why, and whether it violates Segregation of Duties (SoD).",
        keyFacts: [
          "Verified sizing baseline: 4 sockets and 150 GB RAM; uses Kubernetes storage classes in containerized deployments.",
          "Role Optimizer uses Minability & Bulk Data load to discover clean candidate roles.",
          "Operations: CSV dashboard export, near-real-time analytics, and 7 policy types."
        ],
        examTriggers: ["Sizing -> 4 sockets, 150 GB", "Role discovery -> Role Optimizer / Minability", "Operations -> 7 policy types & CSV export"],
        relatedSessions: ["03-User-VIG-Installation-Quiz", "04-Assistant-VIG-Installation-Answers", "05-User-VIG-Development-Quiz", "06-Assistant-VIG-Development-Answers", "23-User-VIG-Operations-Quiz", "24-Assistant-VIG-Operations-Answers"]
      },
      {
        id: "pam",
        name: "IBM Verify Privilege (PAM L2)",
        shortRole: "Endpoint least privilege, credential vaulting & DevOps secrets management",
        phase: "Phase 2",
        badge: "PAM L2",
        mentalModel: "Privilege Manager removes local admin on endpoints; Privilege Vault rotates & brokers privileged credentials; DevOps Secrets secures CI/CD.",
        keyFacts: [
          "Privilege Manager -> endpoint least privilege & application control.",
          "Privilege Vault -> centralized password vaulting, session recording & rotation.",
          "Eliminates hardcoded secrets in scripts, containers, and pipelines."
        ],
        examTriggers: ["Endpoint least privilege -> Privilege Manager", "Credential vaulting -> Privilege Vault"],
        relatedSessions: ["07-User-PAM-L2-Quiz", "08-Assistant-PAM-L2-Answers"]
      },
      {
        id: "scc-wp",
        name: "IBM Cloud SCC Workload Protection",
        shortRole: "Runtime container & Kubernetes security, agent health & posture",
        phase: "Phase 2",
        badge: "Security",
        mentalModel: "Sysdig-powered kernel/eBPF agent monitors container syscalls, image vulnerabilities, and K8s compliance posture in real time.",
        keyFacts: [
          "Monitors agent health across OpenShift/Kubernetes worker nodes.",
          "Detects drift, privilege escalation, and runtime anomalies inside pods.",
          "Pairs with RHOAI to protect AI inference & training workloads."
        ],
        examTriggers: ["Workload Protection agent health", "Runtime container & K8s posture -> SCC WP"],
        relatedSessions: ["01-User-AI-L4-Quiz", "02-Assistant-AI-L4-Answers"]
      }
    ]
  },
  {
    id: "containers-k8s",
    title: "Layer 2 — Containers, Kubernetes & OpenShift Platform",
    subtitle: "Immutable packaging, orchestration hierarchy, Operators, and Istio service mesh",
    accent: "text-sky-300",
    border: "border-sky-500/30",
    bg: "from-sky-950/40 to-slate-900/60",
    nodes: [
      {
        id: "docker-containers",
        name: "Containers & Docker (CC0201EN M1)",
        shortRole: "Dockerfile -> docker build -> image -> docker run -> container",
        phase: "Phase 2",
        badge: "CC0201EN",
        mentalModel: "Images are immutable layered templates; containers are isolated runtime processes.",
        keyFacts: [
          "Prefer COPY over ADD for simple local file copies (ADD also extracts archives/URLs).",
          "FROM defines the base image layer; docker push publishes to a container registry.",
          "Multi-stage builds keep production images small and secure."
        ],
        examTriggers: ["Dockerfile -> build -> image -> run -> container", "Local file copy -> COPY"],
        relatedSessions: ["11-User-CC0201EN-Containers", "12-Assistant-CC0201EN-Containers"]
      },
      {
        id: "kubernetes-core",
        name: "Kubernetes Architecture & App Mgmt (M2–M3)",
        shortRole: "Deployment -> ReplicaSet -> Pod -> Container + Control Plane",
        phase: "Phase 2",
        badge: "CC0201EN",
        mentalModel: "Control plane (API server, etcd, scheduler, controller manager) reconciles desired YAML state with worker nodes.",
        keyFacts: [
          "ConfigMaps store non-confidential key-value config; Secrets store sensitive credentials.",
          "Horizontal Pod Autoscaler (HPA) scales Pod replicas based on CPU/memory/custom metrics.",
          "Namespaces isolate multi-tenant workloads inside a shared cluster."
        ],
        examTriggers: ["Cluster state store -> etcd", "Non-confidential config -> ConfigMap", "Auto-scaling pods -> HPA"],
        relatedSessions: ["13-User-CC0201EN-Kubernetes", "14-Assistant-CC0201EN-Kubernetes", "15-User-CC0201EN-Application-Management", "16-Assistant-CC0201EN-Application-Management"]
      },
      {
        id: "openshift-ecosystem",
        name: "OpenShift, Operators, ImageStreams & Istio (M4)",
        shortRole: "Enterprise Kubernetes with S2I builds, Operators & service mesh",
        phase: "Phase 2",
        badge: "OpenShift",
        mentalModel: "OpenShift adds developer workflows (BuildConfigs, ImageStreams, Routes) and operational automation (Operators + Istio).",
        keyFacts: [
          "Build strategies: Docker, Source-to-Image (S2I), and Custom.",
          "Build triggers: Webhook, ImageChange, and ConfigChange.",
          "Operators encode domain-specific Day-2 operational knowledge; Istio provides mTLS, traffic shifting, and telemetry."
        ],
        examTriggers: ["Build strategies -> Docker, S2I, Custom", "Triggers -> Webhook, ImageChange, ConfigChange", "Service mesh -> Istio"],
        relatedSessions: ["17-User-CC0201EN-Ecosystem", "18-Assistant-CC0201EN-Ecosystem"]
      }
    ]
  },
  {
    id: "storage-integration",
    title: "Layer 1 — Storage, Data & Hybrid Integration Foundation",
    subtitle: "High-speed AI storage, object lock, hybrid integration, APIs, and event streams",
    accent: "text-amber-300",
    border: "border-amber-500/30",
    bg: "from-amber-950/40 to-slate-900/60",
    nodes: [
      {
        id: "storage-ai",
        name: "IBM Storage Scale, Ceph & Fusion",
        shortRole: "AI/HPC parallel filesystem, S3 object lock & HCI container storage",
        phase: "Phase 1",
        badge: "Storage L1/L2",
        mentalModel: "Scale System 6000 feeds GPU AI pipelines; Ceph provides unified block/file/S3 with Object Lock & STS; Fusion unifies VMs, containers & AI.",
        keyFacts: [
          "Storage Scale: AFM (Active File Management), CSI driver for K8s/OpenShift, cyber resilience & Storage Assurance.",
          "Storage Ceph: Object Lock (WORM immutability), STS (temporary credentials), multi-protocol efficiency.",
          "Storage Expert Care L2: tiered support, TAM, code load & hardware maintenance."
        ],
        examTriggers: ["AI/HPC throughput -> Storage Scale 6000", "WORM immutability -> Ceph Object Lock", "VMs + Containers + AI -> IBM Fusion"],
        relatedSessions: ["09-User-Update-Phase-2-Documents"]
      },
      {
        id: "cp4i-integration",
        name: "CP4I, webMethods, Event Automation, Aspera & DataPower",
        shortRole: "API management, event-driven architecture, gateway security & FASP transfer",
        phase: "Phase 1",
        badge: "Integration L2",
        mentalModel: "DataPower secures the API edge; webMethods/CP4I connects apps; Event Automation reacts in real time; Aspera (FASP) moves huge files at wire speed.",
        keyFacts: [
          "IBM Aspera uses FASP protocol to eliminate TCP latency/packet-loss bottlenecks over WAN.",
          "Managed File Transfer (MFT) governs secure, auditable B2B file workflows.",
          "Match 360 / MDM L2 resolves entities into trusted golden records."
        ],
        examTriggers: ["High-speed WAN file transfer -> Aspera FASP", "API gateway/security -> DataPower", "Golden records -> Match 360 / MDM"],
        relatedSessions: ["09-User-Update-Phase-2-Documents"]
      }
    ]
  }
];

export const CORNERSTONE_PIPELINE: PipelineStage[] = [
  {
    step: 1,
    id: "source",
    title: "Source & IaC",
    tool: "Git + Infrastructure as Code",
    summary: "Versioned application code, Dockerfiles, Helm/Kustomize manifests, and Terraform/Ansible environment definitions.",
    artifacts: ["src/", "Dockerfile", "k8s/*.yaml", "terraform/"],
    sloOrGate: "Branch protection + PR review"
  },
  {
    step: 2,
    id: "ci",
    title: "Continuous Integration",
    tool: "GitHub Actions",
    summary: "Automated lint, unit tests, static security scans, and immutable container image build & push.",
    artifacts: ["ci.yml", "test-report.xml", "SBOM"],
    sloOrGate: "100% unit tests pass + 0 critical CVEs"
  },
  {
    step: 3,
    id: "cd",
    title: "Continuous Delivery",
    tool: "Tekton / OpenShift Pipelines",
    summary: "Kubernetes-native pipeline tasks for multi-stage promotion, ImageStream tagging, and integration verification.",
    artifacts: ["PipelineRun", "ImageStreamTag"],
    sloOrGate: "Signed image attestation"
  },
  {
    step: 4,
    id: "gitops",
    title: "GitOps Reconciliation",
    tool: "Argo CD",
    summary: "Continuously syncs desired Git state into OpenShift/Kubernetes namespaces with zero-drift self-healing.",
    artifacts: ["Application.yaml", "SyncStatus"],
    sloOrGate: "Healthy + Synced state"
  },
  {
    step: 5,
    id: "runtime",
    title: "Container & Mesh Runtime",
    tool: "OpenShift + Istio + SCC WP",
    summary: "Deployments manage ReplicaSets and Pods; HPA autoscales; Istio enforces mTLS & canary routing; SCC WP protects runtime.",
    artifacts: ["Deployment", "HPA", "VirtualService"],
    sloOrGate: "Pod readiness & mTLS strict"
  },
  {
    step: 6,
    id: "telemetry",
    title: "Telemetry & Tracing",
    tool: "OpenTelemetry + Instana + Mezmo",
    summary: "Automatic distributed traces, 1-second metrics, and structured log parsing templates across microservices.",
    artifacts: ["OTel Collector", "Instana Agent", "Mezmo Template"],
    sloOrGate: "100% trace context propagation"
  },
  {
    step: 7,
    id: "slo",
    title: "SLIs, SLOs & Quality Gates",
    tool: "Prometheus + Grafana",
    summary: "Golden Signals (Latency, Traffic, Errors, Saturation) drive error-budget alerts and automated rollback gates.",
    artifacts: ["PromQL rules", "Grafana Dashboard"],
    sloOrGate: "Error budget > 99.9% / p95 < 250ms"
  },
  {
    step: 8,
    id: "llmops",
    title: "LLMOps & AI Serving",
    tool: "RHOAI + ModelMesh + InstructLab",
    summary: "Optional Phase 3 AI extension serving fine-tuned Granite models with governed data products from watsonx.data intelligence.",
    artifacts: ["InferenceService", "qna.yaml"],
    sloOrGate: "Token latency & drift checks"
  }
];
