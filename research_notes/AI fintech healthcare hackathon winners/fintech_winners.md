# AI + Fintech Hackathon Winners (2023-2026)

> **How this was researched:** about 25 web searches. Fetching full pages failed for most hosts in this session: coinbase.com, mastercard.com, arc.io, dtcc.com and crypto.news all returned "host not allowed". So most details below come from **search-result snippets of the primary pages**, not full-page reads. Every entry has a verification flag:
> - **[V]**: the placement is stated in a primary or organizer source snippet.
> - **[P]**: the placement is partly verified: the snippet is ambiguous, or the source is self-reported (for example LinkedIn).
> - **[U]**: the project appeared, but its prize or placement was not confirmed.
>
> Where a stack or a "demo standout" is not given in a source, the entry says "not stated". Nothing was filled in from guesswork.

## Q1: Which AI fintech projects won top or track prizes at Devpost, MLH, ETHGlobal and sponsor hackathons? (the catalog)

### Takeaway
Most of the *verifiable* AI-fintech wins from 2024-2026 come from **sponsor-run and crypto hackathons**: ETHGlobal, Coinbase CDP, Circle/Arc, Chainlink, SKALE, Mastercard/XRPL, DTCC/FINOS and BNB Chain. Few come from big university Devpost events. Across these, the clearest winning patterns are agent-to-agent payments, autonomous agents with hard safety guardrails, and back-office/RegTech problems (settlement, AML, regulatory monitoring). I could not confirm any named AI-fintech grand-prize winner at TreeHacks, HackMIT, PennApps, CalHacks, HackHarvard, MHacks, HackGT or Hack the North.

### Cited Findings: catalog (most recent first)

**2026**

1. **Wraps**: Mastercard Agentic Finance Challenge, 1st place ($6,000 bounty), at the XRP Ledger Hackathon. This was the ~36-hour kickoff to Ripple's Swell conference, with 70 submissions from 179 hackers and $40K+ in prizes from Mastercard, Quicknode, AWS and Ledger. Mastercard judge Michael Broderick (VP Digital Assets) said the winners focused on "the real opportunity" with **micropayments**. Two other projects got early access to Mastercard's "Agent Pay for Machines" payment facilitator; they are not named. The problem and stack are not detailed in the snippet. **[V]** — [Mastercard story](https://www.mastercard.com/global/en/news-and-trends/stories/2026/36-hours-to-build-trust-in-machine-driven-commerce.html)
2. **maki**: ETHGlobal Cannes 2026 (April), top-10 finalist. It is an AI agent for onchain DeFi whose **private keys are locked in hardware the model cannot reach**. That is a security-first answer to "can you trust an LLM with money?" **[V]** — [ETHGlobal on X](https://x.com/ETHGlobal/status/2040805013937877297?lang=en); [crypto.news](https://crypto.news/ai-agents-privacy-and-prediction-markets-define-ethglobal-cannes-2026-finalists/)
3. **ALMA**: ETHGlobal Cannes 2026 finalist. It is an automated liquidity-management agent for Uniswap positions. **[V]** — [ETHGlobal on X](https://x.com/ETHGlobal/status/2040805013937877297?lang=en); [crypto.news](https://crypto.news/ai-agents-privacy-and-prediction-markets-define-ethglobal-cannes-2026-finalists/)
4. **Défi**: ETHGlobal Cannes 2026 finalist. It is a gamified 1v1 live DeFi trading platform; whether it has an AI component is not confirmed. crypto.news headlined the finalist cohort as defined by "AI agents, privacy and prediction markets". **[V finalist / U AI]** — [crypto.news](https://crypto.news/ai-agents-privacy-and-prediction-markets-define-ethglobal-cannes-2026-finalists/)
5. **C.E.S.T.A Agent**: Arc track at ETHGlobal Cannes 2026, "Best Chain-Abstracted USDC Apps" winner. It is a **voice-first** AI: friends pool USDC on Arc, and **Claude** plans and manages a road trip by voice. On-chain USDC is bridged to **virtual credit cards** so it can be spent at ordinary merchants. The Arc track had 142 builders and 69 teams; judging criteria were bounty alignment, solution quality, technical depth and creativity. **[V]** — [Arc blog](https://www.arc.io/blog/meet-the-arc-track-winners-from-ethglobal-cannes-hackathon-and-what-we-learned)
6. **PayMate**: Arc track winner at ETHGlobal Cannes 2026 (exact track unclear in the snippet). It is a programmable USDC credit pool: payment providers borrow instantly and investors earn yield. **Four AI agents pay each other for services** via Circle Nanopayments. **[P]** — [Arc blog](https://www.arc.io/blog/meet-the-arc-track-winners-from-ethglobal-cannes-hackathon-and-what-we-learned)
7. **SentinelCRE**: Chainlink Convergence 2026, DeFi & Tokenization track winner. It is an autonomous **guardian agent** for vaults and protocols. It combines onchain policy checks, behavioral anomaly scoring and a **"dual-AI consensus" step**, and guardian contracts plus Chainlink CRE workflows can freeze or challenge agent behavior. Convergence had 3,000+ participants and 500+ submissions. **[V]** — [Chainlink blog](https://blog.chain.link/convergence-hackathon-winners); [blockchain.news](https://blockchain.news/news/chainlink-convergence-hackathon-winners-cre-enterprise)
8. **SettleKit**: Chainlink Convergence 2026, AI track winner. It is an "Agentic Cross-Chain Settlement SDK for DeFi". **[V]** — [Chainlink winners](https://chain.link/hackathon/winners)
9. **AI Financial Workspace Legos + Ghost Privacy**: Chainlink Convergence 2026, DeFi 2nd place. It routes private bets through Chainlink private transactions and uses **Gemini to resolve market outcomes**. **[V]** — [Chainlink blog](https://blog.chain.link/convergence-hackathon-winners)
10. **Superpage**: SF Agentic Commerce x402 Hackathon (SKALE, with Google, Coinbase, Virtuals and others; recap dated Feb 25, 2026). It took 1st place in the Coinbase track, "Agentic Tool Usage on x402", as infrastructure connecting AI agents to e-commerce through autonomous payments. Other placings: SKALE track 1st was **World of Geneva**, 2nd **Pixie**; **Moltbet** (a prediction market for autonomous agents) placed 2nd in one version of the recap. Two recap versions disagree. The event had 324 registered hackers, 86 builds, 275k+ onchain transactions and $50K+ in prizes. **[V Superpage / P others]** — [SKALE recap](https://blog.skale.space/blog/san-francisco-agentic-commerce-x402-hackathon-recap-winners); [skale.space version](https://skale.space/blog/san-francisco-agentic-commerce-x402-hackathon-recap-winners)
11. **NewsFacts** (on-site 1st) and **RSoft Agentic Bank** (online 1st): Agentic Commerce on Arc AI Hackathon (lablab.ai with Circle/Arc, January 2026, about 1,200 builders). No details on the problem or stack were found. **[V placement / U details]** — [lablab.ai blog](https://lablab.ai/blog/agentic-commerce-on-arc-ai-hackathon)
12. **TNG Digital FinHack 2026 (Malaysia)**: 1st place, per a self-reported LinkedIn post. The project details were not captured. **[P]** — [LinkedIn](https://my.linkedin.com/in/carmen-liew-jw)
13. **DTCC Innovate.DTCC Industry-Powered AI Hackathon 2026** (Feb 23-27, 2026; tracks: GenAI for Finance, Client Experience & Conversational AI, Regulatory Compliance). Winners are onboarded into FINOS, but **the winner names could not be retrieved** because the page was blocked. **[U]** — [DTCC](https://www.dtcc.com/insights/2026/innovate.dtcc-2026-industrypowered-ai-hackathon-winners)

**2025**

14. **Tiba: AI Medical Billing Assistant**: 1st place, AI Agents on Arc with USDC (lablab.ai, Oct 27 to Nov 9, 2025; 2,416 participants, 245 teams, 95 projects). It sits where fintech meets healthcare: AI-driven billing settled in USDC. 2nd was **Arc Pay**; 3rd was **SOLRARC**, "AI-managed USDC-settled real-world assets". **[V]** — [lablab.ai article](https://lablab.ai/blog/building-the-future-of-intelligent-finance-ai-agents-arc-usdc-hackathon); [lablab live results](https://lablab.ai/ai-hackathons/ai-agents-arc-usdc/live)
15. **payload.exchange**: ETHGlobal Buenos Aires 2025 finalist. It is an **x402 proxy** that lets sponsors pay for a user's or agent's API calls in exchange for user actions, a sponsored-payments twist on agent micropayments. **[V]** — [ETHGlobal showcase](https://ethglobal.com/showcase/payloadexchange-x07pi)
16. **DeFlow**: ETHOnline 2025 finalist. It is an AI-driven DeFi automation platform that turns **natural language into executable onchain workflows**. **[P]**: finalist status comes from the project page. — [ETHGlobal showcase](https://ethglobal.com/showcase/deflow-hoauz)
17. **DynaVest**: ETHGlobal Taipei 2025 finalist. It is a DeFi strategy agent that executes, optimizes and adapts strategies to the user's risk profile. **[P]** — [ETHGlobal showcase](https://ethglobal.com/showcase/dynavest-8noha)
18. **Coinbase "Agents in Action" Hackathon** (May 14 to Jun 26, 2025; Devfolio; Demo Day July 10 at the AWS Loft):
    - **Best Use of x402 + CDP Wallet:** **Cash Drive** ($3,000) and **Snack Money API** ($1,500).
    - **Coinbase-track header:** lists **Uniicon** ($1,000), **AI402** ($700) and **CollabraChain** ($300).
    - **AWS-track finalists** ($5K in AWS Activate credits each): xARP, Imperfect Coach, Uniicon, Agora.dev, CollabraChain, TrueCast API, FastAPI x402 w/Payouts.

    The Coinbase page itself is internally inconsistent, and no project descriptions were retrieved. **[P]** — [Coinbase winners post](https://www.coinbase.com/developer-platform/discover/launches/agents-in-action-winners); [Devfolio prizes](https://cdp-agentkit-hackathon.devfolio.co/prizes)
19. **Xypher (Deutsche Bank team)**: Innovate.DTCC AI-Powered Hackathon (Feb 2025), bronze prize plus a $40K FINOS grant. It is an AI-powered **trade settlement** system that combines trade verification, error detection and liquidity optimization. **[V]** — [DTCC](https://www.dtcc.com/insights/2025/dtcc-announces-winners-from-first-ai-powered-hackathon)
20. **Cipher Sentinel (Duke University)**: Innovate.DTCC 2025, Best Academic Team ($40K). It does AI-powered **AML for digital wallets**. **[V]** — [DTCC](https://www.dtcc.com/insights/2025/dtcc-announces-winners-from-first-ai-powered-hackathon); [Duke Pratt](https://masters.pratt.duke.edu/news/duke-engineering-students-awarded-for-ai-powered-anti-money-laundering)
21. **Team CIBC**: Innovate.DTCC 2025, gold prize. It is a centralized AI platform that streamlines retrieval of **regulatory updates** (RegTech). The event had 250+ participants, 35 teams and 46 organizations, and DTCC committed $250K+ in grants through FINOS. **[V]** — [FINOS blog](https://finos.org/blog/ai-strategic-initiative-series-innovate-dtcc-ai-hackathon); [DTCC](https://www.dtcc.com/dtcc-connection/articles/2025/april/02/dtcc-announces-winners-from-first-ai-powered-hackathon)
22. **Neural Alpha (ClipX)**: BNB Hack: AI Trading Agent Edition, 1st place in the Autonomous Trading Agents track. **[V placement / U details]** — [BNB Chain blog](https://www.bnbchain.org/en/blog/meet-the-winners-of-bnb-hack-ai-trading-agent-edition)
23. **YieldCoin**: Chainlink Chromion Hackathon 2025, $35K Grand Prize, in the DeFi yield category. It is not confirmed to be AI-centric. **[V prize / U AI]** — [Chainlink Chromion winners](https://blog.chain.link/announcing-the-chainlink-chromion-hackathon-winners/)
24. **TradeSage AI**: Google ADK (Agent Development Kit) Hackathon 2025, honorable mention. It is a multi-agent financial analysis platform built on ADK, Agent Engine, Cloud Run and Vertex AI. **[V]** — [Google Cloud blog](https://cloud.google.com/blog/products/ai-machine-learning/adk-hackathon-results-winners-and-highlights)
25. **Finny AI**: NatWest Group and Google Cloud **NextGenHack**, hosted by the Edinburgh Centre for Financial Innovation, winner. It is an AI banking companion: a mobile-first web app with **Gemini**, deployed on **Cloud Run**. The challenge areas were fraud detection, ethical and inclusive banking, and AI customer service. The prize was a meeting with NatWest leadership. Its feature list was truncated in the source, and the year is likely 2025 but not confirmed. **[V]** — [Edinburgh Business School](https://www.business-school.ed.ac.uk/about/news/nextgenhack)
26. **GIC #CodeToImpact 2025** (Singapore, September): 1st place, per a self-reported post that mentions AI features. Project details were not captured. **[P]** — [LinkedIn](https://sg.linkedin.com/in/adele-quah)
27. **AI-Powered Automated KYC/KYB Refresh Helper with Risk-Based Triggers**: 1st place at an internal Paynetics AI hackathon (Bulgaria), per a self-reported post. **[P]** — [LinkedIn](https://bg.linkedin.com/in/tsveta-serafimova)
28. **Candor**: winner of an "AI fintech hackathon" (event not named), per a self-reported post. It is a conversational robo-advisor that helps **Spanish retail investors** move "from fear and confusion to confident first investments". **[P]** — [LinkedIn](https://co.linkedin.com/in/daniel-q-7ab257139)
29. **Rexi** (1st) and **ARCTA** (2nd): Columbia Business School AI Startup Challenge 2025, "Future of Finance". This is a pitch competition rather than a hackathon, and no details were retrieved. **[V placement / U details]** — [Columbia Business School](https://business.columbia.edu/lang/news-and-announcements/ai-startup-challenge-2025)

**2024**

30. **Industry.ai**: ETHGlobal Bangkok 2024 finalist. It is a multi-agent orchestration platform with a trading-specialist agent that works with Uniswap. **[V]** — [ETHGlobal showcase](https://ethglobal.com/showcase/industry-ai-4w3vy)
31. **Mamoriko**: Coinbase CDP AI Hackathon, 1st place (likely late 2024 or early 2025; the date was not confirmed). It is an AI agent project. 2nd was **TweetBounty**; 3rd was an AgentKit chatbot. **[P]** — [ChainCatcher](https://www.chaincatcher.com/en/article/2165642)
32. **OneRadar (FPL Technologies / OneCard)**: RBI HaRBInger 2024, winner. It is an app for **real-time fraud prediction, detection and prevention** in financial transactions. HaRBInger is a regulator-run global hackathon. **[V]** — [Devdiscourse](https://www.devdiscourse.com/article/business/3217613-rbis-harbinger-2024-hackathon-crowns-innovators-in-fintech)
33. **Learn2Finance, AP Genie, Tradefidence**: highlighted projects at the OpenBB-sponsored FinTech AI Hackathon run with MindsDB (blog dated Jan 30, 2024). Exact placings were not shown.
    - **Learn2Finance:** curates equity portfolios using OpenBB prices and news, and explains price swings.
    - **AP Genie:** connects brokerage accounts and uses MindsDB to query OpenBB and Wikipedia.
    - **Tradefidence:** analyzes a user's trade history and algo strategy to improve trading.

    **[P]** — [OpenBB blog](https://openbb.co/blog/highlights-from-the-openbb-sponsored-fintech-ai-hackathon); [Devpost FinTech AI (MindsDB)](https://fintech-ai.devpost.com/)
34. **DebtShield** (Best Overall Hack) and **AdvisorIQ** (Best Rookie Hack): "The FinTech Hackathon" on Devpost. The year and details were not confirmed. **[P]** — [Devpost gallery](https://the-fintech-hackathon.devpost.com/project-gallery)

**Event context with no named winner retrieved**
- **Gemini API Developer Competition (winners announced Nov 2024):** no finance app won a category. Best Overall was **Jayu**, a personal assistant. **Prospera**, which won Most Useful and Best Flutter App, is a sales-coaching tool, not fintech. — [Google Developers Blog](https://developers.googleblog.com/en/announcing-the-winners-of-the-gemini-api-developer-competition/)
- **Capital One "Best Financial Hack":** this recurring track runs at Bitcamp 2025/2026, HackNYU 2025, HackNC 2024, MadHacks 2024, DivHacks 2025, HackGT 12 and others. Prizes are small, $200-$300 gift cards per member, and teams typically use the **Nessie mock-banking API**. The individual winners were not retrieved. — [Bitcamp 2026](https://bitcamp-2026.devpost.com/); [HackNYU 2025](https://hacknyu-2025.devpost.com/); [MadHacks 2024](https://madhacks.devpost.com/)
- **Hack the North 2025:** had a "Rox: Best AI Agent" prize asking for agents that handle messy real-world data "such as financial records". The winners were not retrieved. — [Devpost](https://hackthenorth2025.devpost.com/)
- **Open Source in Finance Hackathon NYC 2025** (FINOS, hosted by AWS): the winners are not in the snippets. — [FINOS recap](https://www.finos.org/blog/open-source-in-finance-hackathon-nyc-2025-recap)
- **PayPal AI Hackathon** (Devpost): winners were "to be announced" at search time. — [Devpost](https://paypalaihackathon.devpost.com/)

### Inferences
- The number of crypto and agent-payments winners partly reflects which organizers publish winner write-ups, not only what wins. Big university events rarely publish AI-fintech-specific winner lists, and their Devpost galleries were not reachable for deep inspection.
- Sponsor hackathons run by market infrastructure firms (DTCC, NatWest, RBI) reward **unglamorous back-office problems**: settlement, AML, regulatory change and fraud. They also back winners with real grants ($40K FINOS grants) rather than gift cards.

### Gaps
- No verified AI-fintech **grand-prize** winner was found for TreeHacks, HackMIT, PennApps, CalHacks, HackHarvard, MHacks, HackGT or Hack the North for 2023-2026. The next step is to filter each event's Devpost gallery by "Winner", which needs devpost.com page fetching.
- These programs were not covered: JPMorgan Code for Good (whose winners are nonprofit-focused, not fintech), Goldman Sachs, Visa, Wells Fargo, Citi, Stripe, Plaid, Money20/20, Microsoft and OpenAI/Anthropic-hosted finance hackathons. No winners were retrieved within the budget.
- The DTCC 2026 winners, the full Mastercard/XRPL list and the Coinbase Agents in Action project descriptions all sit on pages this session could not fetch.

## Q2: What did winners post on LinkedIn about why they won?

### Takeaway
Few LinkedIn posts state *why* a team won. Those that do stress a **narrow, named user segment**, a **working end-to-end MVP on the sponsor's stack**, and real **domain-specific workflows** such as KYC refresh triggers and settlement. Most posts are celebratory and give little reasoning.

### Cited Findings
- **Candor's** post frames its win around a specific persona and emotional journey: Spanish retail investors moving "from fear and confusion to confident first investments". — [LinkedIn](https://co.linkedin.com/in/daniel-q-7ab257139)
- **The Paynetics winner** was a compliance-ops tool: automated KYC/KYB refresh with **risk-based triggers**. It is an internal workflow, not a consumer app. — [LinkedIn](https://bg.linkedin.com/in/tsveta-serafimova)
- **The NatWest NextGenHack winners** describe their win as shipping an MVP mobile web app **integrating Gemini and deployed on Cloud Run** in one day. They used the sponsor's own stack end to end, and wrote "somehow, we'd won". — [Edinburgh Business School](https://www.business-school.ed.ac.uk/about/news/nextgenhack)
- **The Mastercard judge's** reasoning: the winners focused on "the real opportunity" with micropayments. In other words, a concrete business model beat a flashy demo. — [Mastercard](https://www.mastercard.com/global/en/news-and-trends/stories/2026/36-hours-to-build-trust-in-machine-driven-commerce.html)
- A LinkedIn post about an agent-payments final says "all 10 finalist teams proved it with **real on-chain transactions**". A2AHouse placed second; the event was not named. — [LinkedIn](https://kr.linkedin.com/in/jeong-woo-lee)
- **Judge commentary outside finance:** at a Lazada hackathon, a modest idea won because of strong supporting analysis and impact estimates, not ambition. — [Eugene Yan](https://eugeneyan.com/writing/evaluating-ideas-at-a-hackathon/). A JetBrains post written from the judging table (June 2026) also exists, but its content was not retrieved. — [JetBrains blog](https://blog.jetbrains.com/ai/2026/06/how-to-win-a-hackathon-notes-from-the-judging-table/)

### Inferences
- The repeated message is *proof over promise*: live transactions, a deployed URL, real sponsor APIs and quantified impact.

### Gaps
- LinkedIn post bodies could not be fetched, so the claims rest on snippets only. No large sample of "why we won" reasoning was obtained.

## Q3: Which agentic-AI finance projects won in 2025-2026?

### Takeaway
Agentic payments became the **dominant winning theme in 2025-2026**. That covers x402 HTTP micropayments, agent wallets, agent-to-agent USDC nanopayments and agents that bridge to card rails. In 2026 the edge moved from "an agent that can pay" to **"an agent that can pay safely"**: hardware-isolated keys, guardian agents, dual-AI consensus and policy checks.

### Cited Findings
- **x402 / agent micropayments:**
  - **Superpage** (SKALE SF x402, Coinbase-track 1st) — [SKALE](https://blog.skale.space/blog/san-francisco-agentic-commerce-x402-hackathon-recap-winners)
  - **Cash Drive** and **Snack Money API** (Coinbase Agents in Action, Best x402 + CDP Wallet) — [Coinbase](https://www.coinbase.com/developer-platform/discover/launches/agents-in-action-winners)
  - **payload.exchange** (ETHGlobal Buenos Aires 2025 finalist) — [ETHGlobal](https://ethglobal.com/showcase/payloadexchange-x07pi)
  - **Wraps** (Mastercard Agentic Finance Challenge 1st, micropayments focus) — [Mastercard](https://www.mastercard.com/global/en/news-and-trends/stories/2026/36-hours-to-build-trust-in-machine-driven-commerce.html)
- **Agent-to-agent economies:**
  - **PayMate**: four agents paying each other with Circle Nanopayments — [Arc](https://www.arc.io/blog/meet-the-arc-track-winners-from-ethglobal-cannes-hackathon-and-what-we-learned)
  - **RSoft Agentic Bank** (Agentic Commerce on Arc, online 1st) — [lablab](https://lablab.ai/blog/agentic-commerce-on-arc-ai-hackathon)
- **Agents that bridge crypto to the real world:**
  - **C.E.S.T.A**: Claude voice agent, from a USDC pool to virtual credit cards — [Arc](https://www.arc.io/blog/meet-the-arc-track-winners-from-ethglobal-cannes-hackathon-and-what-we-learned)
  - **Tiba**: medical billing settled in USDC — [lablab](https://lablab.ai/blog/building-the-future-of-intelligent-finance-ai-agents-arc-usdc-hackathon)
  - **SOLRARC**: AI-managed RWAs — [lablab](https://lablab.ai/blog/building-the-future-of-intelligent-finance-ai-agents-arc-usdc-hackathon)
- **Safety and guardrails for financial agents (2026):**
  - **maki**: hardware-isolated keys — [ETHGlobal/X](https://x.com/ETHGlobal/status/2040805013937877297?lang=en)
  - **SentinelCRE**: anomaly scoring, dual-AI consensus, freeze/challenge — [Chainlink](https://blog.chain.link/convergence-hackathon-winners)
- **Autonomous DeFi and trading agents:**
  - **ALMA** (Uniswap LP management) — [ETHGlobal/X](https://x.com/ETHGlobal/status/2040805013937877297?lang=en)
  - **SettleKit** (agentic cross-chain settlement) — [Chainlink](https://chain.link/hackathon/winners)
  - **DeFlow** (NL to onchain workflow) — [ETHGlobal](https://ethglobal.com/showcase/deflow-hoauz)
  - **DynaVest** — [ETHGlobal](https://ethglobal.com/showcase/dynavest-8noha)
  - **Neural Alpha** (BNB AI Trading Agent 1st) — [BNB Chain](https://www.bnbchain.org/en/blog/meet-the-winners-of-bnb-hack-ai-trading-agent-edition)
- **Scale of the agent-payments hackathon circuit:**
  - SF x402: 324 hackers, 86 builds, 275k+ onchain transactions — [SKALE](https://blog.skale.space/blog/san-francisco-agentic-commerce-x402-hackathon-recap-winners)
  - Arc/USDC agents: 2,416 participants — [lablab](https://lablab.ai/ai-hackathons/ai-agents-arc-usdc/live)
  - Agentic Commerce on Arc: about 1,200 builders — [lablab](https://lablab.ai/blog/agentic-commerce-on-arc-ai-hackathon)
  - An x402 Agentic Commerce hackathon also ran in Berlin (Algorand) — [Algorand](https://algorand.co/blog/agentic-commerce-x402-hackathon-berlin-recap)

### Inferences
- Card networks are now sponsoring agent-payment bounties (Mastercard's "Agent Pay for Machines"). That suggests **agent payments with trust, identity and authorization** is a theme that traditional-finance judges will also reward, not just crypto judges.
- By 2026 a bare "agent with a wallet" is likely table stakes in crypto-hackathon fields. Standouts add **guardrails, a real-world off-ramp (cards, billing) or a multi-agent economy**.

### Gaps
- The source pages that would explain *why* judges chose each agentic winner (Arc's "what we learned" section, Coinbase's write-ups) could not be fetched.

## Q4: Which themes are overused, and which stood out as fresh?

### Takeaway
Generic "AI chatbot for X" assistants, budgeting/expense-categorizer apps, stock-price predictors and Kaggle-style credit-card-fraud classifiers are the most commonly submitted finance ideas, and they rarely show up as top prizes. They do still win when tied to a sponsor stack and a narrow persona. Fresh, prize-winning themes include agent payments with safety rails, B2B back-office automation (settlement, regulatory monitoring, KYC refresh), AML for new rails (digital wallets), and crossover use cases like medical billing.

### Cited Findings
- **Generic chatbots:** a 2026 hackathon-advice post lists "AI chatbot for X" among ideas judges are tired of seeing, calling it generic. This is one blog's opinion, not a survey of judges. — [Reskilll](https://reskilll.com/blogs/wp-json/wp/v2/posts/297)
- **Budgeting apps:** personal budget planners and AI expense classifiers appear as stock "finance hackathon ideas" in idea-list guides, which signals saturation. — [PlacementPreparation](https://www.placementpreparation.io/blog/?p=17976)
- **Stock predictors:** one stock-chatbot team admitted it could not reliably forecast prices and pivoted to factual Q&A. That is a known failure mode judges will probe. — [Stock Bot](https://sites.google.com/view/stock-bot/home)
- **Fraud classifiers:** basic ML credit-card-fraud detectors (for example "Credit Card Detection Fraud" at ShellHacks 2024) appear in galleries without evidence of winning. Meanwhile, fraud challenges keep being posted by sponsors (BNY at ShellHacks, HackUNT). — [ShellHacks 2024 gallery](https://shellhacks2024.devpost.com/project-gallery?page=6); [HackUNT 2024](https://hackunt-2024.devpost.com/)
- **Gemini finance assistants:** projects like FinWise (a student financial advisor) and Finsight appear in galleries with no evidence of prizes. And no finance app won a category in the 2024 Gemini API Developer Competition. — [Devpost FinWise](https://devpost.com/software/ai-financial-advisor-for-students); [Google](https://developers.googleblog.com/en/announcing-the-winners-of-the-gemini-api-developer-competition/)
- **Fresh themes that won:**
  - Trade settlement with liquidity optimization (Xypher) — [DTCC](https://www.dtcc.com/insights/2025/dtcc-announces-winners-from-first-ai-powered-hackathon)
  - Regulatory-update retrieval (CIBC) — [FINOS](https://finos.org/blog/ai-strategic-initiative-series-innovate-dtcc-ai-hackathon)
  - Wallet AML (Cipher Sentinel) — [Duke](https://masters.pratt.duke.edu/news/duke-engineering-students-awarded-for-ai-powered-anti-money-laundering)
  - Medical billing on stablecoin rails (Tiba) — [lablab](https://lablab.ai/blog/building-the-future-of-intelligent-finance-ai-agents-arc-usdc-hackathon)
  - Hardware-isolated agent keys (maki) — [X](https://x.com/ETHGlobal/status/2040805013937877297?lang=en)
  - Guardian agents (SentinelCRE) — [Chainlink](https://blog.chain.link/convergence-hackathon-winners)
  - Voice agent that bridges to card rails (C.E.S.T.A) — [Arc](https://www.arc.io/blog/meet-the-arc-track-winners-from-ethglobal-cannes-hackathon-and-what-we-learned)

### Inferences: patterns in what wins
1. **Ride the sponsor's newest primitive.** Winners lean on x402, Circle Nanopayments, Chainlink CRE, Agent Pay, Gemini plus Cloud Run, or the ADK, and track prizes reward depth on that stack.
2. **Show proof, not slides.** Real onchain transactions, a deployed app and live micropayments.
3. **Safety and trust as the feature.** The 2026 agent winners make "AI touching money" auditable, constrained or reversible.
4. **Go narrow and B2B.** Back-office problems (settlement, regulatory change, KYC refresh, AML) win at institution-sponsored events with large grants.
5. **Bridge worlds.** Crypto to cards, finance to healthcare billing, chat to settlement.
6. **Avoid or reframe** generic budgeting chatbots, price predictors and Kaggle fraud models. If you build one, tie it to a specific underserved persona (like Candor's first-time Spanish investors) and a measurable outcome.

### Gaps
- No primary source quotes judges at major Devpost events saying they are "tired of" budgeting bots or stock predictors. The saturation claim rests on blog commentary and how often these ideas appear in galleries.
