# ADR-003: Unified Telemetry with OpenTelemetry, Instana, Prometheus & Mezmo

- **Status:** Accepted
- **Phase:** Phase 3 (Cornerstone Observability)

## Context
Monitoring known thresholds alone is insufficient for distributed microservices and AI inference pipelines where unknown failure modes emerge across network, container, and model layers.

## Decision
Standardize instrumentation on **OpenTelemetry (OTLP)**, route traces/APM to **Instana**, scrape time-series Golden Signals with **Prometheus + Grafana**, and structure raw container stdout logs with **Mezmo** parsing templates.

## Consequences
- Avoids vendor lock-in at the application instrumentation layer.
- Enables SLO-based quality gates (Latency, Traffic, Errors, Saturation) before promoting releases.
