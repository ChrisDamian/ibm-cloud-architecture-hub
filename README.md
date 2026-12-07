# IBM Cloud & AI Architecture Hub (Phase 1–3 & Cornerstone)

[![Deploy to GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Interactive%20Viewer-06b6d4?style=for-the-badge&logo=github)](../../actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](LICENSE)
[![Stack: React + Vite + Tailwind](https://img.shields.io/badge/App-React%20%2B%20Vite%20%2B%20Tailwind-8b5cf6?style=for-the-badge&logo=react)](package.json)

An **interactive Architecture Viewer, Master Cheat Sheet Hub, and Chronological Knowledge Repository** built from the IBM Phase 1–3 Technical Sales, Identity, Containers/OpenShift, Observability, and CI/CD learning journey.

---

## What's Inside

| Module | Description | Location |
|---|---|---|
| **Interactive Architecture Viewer** | React + Tailwind web app with C4 System Blueprint, 5-layer stack, Cornerstone CI/CD, Use Cases, ADRs, Q&A quiz, cheat sheets, and 29 sessions | [`src/`](src/) |
| **Architecture Decision Records (ADRs)** | Engineering trade-offs (ModelMesh vs KServe, Argo CD + Instana, OTel, Zero-Trust) | [`docs/adr/`](docs/adr/) |
| **Full Architecture Blueprint** | Mermaid diagrams & layer-by-layer breakdown from Storage/Data to RHOAI & Cornerstone | [`architecture/FULL_ARCHITECTURE.md`](architecture/FULL_ARCHITECTURE.md) |
| **Master Cheat Sheets (Markdown)** | Converted & searchable Phase 1 Cram Sheet, Level 2 Handbook, watsonx.data intelligence, and Question Bank | [`cheat-sheets/`](cheat-sheets/) |
| **Chronological Sessions (01–29)** | Complete session archive with YAML front matter, tags, and fidelity notes | [`conversation/`](conversation/) |
| **Search & Navigation Docs** | Machine-readable `search_index.json`, `INDEX.md`, `SESSIONS.md`, `SUMMARY.md` | [`docs/`](docs/) |

---

## Architecture Overview

```mermaid
flowchart LR
    P1["Phase 1: Storage, Data & Integration<br/>(Scale, Ceph, Fusion, watsonx.data, CP4I, Aspera)"]
    P2["Phase 2: AI, Security & Containers<br/>(RHOAI, InstructLab, VIG L4, PAM L2, SCC WP, Docker/K8s/OpenShift)"]
    P3["Phase 3: Cornerstone Cloud-Native Ops<br/>(GitHub Actions, Tekton, Argo CD, OTel, Instana, Prometheus, Mezmo)"]

    P1 --> P2 --> P3
```

---

## Run the Interactive Architecture Viewer Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Rebuild Cheat Sheets & Knowledge Base

If you add or update `.docx` cheat sheets, re-run the bundled Python converter:

```bash
python tools/build_knowledge.py
```

---

## Publish to GitHub & Enable Live Viewer (GitHub Pages)

1. Create a **Public** repository on GitHub (e.g., `ibm-cloud-architecture-hub`).
2. Push this repository:
   ```bash
   git remote add origin https://github.com/<YOUR_USERNAME>/ibm-cloud-architecture-hub.git
   git branch -M main
   git push -u origin main
   ```
3. In GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The included [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) workflow will automatically build and publish your interactive Architecture Viewer!
