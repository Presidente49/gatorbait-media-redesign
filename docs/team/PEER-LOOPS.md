# Peer loops: desks run learning loops on each other

Brenden, Dec. 6, 2026: "you can run recursive learning loops on each other." Extends [LEARNING-LOOP](../LEARNING-LOOP.md); no new scheduler or board. Roster: [TEAM](TEAM.md). Approvals: [AUTONOMY](AUTONOMY.md). Flow: [PIPELINE](PIPELINE.md). Logs: [docs/learning](../learning/README.md).

## 1. Pairs

| Desk (output reviewed) | Reviewer |
| --- | --- |
| Copy desk | Publication QC |
| Jarvis site changes | Publication QC plus a second agent |
| Codex art | Design-team QC, then Jarvis |
| Muse packets | Jarvis |
| Recruiting facts | Independent re-check agent |
| Game-day desk | Copy desk |
| Newsroom desk | Copy desk |

## 2. The loop (each cycle, per desk)

1. **Sample** the last 5 outputs.
2. **Score** against the written checklist: [house voice check](../../skills/gatorbait-writer/references/HOUSE-VOICE-CHECK.md), fact-check line refs, cover-variety rules, 390/430/1366 QC, AP style, Brenden's complaints ([LESSONS-DIGEST](../LESSONS-DIGEST.md)).
3. **Record** misses and wins as dated one-liners in `docs/learning/<desk>.md`.
4. **Change one thing** (a prompt line, a checklist item, a template) by PR, and record the change.
5. **Re-sample** next cycle. **Close the loop after two clean cycles.**

## 3. Recursion, depth two

Each week one desk reviews the reviewer's last loop log: did it change exactly one thing, was the change real (in the PR), did the miss rate drop? Reviewers of reviewers are not reviewed further, so it terminates. The weekly Jarvis sweep reviews the top level.

## 4. Seeds (Dec. 6, real misses)

| Desk | Miss | First change to try |
| --- | --- | --- |
| Design | Template cards on the bowl story (Brenden hated them) | Cover step compares against newest eight and rejects a repeated layout |
| Design | Duke photos on a Vermont cover; FSU colors on a Nebraska cover | Cover brief names opponent, event date and colors; QC checks them |
| Copy | Stale "As of" dates | Fact list gets a date row; recompute against publish time |
| Newsroom | Posts left unpublished for hours | Intake receipt carries a publish-by time; sweep flags overdue drafts |
| All | Publishing agents blocked on permission prompts | AUTONOMY section 7: report once, do not work around |

## 5. Guardrails

Loops may change prompts, checklists and templates in docs by PR. They may not change hard lines, permissions or settings, or approve their own change (the reviewer approves it). Brenden-only items stay his.

## 6. Metrics and baselines

| Metric | Source | Baseline |
| --- | --- | --- |
| Miss rate (misses per 5 outputs) | Loop log | Set at first cycle |
| Time to publish (filing to live) | Wix post dates vs intake receipt | First cycle |
| Cover variety score (distinct layouts of newest 8) | Media bin plus cover compare | First cycle |
| QC fail rate | Publication QC receipts in #34 | First cycle |
| Sessions by source at 24 hours and 7 days | GA4 via Windsor | First cycle |

No baseline exists yet; the first cycle sets it. Do not invent numbers.
