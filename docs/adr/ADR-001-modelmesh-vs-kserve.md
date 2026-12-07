# ADR-001: ModelMesh vs. KServe Single-Model Serving on Red Hat OpenShift AI

- **Status:** Accepted
- **Phase:** Phase 2 / Phase 3 (RHOAI)

## Context
Enterprise AI workloads span two distinct profiles: (a) hundreds of small-to-medium predictive ML models (fraud scoring, churn, IoT anomaly detection) with intermittent traffic, and (b) large Generative AI / LLM models (e.g., Granite, Llama) requiring dedicated GPUs, vLLM/TGI runtimes, and strict latency SLAs.

## Decision
- Use **ModelMesh (Multi-Model Serving)** when scaling **model quantity** (high-density pod sharing, LRU dynamic memory caching from COS/S3).
- Use **KServe Single-Model Serving** when scaling **model size or SLA criticality** (1:1 pod-to-model isolation, dedicated GPU affinity, canary traffic splitting).

## Consequences
- Prevents Kubernetes IP/pod exhaustion and idle compute waste for long-tail ML models.
- Guarantees zero cold-start cache eviction and deterministic GPU memory (KV-cache) for production LLMs.
