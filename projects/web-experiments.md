<div align="center">

<img src="../assets/elarumi-banner.svg" width="100%" alt="Elarumi"/>

# Independent Web Experiments

**Websites, interfaces, forms, dashboards, and backend-connected prototypes.**

[Project directory](README.md) · [GitHub profile](../README.md)

</div>

## Overview

This category covers independent web-development experiments: public websites, interactive forms, dashboards, small utilities, and prototypes that connect a browser interface to server-side services.

The emphasis is on understanding the full path from user interaction to data handling, including validation, privacy, deployment, and maintenance.

## Areas of exploration

### Frontend interfaces
- Semantic HTML and structured content.
- Responsive layouts for phones and desktop screens.
- Consistent navigation, typography, spacing, and colour.
- Accessible labels, focus states, and understandable errors.
- Progressive enhancement where practical.

### Backend integration
- API request and response design.
- Input validation and safe error handling.
- Database schemas and migrations.
- Authentication and access control.
- Rate limiting and abuse prevention.
- Keeping server secrets out of public client-side code.

### Deployment and operations
- Git-based change history.
- Build and quality-check workflows.
- Environment-specific configuration.
- Deployment verification and rollback planning.
- Documentation for setup and maintenance.

## Architecture principles

| Principle | Practical meaning |
|---|---|
| Least privilege | Give each component only the access it needs. |
| Secret separation | Never put service credentials in public HTML, JavaScript, or repositories. |
| Validate server-side | Treat browser validation as usability help, not a security boundary. |
| Minimise data | Collect only what the feature genuinely needs. |
| Safe failure | Return understandable errors without exposing secrets or internal details. |
| Test before release | Check normal use, invalid input, and failure paths. |
| Document operations | Explain configuration, deployment, and recovery steps. |

## Typical project lifecycle

1. Define the user problem and required behaviour.
2. Sketch the pages and navigation.
3. Design data structures and API boundaries.
4. Implement the interface and server-side logic.
5. Add validation, security controls, and privacy notices.
6. Test the complete flow, including failure cases.
7. Deploy and verify the actual live behaviour.
8. Maintain dependencies, documentation, and operational settings.

## Reusable quality checklist

- [ ] Every form has a clear purpose and privacy explanation.
- [ ] Required and optional fields are identified.
- [ ] Server-side validation is implemented.
- [ ] Rate limits and abuse controls are considered.
- [ ] Secrets are stored in the hosting provider's secret manager.
- [ ] Public endpoints expose no private records or administrative actions.
- [ ] Error messages do not leak sensitive implementation details.
- [ ] Mobile and keyboard navigation are checked.
- [ ] Automated checks pass.
- [ ] Live deployment is verified separately from a successful commit.

## Roadmap

- [ ] Build a reusable starter structure for small web projects.
- [ ] Standardise API documentation and environment variable naming.
- [ ] Add repeatable accessibility and responsive checks.
- [ ] Document deployment and rollback procedures.
- [ ] Add automated tests for common form and API behaviours.

## Scope note

This page groups development interests and patterns. It does not represent one single deployed application, and it does not imply that every listed capability is currently implemented in every project.

---

*Status: ongoing collection of independent experiments and development workflows.*
