"use client";

import { useMemo, useState } from "react";

type Scores = { containment: number; evidence: number; coordination: number; continuity: number };
type Decision = { title: string; detail: string; outcome: string; delta: Partial<Scores>; strong?: boolean };
type Inject = { time: string; title: string; intel: string; question: string; decisions: Decision[] };
type Scenario = { id: string; code: string; title: string; sector: string; description: string; pressure: string; injects: Inject[] };

const scenarios: Scenario[] = [
  {
    id: "ransomware", code: "R-17", title: "Ransomware at the resource center", sector: "Community nonprofit",
    description: "A case manager reports renamed files, a ransom note, and an unavailable shared drive during client intake.", pressure: "Client services depend on the affected systems today.",
    injects: [
      { time: "08:42", title: "The first locked workstation", intel: "One staff laptop shows files ending in .locked. The user opened an unexpected delivery document ten minutes earlier. Other employees can still reach the shared drive.", question: "What is your first coordinated move?", decisions: [
        { title: "Isolate and preserve", detail: "Disconnect the affected device from networks, keep it powered, record the user’s observations, and activate the incident lead.", outcome: "You limit likely spread while preserving volatile evidence and a clear first-witness account.", delta: { containment: 24, evidence: 18, coordination: 12, continuity: 4 }, strong: true },
        { title: "Restart and run cleanup", detail: "Reboot the laptop, delete the note, and run the installed antivirus before telling anyone.", outcome: "The reboot may destroy volatile evidence, and an uncoordinated cleanup does not address shared credentials or lateral movement.", delta: { containment: -12, evidence: -24, coordination: -12 } },
        { title: "Warn everyone by email", detail: "Send the screenshot to all staff and ask whether anyone else sees a ransom note.", outcome: "Awareness increases, but email may be affected and the compromised device remains connected during the delay.", delta: { containment: -8, coordination: 8, continuity: -4 } },
      ]},
      { time: "09:05", title: "The shared drive begins changing", intel: "File-change alerts spike across two departments. The identity console shows a successful overseas login to the original user’s cloud account. Backups exist, but no one remembers the last restore test.", question: "How do you contain without losing the whole day?", decisions: [
        { title: "Targeted identity and storage containment", detail: "Disable the compromised session, preserve identity logs, isolate affected shares, block known indicators, and move critical teams to the documented continuity process.", outcome: "Targeted controls reduce attacker access while keeping unaffected services available and preserving data for analysis.", delta: { containment: 26, evidence: 15, coordination: 12, continuity: 18 }, strong: true },
        { title: "Shut down every system", detail: "Pull power across all offices and cloud-connected devices immediately.", outcome: "Broad shutdown may stop some activity, but it disrupts services and can eliminate volatile evidence without a scoped containment plan.", delta: { containment: 6, evidence: -16, continuity: -24, coordination: -4 } },
        { title: "Restore the shared drive now", detail: "Start restoring the most recent backup over the affected share while users remain connected.", outcome: "Unverified persistence and active sessions can encrypt restored data, and an untested backup may not meet recovery needs.", delta: { containment: -18, evidence: -6, continuity: -12 } },
      ]},
      { time: "11:20", title: "The story leaves the building", intel: "A board member receives a ransom email. A local reporter asks whether client data was stolen. The attacker claims to have records but provides no proof.", question: "Who speaks, and what do they say?", decisions: [
        { title: "Use a verified communications process", detail: "Brief leadership and counsel, contact insurer and appropriate authorities, document facts and unknowns, assign one spokesperson, and avoid unsupported breach claims.", outcome: "The organization communicates known facts consistently while legal, insurance, client, and law-enforcement duties are evaluated.", delta: { evidence: 8, coordination: 28, continuity: 12 }, strong: true },
        { title: "Deny a breach immediately", detail: "Tell the reporter no information left the network because there is no proof yet.", outcome: "An absolute denial outruns the evidence and may damage trust if later investigation finds exfiltration.", delta: { evidence: -8, coordination: -20, continuity: -8 } },
        { title: "Let each department respond", detail: "Ask program managers to answer clients and partners based on what they know.", outcome: "Conflicting messages and uncontrolled disclosure create confusion and increase legal and reputational risk.", delta: { coordination: -24, continuity: -10 } },
      ]},
    ],
  },
  {
    id: "bec", code: "F-09", title: "The changed vendor payment", sector: "Food-access charity",
    description: "A trusted vendor’s email thread contains new bank instructions, and a five-figure transfer has already been sent.", pressure: "The vendor says it never changed accounts and needs payment to continue deliveries.",
    injects: [
      { time: "10:12", title: "The call from accounts payable", intel: "The payment specialist used instructions from an existing email thread. The message included the director’s familiar writing style and a matching signature.", question: "What action has the best chance of limiting financial loss?", decisions: [
        { title: "Call the bank and activate response", detail: "Contact the financial institution using a known number, request a transfer recall/fraud hold, preserve the email, and alert the incident and finance leads.", outcome: "Fast bank contact can improve recovery chances while preserving the evidence needed for investigation and reporting.", delta: { containment: 25, evidence: 18, coordination: 20, continuity: 8 }, strong: true },
        { title: "Reply to the email thread", detail: "Ask the vendor to confirm the new account and wait for a response.", outcome: "The attacker may control the thread and use the delay to move funds beyond recovery.", delta: { containment: -22, evidence: -4, coordination: -8 } },
        { title: "Wait for the monthly reconciliation", detail: "Mark the transaction for review and avoid alarming leadership until the bank statement arrives.", outcome: "Delay sharply reduces options for recalling funds and leaves the compromised mailbox active.", delta: { containment: -28, coordination: -15, continuity: -8 } },
      ]},
      { time: "10:37", title: "A forwarding rule is discovered", intel: "The director’s mailbox forwards invoice messages to an external address. A successful login used legacy authentication three weeks ago. Two more vendors received bank-change requests.", question: "How do you scope and contain the account compromise?", decisions: [
        { title: "Revoke, preserve, then investigate", detail: "Revoke sessions and tokens, disable risky authentication, preserve mailbox and identity logs, reset credentials through a verified channel, and search for related rules and messages.", outcome: "The response removes attacker persistence while retaining the evidence needed to understand scope and notify affected partners.", delta: { containment: 27, evidence: 22, coordination: 12, continuity: 10 }, strong: true },
        { title: "Delete the forwarding rule only", detail: "Remove the obvious rule and monitor the inbox for another suspicious message.", outcome: "Active sessions, tokens, and other persistence mechanisms can remain, while deletion changes evidence before collection.", delta: { containment: -10, evidence: -12, continuity: -2 } },
        { title: "Immediately delete the mailbox", detail: "Remove the account so no attacker can access it again.", outcome: "Deletion interrupts business operations and risks losing relevant mail, configuration, and audit evidence.", delta: { containment: 6, evidence: -25, continuity: -20 } },
      ]},
      { time: "12:05", title: "Partners need an answer", intel: "One vendor clicked a file sent by the compromised account. Staff are asking whether every payment must stop. The board wants a one-sentence explanation.", question: "What is the most useful coordinated response?", decisions: [
        { title: "Segment the audience and the action", detail: "Send targeted, approved notices to exposed vendors, add out-of-band payment verification, keep unaffected payments moving, and brief the board with facts, impact, and next update time.", outcome: "Specific audiences receive useful actions without freezing every business process or creating inconsistent claims.", delta: { coordination: 27, continuity: 23, evidence: 5 }, strong: true },
        { title: "Pause every payment indefinitely", detail: "Freeze all disbursements until the full investigation ends.", outcome: "The decision reduces immediate payment risk but can interrupt food deliveries and other mission-critical obligations without a risk-based exception process.", delta: { containment: 8, continuity: -25, coordination: -5 } },
        { title: "Send one public statement", detail: "Post a general warning on social media and ask everyone to be careful.", outcome: "A generic post does not reach every exposed party with the specific steps they need and may create avoidable speculation.", delta: { coordination: -12, continuity: -5 } },
      ]},
    ],
  },
  {
    id: "donor", code: "D-24", title: "Donor portal account takeover", sector: "Youth-services foundation",
    description: "Donors report password-reset messages they did not request and small unfamiliar charges through saved payment methods.", pressure: "A fundraising campaign is live, and disabling the portal may interrupt essential donations.",
    injects: [
      { time: "14:03", title: "A pattern in support tickets", intel: "Nine donor accounts show logins from hosting providers, and the attempts reuse common username/password pairs. Staff admin accounts show no matching logins.", question: "How do you respond to likely credential stuffing?", decisions: [
        { title: "Risk-based access containment", detail: "Block abusive sources, rate-limit authentication, force resets for affected accounts, invalidate their sessions, enable stronger MFA options, and preserve access logs.", outcome: "The organization interrupts automated takeover while minimizing disruption to unaffected donors and preserving evidence.", delta: { containment: 26, evidence: 17, coordination: 10, continuity: 16 }, strong: true },
        { title: "Take the entire site offline", detail: "Disable the public website and donation portal until every donor resets a password.", outcome: "The attack stops, but the organization loses campaign availability without first testing narrower controls.", delta: { containment: 14, evidence: 0, continuity: -24 } },
        { title: "Email a general password reminder", detail: "Tell all donors to choose stronger passwords and leave current sessions active.", outcome: "Education alone does not terminate attacker sessions or slow active automated attempts.", delta: { containment: -20, coordination: 5, continuity: -3 } },
      ]},
      { time: "14:31", title: "Payment and privacy questions", intel: "The processor confirms tokenized payment methods were used for small charges. Logs show names, emails, donation history, and partial addresses viewed from compromised accounts.", question: "What do you preserve and who joins the response?", decisions: [
        { title: "Build an evidence-backed scope", detail: "Preserve application, identity, payment, and support records; involve privacy, legal, processor, insurer, and leadership; track affected records and notification decisions.", outcome: "A cross-functional scope supports accurate recovery, contractual decisions, and any required notices without guessing.", delta: { evidence: 28, coordination: 24, containment: 8, continuity: 8 }, strong: true },
        { title: "Treat it only as a password issue", detail: "Ask the web developer to reset passwords and close the technical ticket.", outcome: "The response misses payment abuse, privacy impacts, partner obligations, and the need to understand which records were accessed.", delta: { evidence: -18, coordination: -20 } },
        { title: "Export all donor data for review", detail: "Download the complete production database to several staff laptops for manual comparison.", outcome: "Uncontrolled copies expand sensitive-data exposure and complicate evidence handling.", delta: { evidence: -20, containment: -10, coordination: -5 } },
      ]},
      { time: "16:10", title: "Recovery during the campaign", intel: "Attack traffic has dropped, but donors remain worried. The development vendor proposes restoring yesterday’s portal snapshot, which would remove today’s legitimate gifts.", question: "How do you recover with confidence?", decisions: [
        { title: "Validate controls and reconcile data", detail: "Verify attacker sessions are gone, test authentication controls, reconcile legitimate transactions, monitor for recurrence, and communicate specific recovery actions and support paths.", outcome: "Recovery is based on tested controls and reconciled records, protecting both trust and mission continuity.", delta: { continuity: 28, containment: 12, coordination: 18, evidence: 8 }, strong: true },
        { title: "Restore immediately", detail: "Accept the proposed snapshot so the team can declare the incident closed today.", outcome: "An unvalidated restore can lose donations and bring vulnerable configurations or active sessions back into service.", delta: { continuity: -20, containment: -12, evidence: -8 } },
        { title: "Keep the portal closed for a month", detail: "Move all giving to checks while the organization waits for certainty.", outcome: "Extended closure may reduce near-term cyber risk but creates avoidable mission and donor-access costs without defined recovery criteria.", delta: { containment: 5, continuity: -26, coordination: -8 } },
      ]},
    ],
  },
];

const baseline: Scores = { containment: 45, evidence: 45, coordination: 45, continuity: 45 };
const labels: Record<keyof Scores, string> = { containment: "Containment", evidence: "Evidence", coordination: "Coordination", continuity: "Continuity" };
const clamp = (value: number) => Math.max(0, Math.min(100, value));

export default function Home() {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Scores>(baseline);
  const [history, setHistory] = useState<{ inject: string; choice: string; outcome: string }[]>([]);
  const [lastOutcome, setLastOutcome] = useState("");
  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];
  const complete = active && step >= scenario.injects.length;
  const current = scenario.injects[step];
  const total = useMemo(() => Math.round(Object.values(scores).reduce((sum, value) => sum + value, 0) / 4), [scores]);

  function start() { setActive(true); setStep(0); setScores(baseline); setHistory([]); setLastOutcome(""); setTimeout(() => document.querySelector("#exercise")?.scrollIntoView({ behavior: "smooth" }), 0); }
  function decide(decision: Decision) {
    setScores((currentScores) => ({
      containment: clamp(currentScores.containment + (decision.delta.containment ?? 0)), evidence: clamp(currentScores.evidence + (decision.delta.evidence ?? 0)),
      coordination: clamp(currentScores.coordination + (decision.delta.coordination ?? 0)), continuity: clamp(currentScores.continuity + (decision.delta.continuity ?? 0)),
    }));
    setHistory((items) => [...items, { inject: current.title, choice: decision.title, outcome: decision.outcome }]); setLastOutcome(decision.outcome); setStep((value) => value + 1);
  }

  return (
    <main>
      <header className="topbar"><a className="logo" href="#top"><span>BC</span><strong>BreachCoach</strong></a><p>Tabletop incident-response lab</p><nav><a href="#scenarios">Scenarios</a><a href="#method">Method</a><a href="#resources">Guidance</a></nav></header>
      <section className="hero" id="top"><div><p className="eyebrow">Cyber resilience for community organizations</p><h1>Practice the breach<br /><em>before the breach.</em></h1><p className="lead">A decision-driven incident-response simulator for nonprofits with limited staff, high trust, sensitive communities, and no time for a 200-page playbook during a crisis.</p><div className="hero-actions"><a className="primary" href="#scenarios">Launch an exercise</a><a className="secondary" href="#method">How scoring works</a></div></div><aside className="terminal-card"><div className="terminal-bar"><span>LIVE EXERCISE PREVIEW</span><i /></div><code>08:42:17  ALERT  unusual file changes</code><code>08:43:02  USER   shared drive unavailable</code><code>08:43:18  AUTH   anomalous cloud login</code><div className="terminal-question">Your next decision changes the outcome.</div><div className="terminal-meters"><span><b style={{width:"78%"}} />Containment</span><span><b style={{width:"63%"}} />Evidence</span><span><b style={{width:"71%"}} />Coordination</span></div></aside></section>

      <section className="scenario-section" id="scenarios"><div className="section-heading"><div><p className="eyebrow">Choose the pressure test</p><h2>Three missions. Real tradeoffs.</h2></div><p>Each exercise contains three escalating injects. You will balance containment, evidence, coordination, and continuity—then receive a decision-by-decision debrief.</p></div><div className="scenario-grid">{scenarios.map((item) => <button key={item.id} className={`scenario-card ${scenarioId===item.id?"selected":""}`} onClick={()=>{setScenarioId(item.id);setActive(false)}}><span>{item.code}</span><small>{item.sector}</small><h3>{item.title}</h3><p>{item.description}</p><b>{scenarioId===item.id?"Selected":"Select scenario"} →</b></button>)}</div><div className="briefing"><div><span>MISSION BRIEF</span><h3>{scenario.title}</h3><p>{scenario.description}</p></div><div><span>OPERATIONAL PRESSURE</span><p>{scenario.pressure}</p></div><button className="primary" onClick={start}>Start {scenario.code}</button></div></section>

      {active && <section className="exercise" id="exercise"><div className="exercise-top"><div><p className="eyebrow">Exercise {scenario.code}</p><h2>{scenario.title}</h2></div><div className="progress-label">{complete?"Debrief ready":`Inject ${step+1} of ${scenario.injects.length}`}<div><b style={{width:`${complete?100:(step/scenario.injects.length)*100}%`}} /></div></div></div><div className="scoreboard">{(Object.keys(scores) as (keyof Scores)[]).map((key)=><div key={key}><span>{labels[key]}</span><strong>{scores[key]}</strong><i><b style={{width:`${scores[key]}%`}} /></i></div>)}</div>
        {!complete && current && <div className="inject"><aside><span>SIMULATED TIME</span><strong>{current.time}</strong><p>Inject {step+1}</p><div className="timeline">{scenario.injects.map((item,index)=><i key={item.time} className={index<=step?"active":""}>{item.time}</i>)}</div></aside><article><p className="signal">NEW INTELLIGENCE</p><h3>{current.title}</h3><p className="intel">{current.intel}</p><h4>{current.question}</h4><div className="decision-grid">{current.decisions.map((decision,index)=><button key={decision.title} onClick={()=>decide(decision)}><span>OPTION {String.fromCharCode(65+index)}</span><strong>{decision.title}</strong><p>{decision.detail}</p></button>)}</div>{lastOutcome&&<p className="last-outcome"><strong>Previous outcome:</strong> {lastOutcome}</p>}</article></div>}
        {complete && <div className="debrief"><div className="final-score"><span>READINESS SCORE</span><strong>{total}</strong><small>/100</small><p>{total>=80?"Disciplined responder":total>=60?"Resilient foundation":"Important gaps surfaced"}</p></div><div className="debrief-copy"><p className="signal">AFTER-ACTION REVIEW</p><h3>Your decisions under pressure</h3><p>The value of a tabletop is the conversation it creates. Review where your choices protected evidence and mission delivery—and where a written role, contact, or recovery criterion would have changed the outcome.</p><button className="print" onClick={()=>window.print()}>Print exercise debrief</button><button className="restart" onClick={start}>Run again</button></div><ol className="history">{history.map((item,index)=><li key={`${item.inject}-${index}`}><span>{String(index+1).padStart(2,"0")}</span><div><small>{item.inject}</small><h4>{item.choice}</h4><p>{item.outcome}</p></div></li>)}</ol></div>}
      </section>}

      <section className="method" id="method"><div className="section-heading inverse"><div><p className="eyebrow">Response is a team sport</p><h2>What the simulator measures</h2></div><p>Aligned with the idea that incident response is integrated across cybersecurity risk management, not isolated in an IT emergency binder.</p></div><div className="method-grid"><article><span>01</span><h3>Containment</h3><p>Limit attacker access and spread using scoped actions that match the evidence.</p></article><article><span>02</span><h3>Evidence</h3><p>Preserve volatile, limited-retention, and decision-relevant records before they disappear.</p></article><article><span>03</span><h3>Coordination</h3><p>Activate technical, leadership, legal, insurance, partner, and communications roles.</p></article><article><span>04</span><h3>Continuity</h3><p>Protect essential services and define evidence-based criteria for safe recovery.</p></article></div></section>
      <section className="resources" id="resources"><div><p className="eyebrow">Authoritative references</p><h2>Continue the exercise.</h2><p>BreachCoach is a learning environment, not a replacement for professional response, legal advice, insurance requirements, or your organization’s approved plan.</p></div><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noreferrer"><span>NIST SP 800-61 Rev. 3</span><strong>Incident Response Recommendations and Considerations</strong><b>Open guidance ↗</b></a><a href="https://www.cisa.gov/stopransomware/ransomware-guide" target="_blank" rel="noreferrer"><span>CISA</span><strong>#StopRansomware Guide</strong><b>Open guidance ↗</b></a></section>
      <footer><strong>BreachCoach</strong><p>Built by Hamzah Zuhrah as a public-interest cybersecurity project for community-serving organizations.</p></footer>
    </main>
  );
}
