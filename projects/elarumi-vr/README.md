<div align="center"><img src="../../assets/projects/elarumi-vr.svg" width="100%" alt="Elarumi VR"/>

# Elarumi VR

**Social virtual experiences · World creation · Community**

[Project overview](../elarumi-vr.md) · [GitHub profile](../../README.md)

</div>

## Purpose

An independent concept for accessible social virtual experiences, with an approachable low-poly visual direction and a long-term interest in world creation and community.

## Experience architecture (concept)

```mermaid
flowchart TD
 A[Player] --> B[Identity and privacy]
 B --> C[Social hub]
 C --> D[World discovery]
 C --> E[Friends and groups]
 D --> F[Join experience]
 F --> G[World runtime]
 G --> H[Interaction and activities]
 I[Creator tools] --> J[Build and test world]
 J --> K[Publish and share]
 K --> D
 L[Safety and moderation] -. supports .-> C
 L -. supports .-> G
 L -. supports .-> K
```

This diagram describes a proposed product model, not implemented services.

## Visual direction

- Stylised low-poly environments.
- Readable silhouettes and approachable forms.
- Playful, coherent colour language.
- Performance-aware environment design.
- Clear interface hierarchy and comfortable interactions.

## Proposed system areas

| Area | Questions to resolve |
|---|---|
| Identity | What profile data is necessary, and what stays private? |
| Networking | What session and hosting model is appropriate? |
| World tools | How can beginners create while advanced users retain flexibility? |
| Discovery | How are safe, relevant experiences found? |
| Moderation | How are reports, blocking, and enforcement handled? |
| Comfort | Which locomotion, accessibility, and comfort settings are needed? |

## Roadmap

- [ ] Define the first target user journey.
- [ ] Select an engine and prototype stack.
- [ ] Build a small interaction test.
- [ ] Evaluate Quest 3/3S performance and comfort.
- [ ] Prototype one social space.
- [ ] Define user-generated content and moderation safeguards.
- [ ] Validate networking and cross-platform assumptions.

## Status and limitations

This remains a concept and product exploration. This repository does not contain a playable build, confirmed engine choice, networking service, or release schedule.
