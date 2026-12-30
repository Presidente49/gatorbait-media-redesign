// Remove the Cyber Weekend promo block from the automatic story email (automation e4ff0da9, email action 923601ea).
// Run after GATOR49 ends: Tuesday, Dec. 1, 11:59 p.m. ET (2026-12-02T04:59:59Z). Nothing sale-related goes before
// Tuesday, 11:55 p.m. ET (START-HERE, Nov. 28 standing orders).
//
// How: paste this function as the `code` of the Wix ExecuteWixAPI tool with siteId
// 18fb3a4e-d7f6-414a-aeb9-3047db3ea115 and hasMutations true. It is a content-only Set Email Content write: it sends no
// email and does not touch the automation's status, trigger, audience or sender. It deletes exactly one region
// (5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a08), keeps everything else as stored, reads back, renders the provider preview with
// a real post payload, and puts the previous content back by itself if any check fails.
// Docs: https://dev.wix.com/docs/api-reference/business-management/automations/skills/automations-email-actions
async function() {
  const AID = "e4ff0da9-65bb-440f-b5a5-5ed94ac3fb31";
  const ACT = "923601ea-11e6-975b-c01e-42db2a0af372";
  const PROMO = "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a08";
  const BASE = `https://www.wixapis.com/emails-automations/v1/automations/${AID}/email-actions/${ACT}`;
  const POST_URL = "https://www.gatorbaitmedia.com/post/have-gators-will-travel-florida-4-1-road-sumrall";
  const PAYLOAD = {
    id: "be4855ac-980d-4add-9a95-1339e8f0dca2",
    title: "Have Gators, Will Travel: Florida went 4-1 on the road in Sumrall's first season",
    description: "Friday's win at Florida State gave the Florida Gators a 4-1 road record in Jon Sumrall's first season, a year after they went 0-5 in true road games.",
    coverImageUrl: "https://static.wixstatic.com/media/16b519_e811496799b347839e282cb8f16c662d~mv2.jpg",
    url: POST_URL,
    dynamicUrl: POST_URL,
    publishDate: "2026-11-29T02:31:24.647Z",
    language: "en"
  };

  const before = (await wix.request({ method: "GET", url: `${BASE}/email-content` })).data;
  const comp = JSON.parse(before.content.composer.composerDataJson);
  const hits = comp.regions.filter(r => r.regionId === PROMO);
  if (hits.length === 0) return { done: false, reason: "promo region is already gone; nothing written" };
  if (hits.length !== 1 || hits[0].type !== "text" || !String(hits[0].data.html).includes("GATOR49")) {
    return { aborted: "promo region is not as recorded; nothing written" };
  }
  const regionCount = comp.regions.length;
  comp.regions = comp.regions.filter(r => r.regionId !== PROMO);
  if (JSON.stringify(comp).includes("GATOR49")) return { aborted: "GATOR49 appears outside the promo region; nothing written" };

  const content = {
    emailSubject: before.content.emailSubject,
    emailPreheader: before.content.emailPreheader,
    composer: {
      composerDataJson: JSON.stringify(comp),
      defaultValues: before.content.composer.defaultValues
    },
    editorType: before.content.editorType
  };
  const setBody = { content };
  await wix.request({ method: "POST", url: `${BASE}/email-content`, body: setBody });

  const after = (await wix.request({ method: "GET", url: `${BASE}/email-content` })).data;
  const afterComp = JSON.parse(after.content.composer.composerDataJson);
  const previewBody = { customPayload: { triggerPayload: PAYLOAD } };
  const preview = (await wix.request({ method: "POST", url: `${BASE}/email-content/preview`, body: previewBody })).data;
  const html = preview.html || "";
  const checks = {
    promoGone: !afterComp.regions.some(r => r.regionId === PROMO),
    oneRegionRemoved: afterComp.regions.length === regionCount - 1,
    noCode: !html.includes("GATOR49"),
    noUnresolved: !html.includes("${") && !String(preview.emailSubject || "").includes("${"),
    storyStillThere: html.includes("READ THE FULL STORY") && html.includes("Have Gators, Will Travel"),
    footerStillThere: html.includes("If you no longer wish to receive this email")
  };
  const failed = Object.keys(checks).filter(k => !checks[k]);
  if (failed.length) {
    const restoreBody = { content: before.content };
    await wix.request({ method: "POST", url: `${BASE}/email-content`, body: restoreBody });
    return { restoredPrevious: true, failed };
  }
  return { ok: true, checks, regions: afterComp.regions.map(r => r.type + ":" + String(r.regionId).slice(-4)), subject: preview.emailSubject };
}
