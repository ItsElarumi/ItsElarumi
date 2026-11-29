<div align="center"><img src="../../assets/projects/stockpilot.svg" width="100%" alt="StockPilot AI"/>

# StockPilot AI

**Market research · Data visualisation · Simulated portfolio**

[Project overview](../stockpilot.md) · [GitHub profile](../../README.md)

</div>

## Purpose

A personal Python/Flask experiment for exploring company information, historical prices, comparison tools, watchlists, and paper-trading workflows. It is educational software, not financial advice or a brokerage.

## Prototype architecture

```mermaid
flowchart TD
 U[Browser] --> W[Flask routes and templates]
 W --> S[Research and scoring logic]
 W --> P[Paper portfolio logic]
 S --> D[Market data provider]
 S --> N[News sources]
 P --> H[Portfolio history storage]
 W --> V[Charts and tables]
```

This is a conceptual map of the prototype's functional areas, not a guarantee that every component is isolated into a separate module.

## Local setup

The known prototype workflow uses Python and Flask. Exact dependency versions should be taken from the current project environment or dependency file if one is added.

```bash
cd ~/stockpilot
python app.py
```

Then open the local address printed by Flask, commonly `http://127.0.0.1:5000` when running with the default local configuration.

If the project is not present on a new device, first obtain its source repository or project archive. Do not assume this profile repository contains the application source.

## Main functional areas

- Company overview and selected financial metrics.
- Historical prices and technical indicators.
- Company comparison.
- Watchlist.
- Simulated buy/sell actions and virtual cash balance.
- Portfolio snapshots and research news.

## Data and safety notes

- Market data may be delayed, incomplete, adjusted, or unavailable.
- A composite score reflects selected assumptions; it is not a forecast.
- Historical performance does not predict future results.
- Paper trades are simulated and are not real orders.
- Never place provider credentials in a public repository.

## Development checklist

- [ ] Add or verify a pinned dependency file.
- [ ] Add tests for cash, quantity, and average-cost calculations.
- [ ] Test fractional-share and insufficient-balance cases.
- [ ] Handle provider timeouts and missing fields.
- [ ] Document score inputs and weighting.
- [ ] Add a clear in-app educational-use disclaimer.
- [ ] Add backup and restore guidance for portfolio data.

## Known limitation

This directory documents the prototype based on its established workflow. It does not include the application's source code or guarantee that the current local version has all listed features.
