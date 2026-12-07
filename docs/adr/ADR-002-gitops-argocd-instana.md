# ADR-002: GitOps (Argo CD) with Instana Deployment Correlation

- **Status:** Accepted
- **Phase:** Phase 3 (Cornerstone)

## Context
When deploying microservices frequently to OpenShift, push-based CI scripts create configuration drift and force engineers to manually correlate pod crashes in OpenShift with Git commits and APM latency spikes.

## Decision
Adopt **OpenShift GitOps (Argo CD)** as the declarative reconciliation engine and enable the **Instana Argo CD Sensor** alongside **OpenTelemetry (OTLP)** instrumentation.

## Consequences
- Cluster state continuously reconciles against Git (zero-drift self-healing).
- Instana correlates every latency/error anomaly directly to the exact Argo CD revision hash and Git commit.
