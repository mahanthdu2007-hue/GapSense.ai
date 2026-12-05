# Hackathon Judging Playbook: What Wins AI Hackathons (2023-2026), with a Fintech and Healthcare Lens

Method note: These notes come from web search result excerpts collected on 2026-12-05. Full-page fetches failed for dev.to, medium.com, bolt.new and news.ycombinator.com because those hosts are blocked in this session's network settings, so quotes from them are search-engine excerpts, not verified full-text reads. No search surfaced Reddit threads or primary YC/a16z essays. Treat secondary blogs (vendor and coaching sites) as opinion, not data.

## 1. Published judging rubrics and their weights

### Takeaway
Most major hackathons score 3-6 criteria, usually equally weighted: technical complexity or execution, creativity or originality, impact or usefulness, design or UX, completeness, and sometimes presentation. AI-company hackathons from 2025-2026, especially Google/Kaggle, explicitly overweight **impact (40%)** and judge mainly from the **video**. MLH explicitly does not score the pitch.

### Cited Findings
**Devpost**
- Devpost's typical criteria are "technological implementation, ease of use, demonstration, potential impact, quality of the idea, and design." It also advises that "if you can't explain how to use your project in a sentence or two, it might be too complicated." — [Devpost blog: Understanding hackathon submission and judging criteria](https://info.devpost.com/blog/understanding-hackathon-submission-and-judging-criteria)
- Devpost Help Center: "judging criteria is usually weighted equally and this is how the Devpost judging platform is set up." — [Devpost Help: Judging & public voting](https://help.devpost.com/article/64-judging-public-voting)
- Judges often watch the demo video first. Videos usually run about 3 minutes, and a private video can't be judged. — [Devpost: 6 Tips for making a winning hackathon demo video](https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video)

**MLH**
- MLH's standard rules use four equally weighted criteria. The Technology criterion asks how technically impressive the hack is, whether the problem was difficult, and whether it used a clever technique or many components. — [MLH standard hackathon rules (GitHub)](https://github.com/MLH/mlh-policies/blob/main/standard-hackathon-rules.md); [MLH Rules.md](https://github.com/MLH/mlh-hackathon-rules/blob/master/Rules.md)
- MLH strongly encourages demos and discourages pitches. Judges do not score pitch quality or the idea itself. — [MLH Rules.md](https://github.com/MLH/mlh-hackathon-rules/blob/master/Rules.md)
- MLH recommends science-fair-style judging, with every team demoing in round 1. Judges can't review a whole repo, so key evidence belongs in the demo, the project description and the top of the README. — [MLH Hackdays guide: Project Submissions and Judging](https://hackdays-guide.mlh.com/run-your-event/project-submissions)
- Some MLH-branded events use their own sets. For example, Hacks for Hackers scores Completion, Originality, Theme, Learning, Design and Technology. — [Hacks for Hackers Devpost](https://hacks-for-hackers.devpost.com/)

**TreeHacks (Stanford)**
- TreeHacks 2026 judged projects on creativity, technological complexity and social impact. — [Stanford Daily, Feb 15 2026](https://stanforddaily.com/2026/02/15/12th-annual-treehacks/)
- The 2026 Devpost page frames creativity as "wow" and technical complexity as "beautiful code or hardware under the hood." The page snippet I saw did not show social impact. — [TreeHacks 2026 Devpost](https://treehacks-2026.devpost.com/)
- TreeHacks 2025 used technical complexity, creativity, functionality and UI/UX design. — [TreeHacks 2025 Devpost](https://treehacks-2025.devpost.com/)
- Sponsor tracks publish their own weights. For example, Fetch.ai at TreeHacks 2026 weighted Functionality & Technical Implementation at 25%, Use of Fetch.ai Technology at 20%, and Innovation & Creativity at 20%. — [Fetch.ai TreeHacks 2026 hackpack](https://innovationlab.fetch.ai/events/hackathons/tree-hacks-2026/hackpack)

**ETHGlobal**
- ETHGlobal uses five categories: Technicality, Originality, Practicality, Usability (UI/UX/DX) and WOW Factor. Practicality asks whether the project is complete and whether its target audience could use it today. WOW is "the catch-all for anything unique or impressive." — [ETHGlobal LFGHO details](https://ethglobal.com/events/lfgho/info/details)
- Round 1 is async screening, and typically only the top ~20% of projects advance to live judging. — [ETHGlobal LFGHO details](https://ethglobal.com/events/lfgho/info/details)
- Devfolio's judging guide mirrors the same five criteria. — [Devfolio guide: judging](https://guide.devfolio.co/docs/guide/judging)

**Smart India Hackathon (SIH)**
- Official criteria: "novelty of the idea, complexity, clarity and details in the prescribed format, feasibility, practicability, sustainability, scale of impact, user experience and potential for future work progression." — [SIH Student FAQs](https://sih.gov.in/letters/Student%20FAQs.pdf); [SIH 2020 idea submission process](https://www.sih.gov.in/pdf/IdeasubmissionprocessSIH2020.pdf)
- SIH publishes no weights. This is according to a secondary source. — [Masai School](https://www.masaischool.com/resources/hackathon-project-ideas-2027)

**Google / Kaggle (AI-company hackathons)**
- Gemini 3 "Vibe Code with Gemini 3 Pro in AI Studio" (Dec 2025): Impact 40%, Technical Depth & Execution 30%, Presentation Quality 10%. Third parties add Creativity 20%. The video is the primary lens, and only the first 2 minutes are reviewed. — [Kaggle Gemini 3](https://www.kaggle.com/competitions/gemini-3)
- Gemma 3n Impact Challenge: Impact & Vision 40 pts, Technical Depth & Execution 30 pts, video of 3 minutes or less. — [Kaggle Gemma 3n tracks & awards](https://www.kaggle.com/competitions/google-gemma-3n-hackathon/overview/tracks-and-awards)
- Gemma 4 Good: Impact & Vision 40, Video Pitch & Storytelling 30, Technical Depth & Execution 30. — [Kaggle Gemma 4 Good](https://www.kaggle.com/competitions/gemma-4-good-hackathon)
- Nano Banana (Gemini 2.5 Flash Image): Innovation/Wow 40%, Technical Execution 30%, Impact 20%, Presentation 10%, video capped at 2 minutes. — [Nano Banana hackathon kit README](https://raw.githubusercontent.com/google-gemini/nano-banana-hackathon-kit/HEAD/README.md)
- One third-party listing gives conflicting Gemini 3 weights (Tech 40 / Innovation 30 / Impact 20 / Presentation 10). This conflicts with Kaggle's official page and is likely unreliable. — [CompeteHub](https://www.competehub.dev/en/competitions/devpost27555)

**Anthropic-affiliated events**
- "Built with Opus 4.6" Claude Code hackathon: 13,000+ applicants, 500 selected, judged by six members of Anthropic's Claude team on technical innovation, implementation quality and potential impact. Winners were described as "domain experts" rather than senior engineers. This is a third-party Medium guide, not an Anthropic source. — [Medium: Claude Code Hackathon guide](https://medium.com/@abandoned_train_station/claude-code-hackathon-the-ultimate-guide-to-winning-b06eaf84ee84)
- University and community Anthropic hackathons vary. Criteria seen include Impact Potential, Technical Execution, Ethical Alignment and Presentation, with one event weighting them 25/30/25/20. Others score "Use of Claude" and design quality. — [Anthropic Hackathon @ IIT Delhi](https://anthropic-hackathon-iitd.devpost.com/); [Claude Hackathon at Imperial](https://claude-hackathon-at-imperial.devpost.com/); [Toronto Anthropic AI Hackathon](https://anthropic-ai-hackathon-toronto.devpost.com/). The excerpts did not say which event used which weights.

**Microsoft**
- No Microsoft-specific AI hackathon rubric surfaced in my searches. See Gaps.

### Inferences
- In AI-vendor competitions, impact is the single largest weight (40%) and the video is judged first, often only its first 2 minutes. The opening seconds of the video should therefore state who is helped and by how much.
- Equal-weight rubrics (Devpost default, MLH) punish a weak dimension. A polished but shallow project, or a deep but ugly one, loses to a balanced one.
- Sponsor tracks often score "use of our technology" at around 20%. Using a sponsor's API deeply, not incidentally, is a separate path to prizes.

### Gaps
- Microsoft (Imagine Cup, AI Agents Hackathon 2025) rubric weights were not found.
- Weights for the official Anthropic "Built with Opus" event were not confirmed from an Anthropic primary source.
- I found no official SIH weights. The organization appears not to publish them.

## 2. What repeat winners and judges say: scope, the wow moment, live demo vs. video, storytelling, sponsor prizes, team strategy and failure modes

### Takeaway
Judges and repeat winners agree on several points. Narrow scope that is fully finished beats ambition. A single "wow" capability should sit at the center of the demo. A working live demo removes judge doubt, but keep a recorded backup. Clarity beats complexity, and teams should be candid about limitations. Video quality matters more than teams expect, because judges and sponsors watch it first.

### Cited Findings
**Scope and clarity**
- "Scope, more than anything else. Winners pick a problem they can finish rather than one they want to solve." — [AngelHack: What Repeat Winners Do Differently](https://angelhack.com/blog/hackathon-tips-for-winners/)
- A dev.to judge writing from three hackathons in July: "I scored the narrow projects higher consistently." "Judges score partly on whether they can imagine explaining your project to someone else." Team size and credentials did not factor in. — [dev.to (kurbaitaev): What Judges Actually Score](https://dev.to/kurbaitaev/what-judges-actually-score-notes-from-a-year-of-hackathon-judging-3p4l) (search excerpt only)
- JetBrains x Codex Hackathon judges (June 2026): a simpler project with a clear, confident demo beats a complex project with a confusing one. Jan-Niklas Wortmann (JetBrains Developer Advocate) said to study the rules and what judges care about before coding. A judge named Colin said to start from the finish by picturing the winning demo and building backward. — [JetBrains Blog, Jun 22 2026](https://blog.jetbrains.com/ai/2026/06/how-to-win-a-hackathon-notes-from-the-judging-table/)
- Also from JetBrains: "Be very direct about what works, what doesn't, how it works, and how it could be extended." The daily.dev recap of the same article adds: lead with the problem, scope to one well-done feature, keep the demo working within 90 seconds, pre-fill forms, mock slow API calls, and rehearse aloud. — [JetBrains Blog](https://blog.jetbrains.com/ai/2026/06/how-to-win-a-hackathon-notes-from-the-judging-table/); [daily.dev recap](https://daily.dev/posts/how-to-win-a-hackathon-notes-from-the-judging-table-wttxezbgq)
- Devpost's five-judge piece: each project is seen by two different judges after a technical screen. "Ambiguity is a red flag," as are projects lacking detail and code. Doing it "just for the prize money" without caring "usually comes through." — [Devpost: Advice from 5 seasoned judges](https://info.devpost.com/blog/hackathon-judging-tips)

**Live demo vs. video**
- A live demo "is the single largest score differentiator I saw. Not because judges are impressed by working software as such, but because a live demo removes doubt." — [dev.to (kurbaitaev)](https://dev.to/kurbaitaev/what-judges-actually-score-notes-from-a-year-of-hackathon-judging-3p4l) (search excerpt)
- Repeat winners disagree on this. One writer warns, "I've sat through so many demos that went wrong in front of the judges." Others recommend presenting live with a recording open in another tab. — [Jeremy Kintana Substack](https://jeremykintana.substack.com/p/how-to-win-at-hackathons); [Lessons from Winning Five Hackathons](https://sustained.substack.com/p/lessons-from-winning-five-hackathons); [AngelHack](https://angelhack.com/blog/hackathon-tips-for-winners/)
- Devpost's live-demo advice: skip mundane flows like account creation, and have any needed text already on the clipboard. — [Devpost: How to present a successful hackathon demo](https://info.devpost.com/blog/how-to-present-a-successful-hackathon-demo)
- Venue Wi-Fi is the most common single point of failure. Freeze features before judging and keep fallbacks ready. — [dev.to: The hackathon demo that works live](https://dev.to/pranjulrathour/the-hackathon-demo-that-works-live-a-technical-checklist-4k1)
- The submission video matters because sponsors reuse it when announcing winners: "their main asset for sharing will be the video." — [Lessons from Winning Five Hackathons](https://sustained.substack.com/p/lessons-from-winning-five-hackathons)

**Wow moment**
- Judges react to "a feature they didn't expect, something they didn't think could be done in a day." Build the demo around one surprising capability that works live. — [AngelHack](https://angelhack.com/blog/hackathon-tips-for-winners/); [Science of Apps](https://scienceofapps.com/blog/hackathon-project-ideas/)
- ETHGlobal scores the wow factor as an explicit category, and Nano Banana weights it at 40%. — [ETHGlobal](https://ethglobal.com/events/lfgho/info/details); [Nano Banana README](https://raw.githubusercontent.com/google-gemini/nano-banana-hackathon-kit/HEAD/README.md)

**Sponsor prizes**
- Larger competitions have sponsor bounties for "the 'best' implementations of their particular technologies," separate from the main prizes. — [Lessons from Winning Five Hackathons](https://sustained.substack.com/p/lessons-from-winning-five-hackathons)
- At some events you must use at least one sponsor technology to qualify for cash prizes or interviews. Engaging sponsor mentors mid-build can pay off. — [AngelHack](https://angelhack.com/blog/hackathon-tips-for-winners/)

**Team strategy (24-48h)**
- Define a small, doable proof of concept and put extra features on a roadmap slide instead of building them. — [HackerEarth: 10 tips](https://www.hackerearth.com/blog/10-tips-win-hackathon)
- Plan backward from the demo. — [JetBrains Blog](https://blog.jetbrains.com/ai/2026/06/how-to-win-a-hackathon-notes-from-the-judging-table/)

**Community skepticism**
- One Hacker News "Are hackathons still worth doing?" thread argues incentives now favor "whoever builds the prettiest ChatGPT wrapper." That suggests polish-heavy wrappers still win at some events. — [HN thread](https://news.ycombinator.com/item?id=47077312) (search summary only)

### Inferences
- A practical team split for 24-48h follows from these findings: freeze scope by roughly 25% of the time, freeze features before judging, and give one person ownership of the demo script, video and README top section from the midpoint onward, because judges consume those first.
- Common failure modes in the sources: over-scoping into a broken demo, a confusing demo of a complex system, live-demo network failure, private or missing video, vague "app for healthcare" framing, and a submission with no visible code or detail.
- Proactively naming one known limitation reads as credibility, not weakness. JetBrains judges say this directly. The claim that it raises scores is only secondhand for the dev.to article.

### Gaps
- No Reddit r/hackathon threads surfaced, so I can't report direct Reddit quotes.
- YouTube talk transcripts and X/LinkedIn posts by named judges were not retrievable here.
- The dev.to, Medium and HN content is unverified beyond search excerpts because those hosts were blocked.

## 3. What separates a winning AI project from a "ChatGPT wrapper" (2024-2026)

### Takeaway
Rubrics are now codifying the wrapper penalty. Judges want a real reasoning and tool-use loop (agentic), technical challenges beyond prompt polish, domain-specific usefulness, and meaningful rather than superficial integration. Domain expertise appears to beat raw engineering seniority in recent Anthropic events. I found little rubric language that explicitly asks for evals or metrics, but impact-heavy rubrics reward measurable outcomes.

### Cited Findings
- AgentX Challenge 2026: systems that don't run a reasoning loop with real tools are classed as wrappers, and wrappers are capped at 40%. — [AgentX Challenge 2026](https://hackthonagentx.netlify.app/)
- Los Altos Hacks 8 criteria ask whether a hack is "more than just another generic chatGPT wrapper," whether there are real technical challenges rather than polish on an API, and whether people would actually use it. — [Los Altos Hacks 8 Devpost](https://los-altos-hacks-viii.devpost.com/)
- The Claude Code hackathon guide says a project that could be rebuilt with a ChatGPT wrapper plus a few API calls "isn't agentic enough." It also says the winners were domain experts who built what their industry needed. — [Medium guide](https://medium.com/@abandoned_train_station/claude-code-hackathon-the-ultimate-guide-to-winning-b06eaf84ee84) (search excerpt)
- Judges look for "meaningful integration, not superficial implementation." — [dev.to: Top 5 tips to win the FutureStack GenAI hackathon](https://dev.to/ajeetraina/top-5-tips-to-win-the-futurestack-genai-hackathon-2pgg)
- Investor-side framing (secondary sources only): the moat is a data flywheel plus workflow integration, not the model. Harvey is cited as winning not because its model beats GPT-4. Caveat: customer-uploaded documents are the customer's data and probably can't be used for training. — [Startup Fortune: AI moat](https://startupfortune.com/what-is-an-ai-moat-and-why-most-llm-wrapper-startups-have-none/); [Anyway Ventures: Wrapper or moat?](https://anywayventures.com/insights/ai-wrapper-or-moat); [startups.com lexicon](https://www.startups.com/lexicon/ai-wrapper)
- Healthcare example of a guardrail as differentiator: UIC hackathon first place, NextStep.ai, summarized patient data and "incorporated a gating mechanism that refuses to guess" to limit hallucination. — [UIC AHS CAIDF hackathon](https://ahs.uic.edu/news-stories/ahs-students-and-faculty-create-ai-enabled-improvements-to-patient-care-and-health-data-at-caidf-hackathon/)
- On-device and edge AI is an explicit theme: the Gemma 3n Impact Challenge (on-device model) weighted Impact & Vision at 40. — [Kaggle Gemma 3n](https://www.kaggle.com/competitions/google-gemma-3n-hackathon/overview/tracks-and-awards)

### Inferences
- Architecture choices that read as "not a wrapper" to judges: (a) a visible agent loop calling real tools or APIs (EHR/FHIR sandbox, bank or UPI sandbox, payments, calendars), (b) retrieval over a domain corpus the team curated, such as clinical guidelines or RBI circulars, (c) a guardrail or abstention mechanism shown live, (d) a small eval table (for example "N test cases, X% correct vs. baseline"), and (e) on-device or local inference where privacy is the point. Show these in a 1-slide architecture diagram, since judges can't read the repo.
- A measurable before/after metric directly serves the 40% impact weight in Google/Kaggle-style rubrics.

### Gaps
- I found no published judge quotes from OpenAI or Anthropic staff explicitly naming evals, fine-tuning or RAG as scoring factors.
- I found no primary YC or a16z essay on "GPT wrappers". Only secondary commentary surfaced.

## 4. Fintech and healthcare: regulation, explainability, human-in-the-loop, real-user validation

### Takeaway
Domain hackathons put regulation and explainability into challenge tracks and the "feasibility/security" criterion rather than scoring them as standalone line items. Winners in RBI events have been privacy-preserving KYC solutions. In healthcare, clinician-led or clinician-paired teams and built-in HIPAA pathways appear among winners. I found no evidence of a rubric that explicitly scores interviewing a real user during the event.

### Cited Findings
**Fintech (India / RBI)**
- St. Aloysius x RBI Innovation Hub FinTech Innovation Hackathon 2026 scores relevance to track, innovation/originality, technical feasibility/security/prototype quality, user impact/inclusion/scalability, and business potential. Some listings add team capability and presentation. — [FinTech Innovation Hackathon 2026 site](https://fintech-hackathon.aimit.edu.in/); [Daijiworld](https://www.daijiworld.com/news/newsDisplay?newsID=1334014)
- Its fraud track asks for real-time fraud detection that protects privacy and ensures explainability, with sub-areas "KYC and onboarding fraud" and "Explainable AI models for fraud decisions." — [FinTech Innovation Hackathon 2026](https://fintech-hackathon.aimit.edu.in/)
- RBI HaRBInger 2025 judged on innovation, feasibility, impact and user-centric design. The 4th edition results (Apr 20 2026) picked winners on innovation, solution comprehensiveness, product readiness, scalability and security. Tokenised KYC winners were privacy-preserving KYC layers. — [Usthadian (HaRBInger 2025)](https://www.usthadian.com/rbi-launches-harbinger-2025-global-hackathon/); [RBI results PDF via PublicNow](https://docs.publicnow.com/viewDoc?filename=8151\EXT\757D35283B739B580F9587BEFE8C9184EB0C4197_A2B1B5F541C6E3372474480D5E2CCE14A45150D7.PDF)
- Secondary commentary says RBI's FREE-AI framework expects explainable outcomes, human accountability and independent assurance. Verify against the primary RBI document. — [Decimeshi blog](https://decimeshi.com/blog/ai-governance-fintech-rbi-sebi-guidelines); [Levitation blog](https://levitation.in/posts/fintech-ai-passes-qa-rbi-rejects)

**Healthcare**
- Cardiologist Michał Nedoszytko placed third at Anthropic's hackathon with a post-visit tool built "with HIPAA pathways" from the start. The article notes HIPAA and GDPR concerns and that physicians still need engineers for production code. — [Healthcare IT News](https://www.healthcareitnews.com/news/ai-may-be-approaching-new-phase-healthcare-two-fronts)
- UIC CAIDF first place (NextStep.ai) used a refuse-to-guess gate, a human-in-the-loop safety feature. — [UIC AHS](https://ahs.uic.edu/news-stories/ahs-students-and-faculty-create-ai-enabled-improvements-to-patient-care-and-health-data-at-caidf-hackathon/)
- San Diego Physician AI Hackathon: every one of 7 teams paired at least one practicing clinician with engineers. Manifesto AI won first. — [PRWeb](https://www.prweb.com/releases/at-inaugural-physician-ai-hackathon-clinician-led-teams-build-working-software-in-under-two-hours-302793202.html)
- The AAFP's first AI Hackathon targeted primary-care problems, and the IIT Bombay Health-a-thon 2026 used doctor-technologist teams. — [AAFP blog](https://www.aafp.org/about/blog/first-aafp-ai-hackathon-brings-solutions-to-primary-care-problems); [Healthcare Executive](https://healthcareexecutive.in/blog/india-ready-ai)
- Georgetown H2AI 2025 grand prize went to "Team Rabbit" (MIT/Penn/GMU students). — [Georgetown MedEd](https://meded.georgetown.edu/news-stories/medical-students-host-healthcare-hackathon-with-ai/)

### Inferences
- In fintech and health tracks, regulatory awareness is scored implicitly under feasibility, security and product readiness. A single "compliance by design" slide covers this: data minimization, consent (DPDP Act), audit log, explainable decision reasons, human override, and HIPAA/FHIR sandbox data only. It is likely to lift those criteria without costing build time.
- Having a clinician or banker on the team, or quoting one interviewed during the event, matches the domain-expert pattern seen in winners. This is an inference; no rubric line rewards it explicitly.

### Gaps
- I found no published AML-specific scoring weights for any RBI or fintech hackathon.
- There is no evidence that judges explicitly score in-event user interviews.
- No DPDP Act-specific judging language was found.
- No US fintech hackathon rubric (for example Money20/20) surfaced.

## 5. A winning 3-minute pitch structure

### Takeaway
The most consistent template is: about 30 seconds on hook and problem (a specific person and a number), about 90 seconds of live demo built around one wow moment, about 30 seconds on tech or architecture (what makes it more than a wrapper), and about 30 seconds on impact and next steps. Slides stay minimal, and a backup recording is ready. For video-judged AI contests, put impact in the first 2 minutes, since that may be all that is watched.

### Cited Findings
- A common split is 30s problem/solution, 90s demo, 30s tech stack, 30s next steps. An alternative puts hook and problem in 0-45s and the live demo in 45-135s. — [clstr.in: The 3-Minute Pitch](https://clstr.in/blog/hackathon-pitching-secrets-for-students/); [HackUTD pitching guide](https://guide.hackutd.co/Workshops/Pitching/)
- Story arc: problem, who hurts, solution, demo, what's next. Contrast vague "we built an app for healthcare" with a specific, data-backed pain point. — [Hackathon Radar: Demo Day Coach](https://www.hackathonradar.com/skills/demo-day-coach); [TAIKAI pitch guide](https://taikai.network/en/blog/how-to-create-a-hackathon-pitch)
- Slides should be limited to the problem statement or an architecture diagram. — [GitHub Hackathon Starter Pack](https://github.com/udaysharmadev/Hackathon-Starter-Pack-Complete-Guide-Roadmap)
- Kaggle Gemini 3: only the first 2 minutes of video are reviewed. — [Kaggle Gemini 3](https://www.kaggle.com/competitions/gemini-3)
- Keep the core demo working within 90 seconds, pre-fill forms and mock slow calls. — [daily.dev recap of JetBrains](https://daily.dev/posts/how-to-win-a-hackathon-notes-from-the-judging-table-wttxezbgq)
- MLH counterpoint: pitches are discouraged and only the demo is scored. — [MLH Rules.md](https://github.com/MLH/mlh-hackathon-rules/blob/master/Rules.md)

### Inferences
Suggested 180-second script for an AI fintech/health project:
- **0-20s:** A named persona and a pain metric, for example a clinician's minutes per discharge summary.
- **20-110s:** Live demo of one flow with the wow moment. Show the agent calling a tool, and show the guardrail or abstention firing.
- **110-140s:** One architecture slide covering the data, the RAG/eval/guardrail layer and the human-in-the-loop step, plus one eval number.
- **140-165s:** Compliance-by-design line and validation, such as feedback from a doctor or banker.
- **165-180s:** Impact at scale and next step.

### Gaps
- The second-by-second splits come from coaching blogs, not judge-published data. Treat them as heuristics.
