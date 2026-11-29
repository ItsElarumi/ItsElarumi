<div align="center">

<img src="../assets/projects/stockpilot.svg" width="100%" alt="StockPilot AI"/>

# StockPilot AI

**A personal experiment in market research, data presentation, and simulated portfolio tracking.**

[Project directory](README.md) · [GitHub profile](../README.md)

</div>

## Overview

StockPilot AI is a personal software experiment exploring how market information, company metrics, historical price data, and simulated trades can be brought together in one research interface.

The project is intended for learning and research. It is not a brokerage, investment adviser, or source of guaranteed predictions. Paper trading uses simulated funds and does not represent real market execution.

## Goals

- Make company research easier to explore in one interface.
- Present financial and historical market data with context.
- Compare companies using a consistent set of indicators.
- Track a watchlist and a simulated portfolio.
- Make calculations and limitations visible to the user.

## Application areas

| Area | Intended capability |
|---|---|
| Company overview | Display selected company and market information. |
| Historical analysis | Explore price history and moving indicators. |
| Research signals | Present a transparent score or summary, not a buy/sell instruction. |
| Comparison | Compare selected tickers using consistent metrics. |
| Watchlist | Keep a shortlist of companies for later research. |
| Paper trading | Simulate buys and sells using a virtual balance. |
| Portfolio history | Record snapshots to help review simulated performance. |
| News context | Surface relevant headlines with appropriate source attribution. |

## Technology explored

- **Python** for application logic and data processing.
- **Flask** for the web application.
- **pandas / NumPy** for working with structured data and calculations.
- **yfinance** as an experimental source for market data.
- **Plotly** for interactive data visualisation.
- **JSON / local storage files** for selected prototype persistence.

The technology list describes tools used in the experiment, not a claim that every component is production-ready.

## Design and data principles

1. **Context over certainty:** Indicators can disagree and should not be presented as guarantees.
2. **Visible assumptions:** Currency conversion, missing values, and calculation choices should be clear.
3. **No false precision:** Scores are summaries of selected inputs, not objective measures of future performance.
4. **Simulation labels:** Clearly distinguish paper trades from real transactions.
5. **Data limitations:** Third-party data may be delayed, incomplete, adjusted, or unavailable.
6. **Risk awareness:** Historical performance does not guarantee future results.

## Current state

A working local Flask prototype has been developed with company research, comparison, watchlist, and paper-trading functionality. The prototype has been used for small simulated transactions. This does not establish that it is deployed publicly, production-hardened, or suitable for real-money decisions.

## Roadmap

### Reliability
- [ ] Add automated tests for portfolio calculations.
- [ ] Validate inputs and handle unavailable market data consistently.
- [ ] Make currency conversion assumptions explicit.
- [ ] Improve error handling when data providers fail.

### Research experience
- [ ] Explain each indicator and its limitations in the interface.
- [ ] Add clearer methodology for any composite research score.
- [ ] Improve comparison summaries and chart labelling.
- [ ] Distinguish company fundamentals from market momentum.

### Paper portfolio
- [ ] Test buy, sell, reset, and fractional-share edge cases.
- [ ] Improve transaction history and portfolio snapshots.
- [ ] Add exportable paper-trading records.
- [ ] Add safeguards against accidental duplicate actions.

### Documentation
- [ ] Document local setup and configuration.
- [ ] Explain data-provider limitations and attribution.
- [ ] Publish a clear non-advice disclaimer in the interface.

## Safety and scope

StockPilot AI is an educational and software-development experiment. It should not be used as the sole basis for investment decisions. No real-money trading or brokerage integration is implied by this project page.

---

*Status: prototype / experiment. Features and roadmap items should be rechecked against the current code before being described as complete.*
