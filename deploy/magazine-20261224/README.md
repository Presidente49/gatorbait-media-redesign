# Magazine, Dec. 24, 2026: Sold on Saturdays

Buddy Martin cover story, plus 22 returning players, the women's win over Florida A&M and a fresh bill date.

| Object | Before | Change | Rollback |
|---|---|---|---|
| Loader embed `1dd74333` | rev 215 (now 216) | `tools/magazine-speed/loader.html` | `rollback/1dd74333-rev215.html` |
| Homepage card embed `7ca45db7` | rev 9 (now 10) | edition data only | edition data in `../magazine-20261223/7ca45db7-edition.json` |
| /magazine share tags `STATIC_PAGE/nh0hy` | "New Rules. Same Swamp." | title, description, image, alt, JSON-LD | `../magazine-20261223` release values; share image `d3cfa5_dde1dab89bac47db90ed474ebca4affc~mv2.jpg` |

Bundle commit `7aa4567acefd484dd61b40ceb97902aabc3cd8cb`. The cover is Wix file `d3cfa5_acb956b3a6994a54b05f62a49560eddf~mv2.jpg` (source art in `assets/creative/magazine-20261224/`): jsDelivr answered some fresh cover requests with 403 "Package size exceeded 50 MB" and 429. The loader now tries fastly, cdn, then gcore. Share image: `d3cfa5_4fe78f9578bd41e1afb3f4c34346140b~mv2.jpg`.
QA: `qa.mjs <outdir>` and `loader-hosts.mjs` in this folder.

## Christmas edition, same day

Live: loader rev 217, homepage card rev 11, share tags updated.

New cover and share art (`cover-christmas/`), the Christmas Eve poem as its own section, new pins. Bundle `48ba78ff68b91f6beae6c67ee999ff46c8d209a5`. Cover `d3cfa5_ae3a9543ba384fd880e97f8d11989cb0~mv2.jpg`, share `d3cfa5_71deb6c9a18a4237b61c3f7e763f1eb8~mv2.jpg`. Buddy Martin's photo is unretouched; garland, lights and ornaments are drawn around it.
Rollback: loader `rollback/1dd74333-rev216.html`; card and share tags to "Sold on Saturdays" with share image `d3cfa5_4fe78f9578bd41e1afb3f4c34346140b~mv2.jpg`.
