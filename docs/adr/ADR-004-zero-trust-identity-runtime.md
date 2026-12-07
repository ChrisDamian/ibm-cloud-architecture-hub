# ADR-004: Zero-Trust Identity, Privilege & Runtime Protection

- **Status:** Accepted
- **Phase:** Phase 2 (Security & Governance)

## Context
Cloud-native and AI platforms expose high-value credentials, model weights, and privileged cluster APIs. Point security tools leave gaps between identity governance, secret vaulting, and container runtime syscalls.

## Decision
Combine **IBM Verify Identity Governance (VIG L4)** for role mining and SoD policies, **IBM Verify Privilege (PAM L2)** for credential vaulting and endpoint least privilege, and **IBM Cloud SCC Workload Protection** for runtime eBPF container monitoring.

## Consequences
- Eliminates hardcoded secrets in CI/CD pipelines and Kubernetes Secrets sprawl.
- Enforces continuous compliance from identity provisioning down to Linux kernel syscalls.
