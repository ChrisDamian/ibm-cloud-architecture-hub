export interface UseCase {
  id: string;
  title: string;
  industry: string;
  problem: string;
  architecturePattern: string;
  stack: string[];
  flow: string[];
  outcome: string;
}

export interface AdrItem {
  id: string;
  title: string;
  status: "Accepted";
  phase: string;
  context: string;
  decision: string;
  consequences: string[];
}

export interface ArchQuestion {
  id: string;
  domain: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const USE_CASES: UseCase[] = [
  {
    id: "uc-bank-ai",
    title: "Regulated Bank: Multi-Model Fraud + Core LLM Platform",
    industry: "Financial Services",
    problem:
      "A tier-1 bank needs to serve 400+ regional fraud/risk scoring models without exhausting cluster IPs/memory, while simultaneously running an IBM Granite customer-support LLM with strict GPU isolation and data lineage.",
    architecturePattern:
      "Hybrid RHOAI Serving (ModelMesh + KServe Single-Model) backed by COS/IAM, watsonx.data intelligence, and SCC Workload Protection.",
    stack: [
      "Red Hat OpenShift AI",
      "ModelMesh",
      "KServe (vLLM)",
      "InstructLab",
      "watsonx.data intelligence",
      "IBM Storage Ceph / COS",
      "SCC Workload Protection",
    ],
    flow: [
      "watsonx.data intelligence catalogs & enriches training datasets with full lineage.",
      "InstructLab generates synthetic domain Q&A data via taxonomy to fine-tune the Granite LLM.",
      "400+ small fraud models deploy to shared ModelMesh pods (LRU memory caching from COS).",
      "The customer-support LLM deploys to KServe Single-Model Serving with dedicated A100 GPUs and canary routing.",
      "SCC Workload Protection eBPF agents monitor container syscalls and pod posture in real time.",
    ],
    outcome:
      "Eliminates ~80% idle pod overhead for long-tail fraud models while guaranteeing deterministic p95 latency and full audit lineage for the LLM.",
  },
  {
    id: "uc-cornerstone-gitops",
    title: "Cornerstone: Zero-Drift GitOps with Instant Root-Cause Correlation",
    industry: "Cloud-Native SaaS / DevOps",
    problem:
      "Frequent microservice releases on OpenShift caused configuration drift and slow MTTR because engineers had to manually cross-check Argo CD syncs, OpenShift logs, and APM latency charts.",
    architecturePattern:
      "GitHub Actions (CI) -> Tekton (CD) -> Argo CD (GitOps) + OpenTelemetry + Instana Argo CD Sensor + Mezmo.",
    stack: [
      "GitHub Actions",
      "Tekton / OpenShift Pipelines",
      "Argo CD",
      "OpenShift + Istio",
      "OpenTelemetry",
      "IBM Instana",
      "Prometheus & Grafana",
      "Mezmo",
    ],
    flow: [
      "Developer merges PR -> GitHub Actions runs tests, builds image, and generates SBOM.",
      "Tekton promotes signed ImageStreamTag and updates GitOps manifest repo.",
      "Argo CD reconciles desired YAML state to OpenShift; Istio enforces mTLS and canary split.",
      "Microservices emit OTLP traces/metrics to Instana; Mezmo parses structured stdout logs.",
      "Instana's Argo CD sensor correlates any Golden Signal spike directly to the exact Git commit hash.",
    ],
    outcome:
      "Cuts mean-time-to-detect (MTTD) from 45 minutes to under 2 minutes and enforces automated SLO error-budget gates.",
  },
  {
    id: "uc-zero-trust-gov",
    title: "Zero-Trust Hybrid Integration & Identity Governance",
    industry: "Enterprise Healthcare / Public Sector",
    problem:
      "Legacy B2B file transfers, hardcoded DevOps secrets, and over-privileged admin accounts created audit findings across hybrid Kubernetes and on-prem workloads.",
    architecturePattern:
      "VIG L4 Role Optimizer + PAM Privilege Vault/Manager + DataPower/Aspera FASP.",
    stack: [
      "IBM Verify Identity Governance (VIG L4)",
      "IBM Verify Privilege (PAM)",
      "IBM Aspera (FASP)",
      "IBM DataPower",
      "CP4I / webMethods",
    ],
    flow: [
      "VIG L4 (4 sockets / 150 GB baseline) runs Role Optimizer & Minability to eliminate toxic SoD entitlements.",
      "PAM Privilege Vault replaces hardcoded CI/CD credentials; Privilege Manager enforces endpoint least privilege.",
      "DataPower secures external APIs at the gateway edge; Aspera transfers multi-GB clinical datasets over WAN via FASP.",
      "VIG Identity Analytics exports near-real-time compliance dashboards (CSV) across 7 policy types.",
    ],
    outcome:
      "Achieves continuous SoD compliance, zero static secrets in pipelines, and 10x+ faster WAN dataset transfers.",
  },
];

export const ADRS: AdrItem[] = [
  {
    id: "ADR-001",
    title: "ModelMesh vs. KServe Single-Model Serving on RHOAI",
    status: "Accepted",
    phase: "Phase 2 / Phase 3",
    context:
      "Serving hundreds of small predictive models 1-pod-per-model exhausts Kubernetes IPs and wastes CPU/RAM, while large LLMs cannot share LRU memory caches safely.",
    decision:
      "Use ModelMesh for high-density multi-model serving (many small/medium models) and KServe Single-Model Serving for large LLMs requiring dedicated GPUs and canary routing.",
    consequences: [
      "Maximizes cluster density for long-tail predictive ML.",
      "Guarantees GPU affinity and zero cold-start eviction for production LLMs.",
    ],
  },
  {
    id: "ADR-002",
    title: "GitOps (Argo CD) + Instana Argo CD Sensor",
    status: "Accepted",
    phase: "Phase 3 (Cornerstone)",
    context:
      "Push-based CI scripts cause cluster drift and disconnect deployment metadata from runtime APM traces.",
    decision:
      "Use Argo CD (OpenShift GitOps) for declarative pull-based sync and enable Instana's Argo CD sensor alongside OpenTelemetry.",
    consequences: [
      "Automatic drift detection and self-healing cluster state.",
      "Direct trace correlation between latency regressions and Git commit hashes.",
    ],
  },
  {
    id: "ADR-003",
    title: "Unified Telemetry: OpenTelemetry + Instana + Prometheus + Mezmo",
    status: "Accepted",
    phase: "Phase 3 (Observability)",
    context:
      "Proprietary agents lock in application code and threshold-only monitoring misses unknown distributed failures.",
    decision:
      "Instrument apps with OpenTelemetry (OTLP), correlate traces in Instana, track Golden Signals in Prometheus/Grafana, and parse logs in Mezmo.",
    consequences: [
      "Vendor-neutral instrumentation across languages and runtimes.",
      "Supports SLO-based quality gates on Latency, Traffic, Errors, and Saturation.",
    ],
  },
  {
    id: "ADR-004",
    title: "Zero-Trust Stack: VIG L4 + PAM L2 + SCC Workload Protection",
    status: "Accepted",
    phase: "Phase 2 (Security)",
    context:
      "Point security controls leave blind spots between identity entitlement governance, secret management, and runtime Linux syscalls.",
    decision:
      "Pair VIG L4 (role mining & 7 policy types), PAM (Privilege Vault + Privilege Manager), and SCC Workload Protection (runtime eBPF).",
    consequences: [
      "Eliminates hardcoded secrets in CI/CD and Kubernetes manifests.",
      "Provides end-to-end auditability from user role assignment to container execution.",
    ],
  },
];

export const ARCH_QUESTIONS: ArchQuestion[] = [
  {
    id: "q1",
    domain: "RHOAI & AI Serving",
    question:
      "A retail enterprise needs to serve 350 regional demand-forecasting models (Scikit-learn/XGBoost, ~50 MB each) with intermittent traffic. Which RHOAI serving pattern should you choose?",
    options: [
      "KServe Single-Model Serving with 1 dedicated GPU pod per model",
      "ModelMesh Multi-Model Serving sharing runtime pods with LRU caching from COS",
      "InstructLab taxonomy fine-tuning for each store",
      "Deploy each model inside an OpenShift ImageStream without a serving runtime",
    ],
    correctIndex: 1,
    explanation:
      "ModelMesh is built for high-density multi-model serving (many small/medium models), dynamically loading/unloading models from Object Storage (COS) to avoid pod/IP exhaustion.",
  },
  {
    id: "q2",
    domain: "Observability & GitOps",
    question:
      "After an Argo CD sync on OpenShift, p95 latency spikes on the checkout service. How does the Cornerstone observability stack pinpoint the exact commit?",
    options: [
      "Prometheus scrapes GitHub directly for commit diffs",
      "Instana's Argo CD sensor correlates OTel traces & Golden Signals with the Argo CD deployment revision",
      "Mezmo restarts the Pod via Horizontal Pod Autoscaler",
      "Etcd stores HTTP request traces automatically",
    ],
    correctIndex: 1,
    explanation:
      "The Instana Argo CD sensor polls Argo CD sync events and revision IDs, correlating deployment markers directly with OpenTelemetry distributed traces.",
  },
  {
    id: "q3",
    domain: "Kubernetes Core",
    question:
      "Which Kubernetes object stores non-confidential environment configuration, and which object automatically scales Pod replicas based on CPU/custom metrics?",
    options: [
      "Secret and DaemonSet",
      "ConfigMap and Horizontal Pod Autoscaler (HPA)",
      "etcd and ImageStream",
      "ReplicaSet and Istio VirtualService",
    ],
    correctIndex: 1,
    explanation:
      "ConfigMaps hold non-confidential configuration (Secrets hold sensitive data), while HPA adjusts Deployment/ReplicaSet Pod counts based on observed metrics.",
  },
  {
    id: "q4",
    domain: "OpenShift Ecosystem",
    question:
      "In Red Hat OpenShift, which three are valid BuildConfig build strategies vs. build triggers?",
    options: [
      "Strategies: Docker, S2I, Custom | Triggers: Webhook, ImageChange, ConfigChange",
      "Strategies: Helm, Kustomize, Argo | Triggers: Cron, Manual, Etcd",
      "Strategies: Pod, Service, Route | Triggers: HPA, VPA, PVC",
      "Strategies: Tekton, Jenkins, GitHub | Triggers: Webhook, S2I, Custom",
    ],
    correctIndex: 0,
    explanation:
      "OpenShift BuildConfigs support Docker, Source-to-Image (S2I), and Custom strategies, triggered automatically by Webhook, ImageChange, or ConfigChange events.",
  },
  {
    id: "q5",
    domain: "VIG L4 & Identity",
    question:
      "What is the verified hardware sizing baseline for IBM Verify Identity Governance (VIG L4), and which feature discovers clean candidate roles from existing entitlements?",
    options: [
      "2 sockets / 32 GB RAM; Privilege Vault",
      "4 sockets / 150 GB RAM; Role Optimizer (Minability & Bulk Data load)",
      "8 sockets / 512 GB RAM; SCC Workload Protection",
      "1 socket / 16 GB RAM; OpenShift ImageStream",
    ],
    correctIndex: 1,
    explanation:
      "VIG L4 installation sizing baseline is 4 sockets and 150 GB RAM, and Role Optimizer uses Minability and Bulk Data load for role mining.",
  },
  {
    id: "q6",
    domain: "PAM L2",
    question:
      "A CISO wants to remove local administrator rights on developer laptops while also eliminating hardcoded database passwords in CI/CD scripts. Which two IBM Verify Privilege products map to these needs?",
    options: [
      "Privilege Manager (endpoint least privilege) + Privilege Vault / DevOps Secrets (credential vaulting)",
      "Role Optimizer + Identity Analytics",
      "DataPower + Aspera FASP",
      "ModelMesh + InstructLab",
    ],
    correctIndex: 0,
    explanation:
      "Privilege Manager enforces endpoint least privilege, while Privilege Vault / DevOps Secrets centrally vaults, rotates, and brokers privileged credentials.",
  },
  {
    id: "q7",
    domain: "watsonx.data intelligence",
    question:
      "In IBM watsonx.data intelligence, which technology powers/assists automated metadata enrichment, and which capability answers 'where did this data come from and how did it change?'",
    options: [
      "Dockerfiles and HPA",
      "IBM Large Language Models (metadata enrichment) and Data Lineage",
      "FASP protocol and Object Lock",
      "Istio mTLS and Prometheus",
    ],
    correctIndex: 1,
    explanation:
      "IBM Large Language Models assist/power metadata enrichment, while Data Lineage tracks origin, transformations, and downstream consumption.",
  },
  {
    id: "q8",
    domain: "Storage & Integration",
    question:
      "A global media & AI team needs to transfer multi-terabyte datasets across high-latency WAN links and store them with WORM ransomware immutability. Which IBM technologies fit best?",
    options: [
      "IBM Aspera (FASP protocol) for WAN transfer + IBM Storage Ceph (Object Lock) for WORM immutability",
      "ConfigMap for transfer + etcd for WORM storage",
      "Mezmo for transfer + Grafana for immutability",
      "S2I for transfer + Webhook for immutability",
    ],
    correctIndex: 0,
    explanation:
      "Aspera's FASP protocol eliminates TCP latency/packet-loss slowdowns over WAN, and Ceph Object Lock enforces immutable WORM object storage.",
  },
];
