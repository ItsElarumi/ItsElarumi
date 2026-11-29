<div align="center"><img src="../../assets/elarumi-banner.svg" width="100%" alt="Elarumi"/>

# Independent Web Experiments

**Frontend · APIs · Backend systems · Deployment**

[Project overview](../web-experiments.md) · [GitHub profile](../../README.md)

</div>

## Purpose

A collection of web-development patterns and experiments covering public interfaces, forms, dashboards, APIs, data handling, deployment, and maintenance.

## Typical web application architecture

```mermaid
flowchart LR
 U[Visitor] --> F[Static or web frontend]
 F -->|HTTPS request| A[API endpoint]
 A --> V[Server-side validation]
 V --> R[Rate limiting and abuse controls]
 R --> S[Application service]
 S --> D[(Database)]
 S --> X[External provider]
 A -->|Safe response| F
```

## Security baseline

- Validate all untrusted input on the server.
- Keep service-role keys and API secrets server-side.
- Apply least-privilege access to databases and services.
- Use rate limits and abuse controls on public endpoints.
- Avoid exposing private records through public read endpoints.
- Return safe errors without leaking stack traces or secrets.
- Collect only data required for the feature.
- Document retention, deletion, and contact arrangements.

## Development lifecycle

```mermaid
flowchart TD
 A[Requirements] --> B[Page and data design]
 B --> C[Implementation]
 C --> D[Local tests]
 D --> E[Security and accessibility review]
 E --> F[Deployment]
 F --> G[Live verification]
 G --> H[Maintenance and corrections]
```

## Reusable release checklist

- [ ] User journey and requirements are documented.
- [ ] Form labels and privacy notices are present.
- [ ] Server-side validation is implemented.
- [ ] Secrets are stored in the host's secret manager.
- [ ] Access controls and rate limits are checked.
- [ ] Database migrations are reviewed and backed up.
- [ ] Automated checks pass.
- [ ] Mobile and keyboard behaviour are reviewed.
- [ ] Live deployment is tested independently of the commit.
- [ ] Rollback and maintenance steps are documented.

## Scope note

This is a documentation collection, not a single deployed service. Each application must have its own verified setup instructions and operational documentation.
