# BreachCoach

BreachCoach is a decision-driven cybersecurity incident-response tabletop simulator for nonprofits and community-serving organizations. It turns a static plan into a practice environment where containment, evidence, coordination, and mission continuity compete under pressure.

## Included exercises

- Ransomware at a community resource center
- Business-email compromise and diverted vendor payment at a food-access charity
- Credential stuffing and donor account takeover at a youth-services foundation

Each scenario contains three escalating injects, three decisions per inject, scored outcomes, operational tradeoffs, a printable after-action review, and an evidence-backed debrief.

## Engineering highlights

- Typed scenario engine with reusable inject, decision, outcome, and score models
- Four independently changing readiness dimensions with bounded score calculations
- Decision history and after-action review generated entirely in session
- Responsive command-center interface with keyboard focus, reduced motion, and print styling
- No account, persistence, telemetry, or real incident data
- Production dependency audit with no known runtime vulnerabilities
- Server-render tests for all three missions and the scoring model

## Guidance and limitations

The response model is informed by [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) and the [CISA #StopRansomware Guide](https://www.cisa.gov/stopransomware/ransomware-guide). BreachCoach is an educational exercise—not incident-response, forensic, insurance, legal, regulatory, or breach-notification advice.

## Run and test

```bash
npm install
npm test
```
