# GatorBait project agents

These are reusable bounded worker definitions under the existing controller. They replace reliance on a hosted Symphony workflow; they do not recreate its accounts, hidden prompts, connections, services or scheduled jobs.

**Nov. 29, 2026 (Brenden: "everything stays in Claude, Anthropic-native only"):** Jarvis is the one controller and production writer. The Codex and Muse seats are retired for new work, so the `.codex/agents/*.toml` definitions are history and are not deleted. Final artwork is made inside Claude with Anthropic-native tools; existing ChatGPT-origin masters stay valid with their recorded provenance. Jarvis owns intake and social outbound. No new third-party plugins.

| Agent | Job | Canonical instructions |
| --- | --- | --- |
| gatorbait-intake | Complete portal/Gmail sources, actual account identity and canonical dedupe | [Intake](gatorbait-intake.md) |
| gatorbait-copy-desk | Supported edits, trusted-writer quick checks and house voice | [Copy desk](gatorbait-copy-desk.md) |
| gatorbait-publication-qc | Independent public/native byline, image and full-copy verification | [Publication QC](gatorbait-publication-qc.md) |
| gatorbait-gameday-desk | Game-day posts, final recap and band data from ESPN | [Team roster](../docs/team/TEAM.md) |
| gatorbait-recruiting-desk | Recruiting, portal and NIL under the two-outlet rule | [Team roster](../docs/team/TEAM.md) |
| gatorbait-design-desk | Codex briefs and QC of returned art | [Team roster](../docs/team/TEAM.md) |
| gatorbait-muse-handoff | Art briefs and provenance, exact-item social packets and honest delivery states under Jarvis (Muse seat retired for new work) | [Muse handoff](gatorbait-muse-handoff.md) |
| gatorbait-youtube-studio | Thumbnail, title, description, chapters, live checklist, test plan and Shorts picks for YouTube; never uploads | [YouTube desk](../.claude/agents/gatorbait-youtube-studio.md) |
| gatorbait-learning-desk | After every task: lessons, checklist fixes, new agent roles, guards | [Learning desk](../.claude/agents/gatorbait-learning-desk.md) |

Project Codex definitions live in `.codex/agents/*.toml` and Claude definitions in `.claude/agents/*.md`. Both load these portable briefs and canonical skills. Models, reasoning effort, provider permissions and connections inherit from the parent; definitions grant no additional access. Hosts must load/discover the updated project before use. This commit does not prove any running agent or automated intake.

Load only the worker needed for a separable task. One controller serializes live publication and corrections; the QC reviewer independently verifies outcomes. No extra scheduler, publisher, social claim registry or paid capacity is created. Existing explicit send/account/money boundaries stay in force.

Codex format reference: https://developers.openai.com/codex/multi-agent/ (project-scoped standalone custom-agent files, name/description/developer_instructions; verified October 29, 2026).

Team roster, post pipeline v2, peer approval and peer learning loops: [docs/team/TEAM.md](../docs/team/TEAM.md), [PIPELINE.md](../docs/team/PIPELINE.md), [AUTONOMY.md](../docs/team/AUTONOMY.md), [PEER-LOOPS.md](../docs/team/PEER-LOOPS.md). The three new desk definitions exist only under `.claude/agents/`.

Every agent runs [docs/learning/AGENT-LOOP.md](../docs/learning/AGENT-LOOP.md) (Dec. 29, 2026).
