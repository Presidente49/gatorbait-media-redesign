# Recruiting Watch test fixtures

Trimmed captures of real pages, read on Nov. 29, 2026, used to prove the parsers. Photos, video links and page chrome are removed; only the markup the parsers read is kept.

| File | Source |
|---|---|
| `espn-class-2027.html` | `https://www.espn.com/college-sports/football/recruiting/school/_/id/57/class/2027` (27 commits) |
| `247-commits-2027.html` | `https://247sports.com/college/florida/season/2027-football/commits/` (27 commits) |
| `247-teamrankings-2027.html` | `https://247sports.com/season/2027-football/teamrankings/`, first 25 rows (Florida No. 10, 261.24 points) |
| `espn-core-recruits-2027.json` | `sports.core.api.espn.com/.../seasons/2027/teams/57/recruits?limit=200` (27 ids) |
| `espn-core-recruit-260457.json` | `sports.core.api.espn.com/.../recruits/260457`. The school's street address stays in on purpose: the test checks that the parser drops it. |
| `247-challenge.html` | 247Sports' JavaScript "Client Challenge" page, as served to scripts |
| `floridagators-incapsula.html` | FloridaGators.com's Incapsula response (HTTP 403) |

Everything else the tests use is built inside the tests with fictional players (Avery Sample, Jordan Testcase and so on) and fictional X accounts. Those scenarios cover a commitment, decommitment, flip, signing, portal move and X post. None of it describes a real recruit, and none of it is published.
