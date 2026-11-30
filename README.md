[README.md](https://github.com/user-attachments/files/35614241/README.md)
# TruckFlow AI

**A multi-agent dispatch prototype for small and mid-sized U.S. trucking carriers.**
Five AI agents work as one connected workflow, from an available truck to a booked, documented load, with a human dispatcher approving every high-impact step.

![Status](https://img.shields.io/badge/status-prototype-8B3A3A?style=flat-square)
![Data](https://img.shields.io/badge/data-simulated_demo-B5736F?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

<!-- Add a screenshot here: the guided demo at the Load Intelligence stage -->
<!-- ![TruckFlow AI demo](./screenshots/load-intelligence.png) -->

---

## The problem

Dispatchers at small carriers spend hours every day on repetitive work: searching load boards, analyzing rates, negotiating with brokers, re-entering load details and chasing paperwork and proof of delivery. That time is taken away from the decisions that actually need a human.

## What I built

A SaaS prototype in which five specialized agents hand work to each other as one workflow:

| Agent | Role |
|---|---|
| **Load Hunter** | Finds and ranks candidate loads for an available truck |
| **Load Intelligence** | Scores the best load on effective rate per mile, deadhead and lane fit, and recommends a counteroffer |
| **Rate Negotiator** | Drafts the broker message and checks the broker's reply against the carrier's floor rate |
| **Operations Coordinator** | Tracks pickup, transit, delivery and proof of delivery |
| **Document AI** | Extracts the rate confirmation and updates the load record |

## How it works

1. **Input:** a truck becomes available (e.g. Truck #27, Dry Van, Dallas, with lane and rate preferences).
2. **Find and analyze:** Load Hunter ranks loads; Load Intelligence scores the best one and recommends a counter.
3. **Negotiate:** Rate Negotiator drafts the broker message. The dispatcher approves it before it is sent, then reviews the broker's response.
4. **Operate:** after booking, Operations Coordinator tracks the load and Document AI processes the paperwork.
5. **Output:** a booked, documented load, with human approval at every high-impact step.

## Key features

- **Manager Mode** (fleet-wide command center) and **Operator Mode** (focused approval queue)
- **12-stage guided demo** (about 75 seconds) with play, pause, restart and spoken narration
- Interactive pages for loads, fleet, agents, operations, documents, analytics, pricing and architecture
- **Human-in-the-loop approval** for booking and all outbound communication
- An `AgentService` interface that separates simulated agent logic from the UI, so a real AI backend can be plugged in later

## Tech stack

- **Frontend:** TypeScript, React 18, Next.js 14
- **UI:** Tailwind CSS (custom navy, charcoal and teal design system), Lucide icons, custom SVG truck illustration
- **Browser APIs:** Web Speech API for demo narration
- **Built with:** Claude as an AI coding assistant
- **Earlier version:** a single-file HTML prototype (React, Tailwind and Babel via CDN)

## Status and honest limits

This is a **prototype running on simulated data**, clearly labeled as demo mode in the app.

- The app does **not** call an AI API yet; agent behaviour is simulated.
- Figures shown in the app (time saved, revenue protected, pricing) are **demo values**, not measured results.
- The Broker Check panel uses demo data only.

### Roadmap

- [ ] Upgrade Next.js to the latest patched 14.2.x release and complete a production build
- [ ] Connect a real Claude-powered agent backend through `AgentService`
- [ ] Integrations: load boards, TMS, email/SMS, maps, document storage, accounting
- [ ] Authentication, multi-tenant workspaces and billing
- [ ] Verified broker checks

## Why I built it

I wanted to show how a multi-agent system could take repetitive dispatch work off a small team while keeping a person in control of every decision that costs money or reaches a customer.

---

Built by **[Faryal Shahzad](https://github.com/faryal-shahzad)** · [LinkedIn](https://www.linkedin.com/in/faryalshahzad)
