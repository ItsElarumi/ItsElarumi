# Elarumi Portfolio Architecture

This document explains how the GitHub profile repository is organised. It describes the portfolio itself, not the internal architecture of every linked project.

## Repository structure

```text
ItsElarumi/
├── README.md
├── CHANGELOG.md
├── ROADMAP.md
├── assets/
│   ├── elarumi-banner.svg
│   └── projects/
│       ├── digital-research.svg
│       ├── stockpilot.svg
│       ├── elarumi-vr.svg
│       └── unstable-smp.svg
├── docs/
│   ├── architecture.md
│   └── design-system.md
└── projects/
    ├── README.md
    ├── digital-research.md
    ├── stockpilot.md
    ├── elarumi-vr.md
    ├── unstable-smp.md
    ├── web-experiments.md
    ├── digital-research/
    │   └── README.md
    ├── stockpilot/
    │   └── README.md
    ├── elarumi-vr/
    │   └── README.md
    ├── unstable-smp/
    │   └── README.md
    └── web-experiments/
        └── README.md
```

## Portfolio information flow

```mermaid
flowchart TD
 A[GitHub profile README] --> B[Project directory]
 B --> C[Project overview pages]
 C --> D[Detailed project README]
 D --> E[External primary repository or service]
 A --> F[Design system]
 A --> G[Changelog and roadmap]
 B --> H[Project banners]
```

## Content ownership

- The profile README is the main introduction and navigation point.
- `projects/README.md` is the portfolio landing page.
- `projects/*.md` pages provide detailed overviews.
- `projects/*/README.md` files provide focused project guides.
- `docs/design-system.md` defines visual and editorial conventions.
- `docs/architecture.md` describes the portfolio's own information architecture.
- `CHANGELOG.md` records notable portfolio changes.
- `ROADMAP.md` records planned portfolio improvements.

## External project boundaries

Some project work is hosted elsewhere or exists as a local prototype. This repository should link to those primary sources rather than copying secrets, private data, or unverified implementation details.

## Maintenance

When adding a project:
1. Create a project overview page.
2. Add a folder-level README.
3. Add a banner only when it adds value.
4. Add architecture diagrams only when they describe a known or explicitly proposed system.
5. Add the project to the landing page and profile README.
6. Record the addition in the changelog.
7. Label its status conservatively.
