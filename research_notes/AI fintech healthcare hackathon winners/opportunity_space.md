# Opportunity Space: Underexplored, High-Impact AI Problems in Fintech and Healthcare (late 2026) and the Datasets/APIs That Make Them Hackathon-Buildable

Research date: 2026-12-05. These notes come from about 18 web searches. Search snippets were not always backed up by fetching the full page, so check the exact numbers against the primary source before putting them on slides. Dataset and API facts marked "(docs, not re-verified this session)" are well-established documentation facts that I did not re-fetch during this session.

## Fintech: what are the current (2025-2026) pain points, and what do regulators and industry bodies say?

### Takeaway
Fraud losses hit records in 2025, and most of the losses are scams where the victim authorizes the payment (investment, imposter, APP, digital arrest), not card theft. Regulators are responding by pushing liability onto banks (UK PSR mandatory reimbursement), building shared AI tools (RBI MuleHunter.AI), and issuing AI-governance frameworks (RBI FREE-AI). Two more gaps are large and well documented: card disputes and chargebacks (about $34B disputed in 2025) and India's MSME credit gap (about ₹25-30 lakh crore). Agentic commerce (AP2, x402, Visa and Mastercard agent rails) is new enough in 2025-26 that few hackathon teams have built trust and safety tooling for it.

### Cited Findings
**Scale of scam and fraud losses (US)**
- In 2025 the FTC received 3 million fraud reports with $15.9B in reported losses, up from 2.6M reports and over $12B in 2024. Investment scams were about half of all losses (about $7.9B). Imposter scams were the most-reported category. Bank payments caused the highest aggregate losses, followed by crypto, and social media was the top contact method by losses. — [Spokesman/AP coverage of FTC data](https://www.spokesman.com/stories/2026/apr/03/americans-lost-a-record-159-billion-to-scams-in-20); [PYMNTS: losses quintupled since 2020](https://www.pymnts.com/fraud-prevention/2026/consumer-fraud-losses-quintupled-since-2020-ftc-says/)
- FTC: losses reported by adults 60 and over rose from about $600M (2020) to about $3B (2025). Their reported investment-scam losses rose 42% in 2025 to over $1B. — [FTC older adults report Dec 2025](https://www.ftc.gov/system/files/ftc_gov/pdf/P144400-OlderAdultsReportDec2025.pdf); [FTC Oct 2026 press release](https://www.ftc.gov/news-events/news/press-releases/2026/10/ftc-issues-annual-report-congress-agencys-actions-protect-older-adults)
- FTC: people reported losing $3.5B to imposter scams in 2025. — [FTC press release, June 2026](https://ftc.gov/news-events/news/press-releases/2026/06/ftc-data-show-people-reported-losing-3-point-5-billion-imposter-scams-2025)
- The FBI IC3 (a different dataset) reported $20.9B in losses, up 26% over 2024. — [AARP](https://www.aarp.org/money/scams-fraud/fbi-ftc-report-2025-losses)

**Deepfake/KYC fraud**
- FinCEN Alert FIN-2024-Alert004 (Nov 13, 2024) covers criminals using GenAI to alter or fabricate identity documents to get past identity verification. It reports accounts opened with GenAI-produced identities and then used to launder fraud proceeds. It asks for SAR key term "FIN-2024-DEEPFAKEFRAUD" and suggests reverse-image search and deepfake detection on ID documents. — [FinCEN alert PDF](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf)
- A vendor blog attributes "more than $200M in confirmed deepfake-related fraud losses in Q1 2025" to the WEF. I did not verify this against the WEF original, and it comes from a vendor. — [Reality Defender](https://www.realitydefender.com/insights/fincen-deepfake-fraud-critical-alert)
- Vendors describe "injection attacks" (virtual camera or emulator feeds of synthetic video into liveness checks) as a KYC bypass method. This is vendor analysis, not part of the FinCEN alert. — [Oscilar](https://oscilar.com/blog/deepfakes)

**APP scams (UK)**
- PSR dashboard (7 Oct 2024 to 30 Sep 2025): about 85% of claims were paid within 5 days on average, falling to 78% in Q3 2025. The data excludes "on us" payments. — [PSR APP reimbursement dashboard](https://www.psr.org.uk/information-for-consumers/app-scams-reimbursement-dashboard)
- About £173M was returned to victims in year one, across 188,000 claims in scope. — [LBC citing PSR](https://www.lbc.co.uk/article/5560d9b077c844efb203fcd059fbfafe-5HjdRdF_2/); [PSR one year on](https://www.psr.org.uk/news-and-updates/latest-news/news/one-year-on-impact-of-app-reimbursement-on-victims/)
- A Frontier Economics evaluation for the PSR found the reimbursement rate rose from 54% to 65% and APP fraud fell about 21% (about £73M a year). Which? reports an 88% rate over 18 months, which is a different measure. 71% of people were unaware of the policy. — [Which?](https://www.which.co.uk/news/article/how-scam-refund-rules-are-reducing-fraud-aUDGL7S9eMc3); [Grant Thornton](https://www.grantthornton.co.uk/insights/app-fraud-two-years-on-from-reimbursement-to-prevention/)

**India: digital fraud, digital arrest, mule accounts**
- RBI annual report: in FY26 (2025-26), 10,114 fraud cases worth ₹48,021 crore, against 23,722 cases and ₹32,803 crore in FY25. Card and digital payment frauds of ₹1 lakh and above were only 293 cases worth ₹29 crore. That figure counts only frauds of ₹1 lakh and above and understates retail scams. The RBI also notes that "amounts involved" are not the same as losses. — [Outlook Business](https://www.outlookbusiness.com/amp/story/news/financial-institutions-report-over-10000-cases-of-fraud-involving-48000-cr-in-fy26-rbi-data); [Deccan Chronicle](https://deccanchronicle.com/nation/number-of-bank-frauds-fall-57-but-amount-rises-46-to-rs-48021-crore-in-fy26-1959980); [Business Standard FY25](https://www.business-standard.com/finance/news/bank-fraud-amount-triples-in-fy25-despite-drop-in-number-of-cases-rbi-125052900696_1.html)
- I4C/NCRP 2025: cybercrime cases rose 24% to 28.15 lakh and losses were about ₹22,495 crore, with digital arrest scams about 9% of losses, the second-largest category. Another report on the same data gives ₹19,813 crore across 21.77 lakh complaints, with digital arrest at 8%. The sources conflict, so cite both. — [ThePrint](https://theprint.in/india/cybercrime-saw-24-spike-in-2025-indians-lost-rs-22495-crore-mainly-in-investment-scams/2859930); [FastBull citing I4C/NCRP](https://www.fastbull.com/brokersview/news/indianslostover%E2%82%B9198billiontofinancialfraudin2025i4cncrpdatashow-319040)
- Parliament data: digital arrest cases reached 123,672 in 2024, with ₹1,935.51 crore in losses. — [Moneylife](https://moneylife.in/article/housing-society-problems-and-solutions-occupancy-rights-leakage-disputes-and-agm-decisions/article/fraud-alert-india-is-losing-over-22000-crore-a-year-in-cyber-scams-and-the-worst-is-yet-to-come/80612.html)
- A BBC-sourced report says India lost about $2.5B to digital payment fraud in 2025 and that the RBI is moving to tighten controls. This is hard to reconcile with the I4C totals. — [Emirates247](https://www.emirates247.com/world/25-billion-lost-to-digital-payment-scams-in-2025-spurs-rbi-action-in-india/1228)
- RBI Innovation Hub launched MuleHunter.AI (Dec 2024), free to banks. Canara, PNB, Bank of India, Bank of Baroda and AU SFB had implemented it by Aug 2025, and Canara reported about 95% accuracy (the bank's own claim). In May 2026 the Financial Services Secretary was still urging banks to adopt it. — [Business Standard Aug 2025](https://www.business-standard.com/industry/banking/15-more-banks-to-adopt-rbi-s-mulehunter-fraud-detection-tool-by-october-125080101845_1.html); [Business Standard explainer](https://www.business-standard.com/finance/personal-finance/explained-rbi-is-using-an-ai-tool-mulehunter-ai-to-cut-down-digital-frauds-124120900250_1.html)

**Responsible AI in lending and finance (India)**
- RBI FREE-AI Committee report (13 Aug 2025): 7 "Sutras" (principles) and 26 recommendations across 6 pillars. It applies to any RBI-regulated entity using AI for customer interaction, credit assessment, risk or operations. It overlaps with DPDPA and Consumer Protection Act obligations (fairness, consent, grievance redress). A law-firm analysis calls it advisory. — [RBI report page](https://rbi.org.in/Scripts/PublicationReportDetails.aspx?ID=1306); [Legal500/Saga Legal](https://www.legal500.com/firms/237811-saga-legal/c-india/news-and-developments/rbis-free-ai-framework-navigating-the-legal-and-regulatory-landscape)

**Disputes/chargebacks**
- Mastercard/Javelin 2026 white paper: $34B in card transactions were disputed and charged back in 2025. Merchants pay on average $46 in third-party fees plus $82 in internal costs per chargeback ($151.88 internal for merchants with $1B+ revenue). About 20% of disputes were first-party ("friendly") fraud. — [Mastercard/Javelin PDF](https://www.mastercard.com/content/dam/mccom/shared/news-and-trends/insights/2026/2026-javelin-chargebacks-white/2026%20Chargebacks%20Javelin%20White%20Paper.pdf)
- Mastercard puts fraudulent chargebacks at about 45% of merchant chargeback volume globally. This uses a broader definition than the 20% figure. Chargebacks are forecast to grow 24% to 324M by 2028 (Datos), or 37% to 359M by 2029. Cardholders go straight to their issuer in 75% of cases, and 77% of merchants say disputing has become too easy. — [Mastercard: true cost of a chargeback 2025](https://b2b.mastercard.com/news-and-insights/blog/what-s-the-true-cost-of-a-chargeback-in-2025)

**MSME and thin-file credit (India)**
- SIDBI/Crisil (May 2025, 2,097 MSMEs surveyed): addressable debt demand is about ₹64 lakh crore and formal supply about ₹34 lakh crore, leaving a gap of about ₹30 lakh crore. Deloitte puts it at about ₹25 trillion, with only 14% of MSMEs accessing formal loans. — [SIDBI blog](https://www.sidbi.in/blog/the-msme-credit-gap-in-india-what-does-the-data-say); [Construction World citing Deloitte](https://www.constructionworld.in/amp/policy-updates-and-economic-news/msme-credit-gap-in-india-widens-as-only-14-per-cent-access-formal-loans/94016)
- SIDBI chairman: about 7 crore MSMEs, but only about 30 lakh receive loans each year. — [Outlook Business](https://www.outlookbusiness.com/planet/industry/sidbi-msme-credit-gap-digital-lending)
- The Account Aggregator framework facilitated about ₹3.5 lakh crore of lending in FY2025-26 (BIS-hosted RBI speech). Another source gives ₹2.44 lakh crore across 2.6 crore loans from launch through H1 FY26. OCEN and GST Sahay support invoice-based cash-flow credit. — [BIS review r260630a](https://www.bis.org/review/r260630a.pdf); [Entrepreneur India](https://india.entrepreneur.com/news-and-trends/credit-uptick-masks-deeper-gaps-in-msme-lending/494016)

**Agentic payments / AI-agent commerce**
- Google announced AP2 (Agent Payments Protocol) in Sep 2025 as an open protocol for proving that a user authorized an agent's purchase. It has 60+ partners (Mastercard, AmEx, PayPal, Coinbase, Adyen, Worldpay) and an A2A x402 extension. — [Google Cloud blog](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol/); [PYMNTS](https://www.pymnts.com/artificial-intelligence-2/2025/google-unveils-a-payment-protocol-for-ai-driven-commerce/)
- x402 (Coinbase) uses HTTP 402 for per-request stablecoin payments by agents. In April 2026 the Linux Foundation took over the x402 Foundation, with 20+ founding members including Visa, Mastercard and AmEx (per secondary source). — [Chainstack](https://chainstack.com/the-agentic-payments-landscape/); [inriver explainer](https://www.inriver.com/resources/ap2-mpp-x402-payment-protocols-agent-commerce/)
- Visa Intelligent Commerce delegates card credentials to agents with intent restrictions and spend limits. Visa's Trusted Agent Protocol aligns with OpenAI's Agentic Commerce Protocol and x402. Visa and Mastercard both launched agentic tools in Oct 2025. — [Visa](https://www.visa.com/en-us/thought-leadership/innovation/agentic-payments-from-the-ground-up); [Digital Commerce 360](https://www.digitalcommerce360.com/2025/10/16/visa-mastercard-both-launch-agentic-ai-payments-tools/)
- Mastercard announced "Agent Pay for Machines" in Oct 2026, building on x402. — [Mastercard press release Oct 2026](https://www.mastercard.com/us/en/news-and-trends/press/2026/october/Mastercard-Agent-Pay-for-Machines-in-action.html)

### Inferences
- Fraud losses have moved from unauthorized fraud (card theft) to authorized fraud (victims who are socially engineered). Classic tabular fraud-classifier hackathon projects (PaySim, IEEE-CIS) are saturated and do not address this. More distinctive options:
  1. **A real-time "scam call/coercion copilot"**: an on-device or realtime voice model that hears a live "digital arrest" or police-impersonation call in Hindi or another regional language, flags the script, and triggers a payment cool-off, or nudges the bank's UPI risk engine. This is backed by I4C numbers and RBI action.
  2. **Mule-network graph detection with explanations**, framed as a MuleHunter.AI complement for small banks and co-operative banks (adoption is still incomplete as of May 2026). Synthetic graph data generated from PaySim or AMLSim would work.
  3. **APP-scam reimbursement adjudication assistant** for UK PSPs: it reads the claim, the chat and transaction evidence, applies the "consumer standard of caution" rules, and drafts a decision within 5 days. The 5-day SLA is slipping (85% down to 78%).
  4. **Chargeback representment agent**: it assembles evidence packs (Visa Compelling Evidence 3.0 style) and flags friendly fraud. Each chargeback costs merchants about $128 or more, and very few hackathons have built one.
  5. **Agent-commerce safety layer**: a "mandate firewall" that checks AP2 intent and cart mandates or x402 payment requests against user policy, detects prompt-injected purchases, and produces an audit trail. Because the protocols are 2025-26 vintage, almost no prior hackathon projects exist.
  6. **FREE-AI-compliant explainable credit for thin-file MSMEs**: Account Aggregator (Setu or Finvu sandbox) bank statements plus GST data feed cash-flow underwriting with reason codes that map to FREE-AI Sutras and adverse-action notices.
  7. **Deepfake KYC "injection attack" red-team harness**: synthetic face-swap or virtual-camera attacks against an open liveness model, with a report mapped to FinCEN alert red flags.
- Teams that cite regulator primary data (FTC Sentinel, PSR dashboard, RBI annual report, I4C) will tend to impress judges more than teams that cite vendor-blog figures.

### Gaps
- I did not retrieve NPCI-specific 2025-26 UPI fraud statistics or NPCI statements on AI fraud tools.
- I did not retrieve FCA statements beyond the PSR (the PSR is being merged into the FCA). CB Insights and McKinsey fintech reports were not retrieved, since the search budget was spent on primary regulator data.
- I did not verify the BIS work on AI in finance (e.g., the BIS Annual Economic Report 2024/2025 AI chapter) in this session.
- No reliable statistic on deepfake-specific losses came from a primary source (the WEF figure is second-hand).
- Insurance claims fraud and claims-processing pain points were not researched due to the search budget.
- Financial literacy in local languages: no 2025-26 survey data was retrieved.

## Healthcare: what are the current pain points, and what do WHO, the AMA, the NHS and Rock Health say?

### Takeaway
Administrative burden (prior authorization, denials, documentation) is the most heavily funded and best-evidenced pain point. Ambient scribes are now mainstream (NHS guidance, 30-40% physician adoption), so a "yet another scribe" project is no longer distinctive. Better openings are in denials and appeals, AMR stewardship (WHO: 1 in 6 infections resistant; 1 in 3 in South-East Asia), voice-first community health worker (ASHA) copilots in Indic languages, and post-scribe safety and verification.

### Cited Findings
**Prior authorization and denials (US)**
- AMA 2025 survey: physicians complete about 39 prior auths a week, 94% say prior auth contributes to burnout, 31% say requests are often or always denied, and 74% say denials have increased over five years. About 6 in 10 (61%) fear payer AI is raising denials. Only 33% think the June 2025 insurer pledge will make a meaningful difference, and only about 1 in 4 say denials are actually reviewed by a qualified clinician. — [AMA press release](https://www.ama-assn.org/press-center/press-releases/physicians-concerned-ai-increases-prior-authorization-denials); [AMA: how AI is leading to more denials](https://www.ama-assn.org/practice-management/prior-authorization/how-ai-leading-more-prior-authorization-denials); [AMA latest survey](https://www.ama-assn.org/about/leadership/latest-prior-auth-survey-shows-promised-reform-remains-elusive)
- The AMA cites a 2024 Senate committee report alleging that AI tools produced denial rates in some cases 16 times higher than typical. — [AMA](https://www.ama-assn.org/practice-management/prior-authorization/how-ai-leading-more-prior-authorization-denials)

**Clinician documentation / ambient scribes**
- Rock Health: ambient documentation is being adopted faster than any technology in healthcare history. Physician adoption is about 30-40%, and some hospitals report up to 90% utilization. Abridge raised $250M (Series D, Feb 2025) and then $300M (Series E, Jun 2025). — [Rock Health H1 2025](https://rockhealth.com/insights/h1-2025-market-overview-proof-in-the-pudding/); [Fierce Healthcare](https://www.fiercehealthcare.com/health-tech/healthcare-ai-rakes-nearly-4b-vc-funding-buoying-digital-health-market-2025)
- NHS England published guidance on AI-enabled ambient scribing (27 Apr 2025), revised on 24 Mar 2026 with information-governance detail. It sits alongside a self-certified AVT Supplier Registry. On 29 Jul 2026 the MHRA published guidance on how medical device law applies to AVT. GP practices "may still be liable" for negligence arising from AI outputs. The NHS estimates savings of 2-3 minutes per patient. — [NHS England guidance](https://www.england.nhs.uk/long-read/guidance-on-the-use-of-ai-enabled-ambient-scribing-products-in-health-and-care-settings); [MHRA](https://www.gov.uk/government/news/mhra-clarifies-regulatory-status-of-ambient-voice-technologies-used-in-the-nhs); [Pulse](https://www.pulsetoday.co.uk/news/technology/gp-liability-warning-as-health-secretary-pushes-use-of-ai-in-nhs/)

**Antimicrobial resistance**
- WHO GLASS report (13 Oct 2025): about 1 in 6 lab-confirmed bacterial infections in 2023 were resistant to standard antibiotics (23M+ infections, 104 countries). Resistance was about 1 in 3 in the South-East Asia and Eastern Mediterranean regions. Third-generation cephalosporin resistance exceeded 40% in E. coli and 55% in K. pneumoniae, and carbapenem resistance was above 50% in Acinetobacter. 48% of countries did not report. — [WHO news release](https://www.who.int/news/item/13-10-2025-who-warns-of-widespread-resistance-to-common-antibiotics-worldwide); [CIDRAP](https://www.cidrap.umn.edu/antimicrobial-stewardship/who-antimicrobial-resistance-widespread-globally-and-increasing)

**Community health workers (India)**
- ASHABot (Microsoft Research and Khushi Baby, Rajasthan, launched early 2024) is an LLM WhatsApp bot grounded in public health manuals. It answers in text and voice notes, which ASHAs often play aloud to patients. It is positioned as a "supplemental fallible resource." — [arXiv 2409.10913](https://arxiv.org/html/2409.10913v3); [Microsoft Research](https://www.microsoft.com/en-us/research/?p=1085778)
- The George Institute found that a text-only CHW chatbot failed in the field. The team pivoted to voice input and read-aloud, and built voice recognition on field recordings. — [George Institute](https://www.georgeinstitute.org/news-and-media/news/building-ai-solutions-based-on-essential-needs-not-just-hype-part-2); [George Institute PDF](https://cdn.georgeinstitute.org/sites/default/files/2025-05/Large-AI-model-community-health-workers.pdf)

**Funding signal (macro)**
- Rock Health: US digital health funding was $14.2B in 2025 (+35%) across 482 deals. AI-enabled startups took 62% of H1 2025 dollars ($3.95B), and megadeals were 42% of funding. — [Fierce Healthcare JPM26](https://www.fiercehealthcare.com/digital-health/jpm26-digital-health-funding-hit-142b-2025-ai-companies-taking-lions-share-dollars); [Rock Health year-end 2025](https://rockhealth.com/?p=41314)

### Inferences
Distinctive healthcare hackathon angles, ranked by evidence and novelty:
1. **Denial-appeal agent**: it reads the denial letter and the FHIR chart (Synthea), finds the payer policy criteria, and drafts a cited appeal letter. The AMA data is strong and YC companies (Aegis, ClaimGlide) validate the problem. The distinctive twist is a "payer-AI auditor" that flags batch-denial patterns, given the AMA's AI-denial concerns. CMS's FHIR prior-auth APIs (Da Vinci CRD/DTR/PAS) give a standards story. (Docs not re-verified; the CMS-0057-F API deadlines are January 2027.)
2. **Scribe verifier / hallucination auditor**: scribes are commoditized, but NHS and MHRA guidance stresses clinician liability and review. A tool that diffs the transcript against the generated note and flags unsupported claims, wrong drug or dose, or laterality errors is fresher than another scribe.
3. **AMR stewardship copilot for India**: local antibiogram plus culture result produce a guideline-concordant (ICMR) narrowest-spectrum suggestion and IV-to-oral switch prompts. The WHO GLASS numbers for South-East Asia are a strong opening slide.
4. **Voice-first, offline ASHA copilot** in Indic languages (Bhashini or AI4Bharat ASR, on-device small model, MedGemma 4B): danger-sign triage for pregnancy and newborns, with an auto-filled referral and an ABDM/ABHA-linked record. Field evidence says voice beats text.
5. **Lab report / discharge-summary explainer** in local languages with a "teach-back" quiz. It is common but can be differentiated with MedGemma 1.5 multimodal and longitudinal-report comparison.

### Gaps
- ICMR, WHO maternal-health and India SRS maternal mortality figures were not retrieved in this session.
- No 2025-26 data was retrieved on medication errors and polypharmacy, rare disease diagnostic delay, clinical-trial matching, mental-health access gaps, or bed and ambulance logistics. These remain unbacked by evidence in these notes.
- CB Insights healthcare reports were not retrieved.

## Which startups funded in 2024-2026 validate these problems?

### Takeaway
YC's 2025-26 batches lean heavily into healthcare administration (prior auth, denial appeals, credentialing). Ambient scribes attract mega-rounds (Abridge). Indian startups (Eka Care, Qure.ai, CureBay) validate documentation, diagnostics and rural access. I found little direct evidence of fintech-fraud startups in the YC directories.

### Cited Findings
- A rough keyword screen found about 68 of 478 YC 2026 companies (14.3%) with healthcare themes; 40 carry the Healthcare tag. Examples: ClaimGlide (end-to-end prior auth for private practices), Ruma Care (prior auth and copay assistance for infusion clinics), Aegis (automated insurance denial appeals), Loula (credentialing and RCM for doulas), and Beacon Health, Prosper and Saffron (admin agents for practices). The source is a secondary dev.to analysis. — [dev.to YC 2026 analysis](https://dev.to/eliofbm/healthcare-ais-first-stop-isnt-the-doctor-its-the-paperwork-yc-2026-data-4ka5); [YC Healthcare directory](https://www.ycombinator.com/companies/industry/healthcare)
- Abridge (ambient scribe) raised $250M in its Series D (Feb 2025) and $300M in its Series E (Jun 2025). — [Fierce Healthcare](https://www.fiercehealthcare.com/health-tech/healthcare-ai-rakes-nearly-4b-vc-funding-buoying-digital-health-market-2025)
- Eka Care (India) uses GenAI for clinical documentation, including a voice assistant that turns doctor-patient conversations into structured notes. It co-ran Ekathon 2025 with AWS and NHA, with an ABHA-integration track. — [YourStory Nov 2025](https://yourstory.com/2025/11/healthtech-startup-eka-care-ai-standardise-medical-records-doctor-patient); [Ekathon 2025](https://product.eka.care/s/events/ekathon-2025)
- Qure.ai raised a $65M round (Sep 2024, led by Lightspeed). FY25 losses widened 87% to ₹90 crore alongside revenue growth. — [Bloomberg](https://www.bloomberg.com/news/articles/2024-09-23/lightspeed-leads-65-million-round-by-india-ai-diagnostics-firm); [Entrackr](https://entrackr.com/fintrackr/qureais-losses-widen-87-to-rs-90-cr-in-fy25-10589535)
- CureBay (rural care access, India) raised a $21M Series B led by Bertelsmann India. — [Inc42](https://inc42.com/?p=514760)
- Indian healthtech raised $301M in Q1 2025. — [Analytics India Mag / Inc42 coverage](https://analyticsindiamag.com/ai-trends/top-10-indian-startups-powering-healthcare-with-ai/)
- Fintech fraud: the RBI itself (via RBIH) built MuleHunter.AI, which is government-side validation rather than startup validation. — [Business Standard](https://business-standard.com/finance/news/rbi-asks-banks-to-collaborate-with-mulehunter-ai-to-find-mule-accounts-124120600623_1.html)

### Inferences
- Prior auth and denials are clearly validated by funding but crowded among startups. In hackathons it is still underexplored because teams avoid insurance paperwork. Scribes are validated and also saturated.
- Agent-commerce safety and India-specific scam interception have regulator validation but few visible startups. That fits "underexplored but real."

### Gaps
- No 2025-26 YC fintech-fraud, agentic-payments or chargeback startup list was retrieved. Known names such as Chargeflow, Sardine and Alloy were not verified this session.
- Indian AI fintech startups (e.g., in mule detection or AA-based lending) were not researched.
- Suki, Hippocratic AI and other 2025 health AI rounds were not retrieved.

## Which free datasets, sandboxes, APIs and models are hackathon-usable?

### Takeaway
Everything below can be accessed within hours except MIMIC (PhysioNet credentialing plus CITI training takes days to weeks) and some ABDM and Account Aggregator production flows. For a 24-48 hour build, use Synthea plus a public FHIR sandbox, openFDA/RxNorm, ClinicalTrials.gov, MedGemma 1.5 and MedASR on the health side. On the fintech side, use PaySim or IEEE-CIS (or AMLSim for mule graphs), the Setu or Razorpay sandboxes, and the AP2 and x402 reference implementations.

### Cited Findings
- **MedGemma 1.5 4B** (released 13 Jan 2026) adds 3D CT and MRI, whole-slide histopathology and longitudinal chest X-ray comparison, and improves on MedQA and EHRQA. It launched with **MedASR** (medical speech-to-text) and a Kaggle "MedGemma Impact Challenge." MedGemma 27B remains available. Both are under the Health AI Developer Foundations terms. — [Google Research blog](https://research.google/blog/next-generation-medical-image-interpretation-with-medgemma-15-and-medical-speech-to-text-with-medasr/); [MedGemma docs](https://developers.google.com/health-ai-developer-foundations/medgemma); [arXiv 2604.05081](https://arxiv.org/pdf/2604.05081)
- **ABDM sandbox** covers ABHA (health ID), the HIE-CM consent manager, HPR (professionals) and HFR (facilities). Facilities need an HFR ID, which serves as the HIP ID. Build against the V3 APIs (v0.5 and v1.0 are legacy). Sandbox exit leads to certification. Some docs are unofficial mirrors, so verify endpoints. — [ABDM sandbox docs mirror](https://kiranma72.github.io/abdm-docs/1-basics/about_abdm_sandbox); [ABDM HIP/HIU guidelines](https://abdm.gov.in:8081/uploads/HIP_HIU_Guidelines_f85df336ec.pdf); [dev.to ABDM 2026](https://dev.to/mr_manushukla/abdm-hip-integration-in-2026-fhir-r4-abha-linking-and-nabh-6th-edition-readiness-50i4)
- **Agent payments:** AP2 is an open spec with an A2A x402 extension, and x402 is an open HTTP-402 standard now under the Linux Foundation. — [Google Cloud AP2](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol/); [Chainstack](https://chainstack.com/the-agentic-payments-landscape/)
- The following are standard resources (docs, not re-verified this session):
  - **PaySim** (Kaggle synthetic mobile money, about 6.3M transactions): https://www.kaggle.com/datasets/ealaxi/paysim1
  - **IEEE-CIS Fraud** (Kaggle competition): https://www.kaggle.com/c/ieee-fraud-detection
  - **IBM AMLSim** (synthetic AML transaction graphs): https://github.com/IBM/AMLSim
  - **Home Credit Default Risk** (thin-file credit): https://www.kaggle.com/c/home-credit-default-risk
  - **Setu** AA/UPI sandbox: https://docs.setu.co
  - **Razorpay** test mode: https://razorpay.com/docs/payments/dashboard/test-live-modes/
  - **Plaid** sandbox: https://plaid.com/docs/sandbox/
  - **Synthea**: https://synthetichealth.github.io/synthea/
  - **HAPI FHIR** public server: https://hapi.fhir.org
  - **SMART Health IT** launcher: https://launch.smarthealthit.org
  - **Epic** open.epic sandbox: https://fhir.epic.com
  - **openFDA** (drug labels, adverse events, recalls): https://open.fda.gov/apis/
  - **RxNorm/RxNav** (NLM): https://lhncbc.nlm.nih.gov/RxNav/APIs/
  - **ClinicalTrials.gov API v2**: https://clinicaltrials.gov/data-api/api
  - **PubMed E-utilities**: https://www.ncbi.nlm.nih.gov/books/NBK25501/
  - **MIMIC-IV / MIMIC-CXR**: requires a credentialed PhysioNet account plus CITI human-subjects training and a DUA, so it is not same-day: https://physionet.org/content/mimiciv/
  - **MedQA**: https://github.com/jind11/MedQA
  - **Bhashini** (Indic ASR, MT and TTS APIs): https://bhashini.gov.in
  - **AI4Bharat** IndicConformer / IndicTrans2 open models: https://ai4bharat.iitm.ac.in
  - **Whisper**: https://github.com/openai/whisper
  - **BioMistral**: https://huggingface.co/BioMistral/BioMistral-7B
  - **DrugBank** open vocabulary (CC0): https://go.drugbank.com/releases/latest#open-data
  - **WHO GLASS dashboard** (AMR data): https://worldhealthorg.shinyapps.io/glass-dashboard/
- Med-PaLM 2 is not openly available (restricted access through Google Cloud). MedGemma is its open substitute. (Docs, not re-verified.)

### Inferences
- For a 24-48h event, avoid anything that depends on MIMIC unless a teammate already has credentials. Use Synthea FHIR bundles and MIMIC-IV demo subsets (the PhysioNet demo is openly accessible, though not re-verified this session).
- For India projects, pair Bhashini or AI4Bharat ASR with MedGemma 4B or a small open LLM to make an offline or low-bandwidth story credible.

### Gaps
- I did not verify current NPCI UPI developer sandbox access (NPCI generally does not offer a public UPI sandbox to individuals; developers go through PSP or aggregator sandboxes such as Setu, Razorpay or Cashfree). This is unverified.
- Current access terms for Epic sandbox and Bhashini API keys in 2026 were not re-checked.

## Which 2025-2026 AI capabilities enable things that weren't possible before?

### Takeaway
Several capabilities are new enough that few teams have combined them. Open medical multimodal models (MedGemma 1.5 with 3D and longitudinal imaging) and medical ASR (MedASR) are open-weight, agent-payment protocols (AP2, x402, Visa and Mastercard agent rails) are standardized, and voice-first LLMs have been field-validated for CHWs. Realtime voice and on-device small models make in-call scam interception and offline ASHA tools feasible.

### Cited Findings
- MedGemma 1.5 4B handles 3D CT and MRI volumes, whole-slide pathology and longitudinal chest X-ray comparison, and MedASR adds open medical speech recognition. Both are from Jan 2026. — [Google Research](https://research.google/blog/next-generation-medical-image-interpretation-with-medgemma-15-and-medical-speech-to-text-with-medasr/); [heise](https://heise.de/-11145882)
- AP2 (Sep 2025) provides verifiable user mandates for agent purchases. x402 provides machine-to-machine payments and was moved to the Linux Foundation in 2026. Mastercard Agent Pay for Machines (Oct 2026) builds on x402, and Visa Intelligent Commerce offers agent-scoped credentials with spend limits. — [Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol/); [Mastercard](https://www.mastercard.com/global/en/news-and-trends/press/2026/october/Mastercard-Agent-Pay-for-Machines-in-action.html); [Visa](https://www.visa.com/en-us/thought-leadership/innovation/agentic-payments-from-the-ground-up)
- Voice-first LLM bots for CHWs work where text failed (George Institute field findings), and WhatsApp voice-note answers are used in practice (ASHABot). — [George Institute](https://www.georgeinstitute.org/news-and-media/news/building-ai-solutions-based-on-essential-needs-not-just-hype-part-2); [arXiv ASHABot](https://arxiv.org/html/2409.10913v3)

### Inferences
- The most novel combinations for judges are:
  1. Realtime voice plus an on-device classifier to interrupt a digital-arrest call before a UPI payment goes through.
  2. An MCP server that exposes FHIR, payer policy and openFDA tools to an appeal-drafting agent.
  3. An agent-payment "mandate firewall" for AP2 and x402.
  4. Computer-use agents that operate legacy payer portals for prior auth, which is how real RCM startups work around missing APIs.

### Gaps
- I did not retrieve primary sources on realtime voice APIs (e.g., OpenAI Realtime, Gemini Live), MCP adoption statistics, or computer-use agent reliability benchmarks in 2025-26. These capability claims are general knowledge, not cited here.
