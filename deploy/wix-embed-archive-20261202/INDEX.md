# Wix custom embed archive, Dec. 2, 2026

Backup of the 43 custom embeds that were disabled on Dec. 2, 2026, taken before cleanup (Brenden: clear out dead code). To restore one: POST https://www.wixapis.com/embeds/v1/custom-embeds with the saved customEmbed fields (name, enabled, loadOnce, position, embedData).

- Site: `18fb3a4e-d7f6-414a-aeb9-3047db3ea115` (https://www.gatorbaitmedia.com/)
- Source: read-only `GET https://www.wixapis.com/embeds/v1/custom-embeds` (list) and `GET .../custom-embeds/{id}` (each), Dec. 2, 2026. Nothing in Wix was changed.
- At capture: 105 custom embeds total, 43 `enabled: false` (archived here), 62 enabled (listed in `enabled-inventory.md`, no HTML).
- Each `disabled/<id>.json` is the full `customEmbed` object exactly as Wix returned it (including `domain` where Wix set one). `embedData.html` is byte-exact.
- Verification: for every file, the HTML length (JavaScript UTF-16 `.length`, as Wix reported) and the SHA-256 of the UTF-8 HTML were computed inside Wix at read time and matched against the saved file. 43 of 43 match.
- When restoring, send `enabled: true` only if the embed should go live again; `id` and `revision` are assigned by Wix and are not sent on create.

| # | id | name | position | loadOnce | category | html length | sha256 (html, UTF-8) | revision |
|---|---|---|---|---|---|---|---|---|
| 1 | `2da582cf-6935-4255-b248-e14add7e82a8` | Google AdSense Auto Ads | HEAD | true | ADVERTISING | 147 | `9d7b109f37d3661718a08878f68f195952f0918bdc84804c293a25baaa7c7a7b` | 10 |
| 2 | `2f57bc6b-e05f-4a96-adf3-cb02e2b18e51` | GBM - Homepage Safe Prepaint Shield v2 | HEAD | false | ESSENTIAL | 1866 | `23529543767c1a16fd41f308289fadece1c252e3836cce21f5ad049aafe697b1` | 19 |
| 3 | `00a976dd-49ca-4894-aaf6-bcf131a268d4` | GBM - Remove Franz Morning Promo v1 [SAFE MODE OFF] | HEAD | false | ESSENTIAL | 1387 | `ef7c16e24c4739441e04585c89993b30d7b32c36c9938fe110aeda71d31ac453` | 4 |
| 4 | `15302fb2-44ef-4a93-a2a8-899731a6c197` | GBM - Sitewide Footer Gap Guard v4 | HEAD | false | ESSENTIAL | 2462 | `41e7b02fe34c82e1974ae36ba8fd170ef4b971c53f3dfa9f259ac43dab3fc557` | 10 |
| 5 | `109a8870-0fb3-4e9f-8b41-cf6c0875472d` | GBM - AdSense Auto Ads Free Routes v1 | HEAD | false | ADVERTISING | 621 | `7c7756194e5319246fe0a5aaf5e6f58657c658262c62be2676c4bc12f57d05bc` | 4 |
| 6 | `8a1dc0f5-1cc6-40b5-9047-ae3c45769fcd` | GBM - Message Board 404 Guard [SAFE MODE OFF] | HEAD | false | ESSENTIAL | 1571 | `dc3aa4d2ba7c46068791d5d6550de282742e04831f6796875fa537e7f1dcc831` | 2 |
| 7 | `471ba402-2f4c-4118-adf6-4f8cbed89382` | GBM - Homepage Ad Presentation v1 [SAFE MODE OFF] | HEAD | false | ADVERTISING | 1602 | `4ad7dba6a2819a2fdeb8679ea8701b25a4c8c2da0edf677be05ad8394532de65` | 2 |
| 8 | `617d95fb-b32c-4cba-8125-14546a2ec41e` | GBM - Mobile Optimization v1 DISABLED conflicting legacy layer | HEAD | false | ESSENTIAL | 6232 | `464cb886f55212f4fcae88b820e071eca3210ee999cec9b2cf07382f06e43673` | 2 |
| 9 | `ed3718cc-5ca3-485b-a7dc-1c697afdcd5f` | GBM - Legacy Homepage Hard Delete v2 (prepaint bounded) | HEAD | false | ESSENTIAL | 2939 | `8275f1d1767dcff9a8947fb47cba70a037756b503dd76951ab879cd0d8eacd8f` | 9 |
| 10 | `dd2b9790-a520-4000-baca-0fac9f18871a` | BACKUP - Newsroom loader revision 54 before original Gazette launch | HEAD | false | ESSENTIAL | 12008 | `9e8bb48ac93164d28d24115ea01094f6b90fb9905e84ebfab3f8f778a667dba7` | 1 |
| 11 | `72189876-c80a-4cac-ae21-c5354eeefce1` | GBM - Game Day Rosters (Ole Miss at Florida, Sept. 26) | HEAD | false | ESSENTIAL | 13731 | `68fec451e7f73a689af353308385f31b5c2f9b5ffe866e03db44c97f33e09ac4` | 3 |
| 12 | `53e15504-76c9-4551-90fe-4defe7cad84d` | GBM - Latest page v1 (multi-column news front) | HEAD | false | ESSENTIAL | 13818 | `b9dca8244f80724a75b249154fe1cd5018376bca9003082d260e2f85652f5738` | 14 |
| 13 | `5a7c1f57-e564-40d6-801f-09087e56020c` | GBM - Chomp Meter v1 (Win Probability) | HEAD | false | ESSENTIAL | 4952 | `4fe76b3159f16ef2f5e1e4262cb3cf2b7dc56260c52d7ac28cfa172f471dcaa5` | 14 |
| 14 | `513eee8c-5c7f-46fe-aea4-5bbbd38be08c` | GBM - Game Day Chant Player v1 (Audio) | HEAD | false | ESSENTIAL | 3767 | `8f0651a598caefb8e626b2b34caf8088efd2889f0a11bb6b9e3ab422647ada8e` | 3 |
| 15 | `a3acdf19-7300-4956-aeeb-5f32efede751` | GBM - Game Center v1 (style) | HEAD | false | ESSENTIAL | 5636 | `691ff9d3436c3989d94c24931e04efccfbd9a557fb090fa65a9e5c66db8d6d90` | 2 |
| 16 | `bdb6094b-fa92-40e5-a1ed-f83b5f4ad6cc` | GBM - Game Center v1 (script) | HEAD | false | ESSENTIAL | 12263 | `ec0d36398e2b7f522a31a0ab147745d68e7d99e8a9947aebc096148863f4fe71` | 6 |
| 17 | `fdf0a3e3-a260-45f3-a298-7820eeaddbef` | GBM - Game Center v1 (extras: field, SEC, rankings, ticker) | HEAD | false | ESSENTIAL | 12862 | `7434d17f7278e3d5d94cd1fbbd1c134b8d0ae013b91a50820177b6a1c8e90d61` | 6 |
| 18 | `b5984d6d-b604-48c0-82d4-e9224083696c` | GBM - Game Center v1 (banners, quarter scores, share) | HEAD | false | ESSENTIAL | 6338 | `2c37420a9dc3ab8784e3c195966fe91beb503b560747361e8cf6c2d087893759` | 2 |
| 19 | `60f89132-2771-4733-8e47-9e4ece60c8a1` | GBM - Game Center v1 (game update - edit me) | HEAD | false | ESSENTIAL | 1389 | `f0281966c45b11117af65ec7cb9dc53267c96090906da1ce6b911fe5bb2741f8` | 7 |
| 20 | `877bdac7-5f59-42c1-b5aa-00f6d41a2d84` | GBM - Home Game Tracker v1 (score-first, live field) | HEAD | false | ESSENTIAL | 3325 | `d7f724358f82bdc2df841882a5cd4f04298428170fff6b33eec6c0a773b1659a` | 4 |
| 21 | `67392d2d-81dc-44c0-bd93-9ea4cb4613e5` | BACKUP - Home Code rev61 (Gazette restore, Oct. 18 before Swamp Night) | HEAD | false | ESSENTIAL | 14867 | `e1959287e4734c74284d40620e106fca02e50c387a83011cf5c86cb9af843f55` | 1 |
| 22 | `54eedbe3-d73c-43d8-9ea3-81967ce113fa` | GBM - Latest Feed v1 | HEAD | false | ESSENTIAL | 4437 | `d17122fb9bc6499e49066c3b66cbe00c6ca05d8f575db6b773068f34c897dc8c` | 5 |
| 23 | `19917181-5666-47bf-8080-1c702fa0490f` | GBM - Magazine Subscribe Prompt v1 | HEAD | false | ESSENTIAL | 859 | `90288b666538ce94f0a2f2a9eaaa0e9bc9fb52ecac436e00ea3ad8742c23883e` | 2 |
| 24 | `609d814d-3fe5-4e41-a64d-6019160c3ac7` | GBM - Schedule v2 (lean, no roster polling) | BODY_END | false | ESSENTIAL | 7826 | `549d18318ab223f3d7f392dc16ad3ddacaa2e539019b706c1b0e4afb49c05a1f` | 5 |
| 25 | `ccddc822-4ebd-4141-af10-536e58485b26` | GBM - Article Nav v3 (event-driven stable footer) [SAFE MODE OFF] | BODY_END | false | ESSENTIAL | 8565 | `ec8b59e63b3d51ffbcbd00df5dad291c3ff8865dc0d7e14334592cb4bf214f9b` | 7 |
| 26 | `9a4f380c-1100-4113-9a8f-5e4e105aa0b6` | GBM - Magazine Gallery v3 | BODY_END | false | ESSENTIAL | 5163 | `906e052d57b12fd1be4295475e99996b6053f6417837298059f7000ba911ce09` | 2 |
| 27 | `f1d3c270-b574-4c2e-8207-4124a1c96d6c` | GBM - Live Player (Restream) v1 | BODY_END | false | ESSENTIAL | 1671 | `5de4019fbe9abfa8adafcdc0ae24dd99172462fc3b174bd179ad778206791829` | 3 |
| 28 | `75ee2918-93d7-4eaa-9d64-bf6d206b8f9b` | GBM - Watch Playlists v1 | BODY_END | false | ESSENTIAL | 2659 | `492c7623d5ddfe0178d1bd1213b74611ed920bfa19c5a1c66407398a3d833a43` | 5 |
| 29 | `4ed79a6f-9ddd-4ea4-92f1-9b46af728910` | GBM - Voices (Franz + Buddy) v1 | BODY_END | false | ESSENTIAL | 4310 | `cb309dc773c458d0380e66c9bd250fd8d2cdbc394a2fda27523b4b6bbfb2e62d` | 2 |
| 30 | `a9f86aa5-19d9-4ae7-ae1c-69999bde58e7` | GBM - Smart 404 Recovery v1 | BODY_END | false | ESSENTIAL | 3249 | `31a80b22b99bf70208510b453c9384c8bbac20ccd49d1da14d46d61a238e85ad` | 2 |
| 31 | `4409bdd9-abb2-4981-9455-46973dcc9a05` | GBM - Official ItemOrder Store v2 (bounded observer) [SAFE MODE OFF] | BODY_END | true | ESSENTIAL | 5346 | `e902c404e2b4847d5600e3eb1e55f255a1ad9a98f90c1a8eac32f31a9704322a` | 3 |
| 32 | `e093a7a9-697a-41a5-b9b9-106b09bd39c6` | BACKUP - GBM - Category Hub v1 revision 2 before Sep 13 cleanup | BODY_END | false | ESSENTIAL | 1893 | `47e451c7d36c891d8e87b014ef9b9323d85fd7860f7fc8c32eb30a07e7c1442a` | 1 |
| 33 | `b83aa50c-d59c-48a5-aa2f-971e1c7c6b7d` | BACKUP - Site Footer revision 5 before simplification | BODY_END | false | ESSENTIAL | 3994 | `97a6fa6182041b46191b4a21557e9440f84fb9d726992423f9821c95c39cba05` | 1 |
| 34 | `796b7ce7-b05e-4cc6-9d90-dcf7a6626270` | GBM - Mobile Pages + TV Menu v5 (retired - unified experience) | BODY_END | false | ESSENTIAL | 4087 | `3b61483b5a7e2f655311d2d04f0bb1d43b4270980fefd48e549a355d17e9b44c` | 6 |
| 35 | `21701294-d772-4b5f-b43e-c81055c58cfa` | GBM - Login Placement v2 (no clipping) [SAFE MODE OFF] | BODY_END | false | ESSENTIAL | 2823 | `35d78e1ad78643d81192732557d49871282ebae6a3c2fd41e23df670547ff47e` | 3 |
| 36 | `f644781b-8be2-461d-88a9-7bff8d5fef7a` | GBM - Editorial Sections + Clean Feeds v6 [SAFE MODE OFF] | BODY_END | false | ESSENTIAL | 7001 | `3d6642a5811aefd4af671a99fc814f45db79ff31fc258f2641a8780286c85baa` | 13 |
| 37 | `9b3eb505-b0ab-4837-a403-6998278331ad` | GBM - Unified Mobile Shell v2 [SAFE MODE OFF] | BODY_END | true | ESSENTIAL | 324 | `91391eda4a7a16c25c867326801647699de45ac6a386c47083c8c2efd610ef2d` | 4 |
| 38 | `9ce1fccf-d594-41e7-acaa-b1c433c89b0b` | GBM - Site Experience Pages + Print v1 [SAFE MODE OFF] | BODY_END | true | ESSENTIAL | 330 | `2c6b4c2207460b194c0234cf329c75e551b0af29f553d89f29e6fdc8fd10df58` | 2 |
| 39 | `a2238199-0572-489c-9736-2808c5fb73a4` | GBM - Newsletter CTA Bridge v2 (current labels only) [SAFE MODE OFF] | BODY_END | false | ESSENTIAL | 2208 | `fa529ff2e7a67bb0d2228d17f8027078ae45cb07e6db957136014a33de3678a7` | 3 |
| 40 | `14048e5a-da72-4a2c-9a49-855603b888de` | GBM - Remove Blog Follow Buttons v2 (bounded) [SAFE MODE OFF] | BODY_END | false | ESSENTIAL | 2417 | `418ffb0690882203a45901bb679055bcb3e8829bf7612386d901629709dfda50` | 3 |
| 41 | `d3f091bc-8f0a-41e9-88f2-a669b5bfef49` | GBM - Mobile Header Unifier v1 (disabled - universal native header) | BODY_END | false | ESSENTIAL | 1031 | `ffe221e22a3c7719ea4b087d19ec615eb8b3f26593d1935491bff2f4b87bf8dc` | 2 |
| 42 | `102d6ddd-cde0-4e02-9bb1-7ff5366dd314` | GBM - Latest News overlay patch disabled | BODY_END | false | ESSENTIAL | 2515 | `73deeecffb25e7b030e0c5e3a4ac2aa188f30ea83d5d1ff95eaefab2015d132e` | 7 |
| 43 | `41c200ed-b7af-49c8-a1d2-2ebc4c90618a` | GBM - Game day 10% banner (expires Nov. 1) | BODY_END | false | ESSENTIAL | 3281 | `f9be3618ae6c505812975e10ed572f46ea6b92400ecbf7eeb06ce58d699b9866` | 5 |
