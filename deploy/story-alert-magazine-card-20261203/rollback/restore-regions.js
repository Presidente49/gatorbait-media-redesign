// ROLLBACK: put the two Magazine-block regions of the automatic story email back to the Flowers in Flight card (the state before the Dec. 3, 2026 swap).
// Paste this function as the `code` of the Wix ExecuteWixAPI tool, siteId 18fb3a4e-d7f6-414a-aeb9-3047db3ea115, hasMutations true.
// Content-only Set Email Content write. It sends no email and does not touch the automation's status, trigger, audience or sender.
// Gate: the live content must currently carry the Signing Day card; anything else is left alone. It reads back, previews with a real post
// payload, and puts back the content it found if a check fails.
// Docs: https://dev.wix.com/docs/api-reference/business-management/automations/skills/automations-email-actions
async function() {
  const AID = "e4ff0da9-65bb-440f-b5a5-5ed94ac3fb31";
  const ACT = "923601ea-11e6-975b-c01e-42db2a0af372";
  const BASE = `https://www.wixapis.com/emails-automations/v1/automations/${AID}/email-actions/${ACT}`;
  const IMG = "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a06";
  const TXT = "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a07";
  const NEW_ID = "d3cfa5_2c5d7640f71947eba93c2e28383b033f~mv2.jpg";
  const OLD = {"image":{"type":"image","regionId":"5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a06","data":{"url":"https://static.wixstatic.com/media/d3cfa5_ec319961e6e744c2ac5b43d79446faf4~mv2.jpg","relativeUri":"d3cfa5_ec319961e6e744c2ac5b43d79446faf4~mv2.jpg","imageLink":"https://www.gatorbaitmedia.com/magazine?utm_source=email&utm_medium=story_alert&utm_campaign=magazine","role":"","thumbnailUrl":"","width":1600,"height":900,"styles":{"region":{"paddingTop":"0px","paddingBottom":"0px","paddingLeft":"0px","paddingRight":"0px"}},"altText":"GatorBait Magazine cover, Flowers in Flight: J'Vari Flowers leaps for an interception against Florida State. Photo illustration; photo by Chris Spears, GatorBait Media."},"fixed":false},"text":{"type":"text","regionId":"5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a07","data":{"html":"<div style=\"background-color:#08143a;text-align:left\"><p style=\"margin:0;font-family:&#39;barlow&#39; , &#39;arial&#39; , &#39;helvetica&#39; , sans-serif;font-size:20px;line-height:1.35;font-weight:bold;color:#f3ecdd;text-align:left\"><a href=\"https://www.gatorbaitmedia.com/magazine?utm_source&#61;email&amp;utm_medium&#61;story_alert&amp;utm_campaign&#61;magazine\" style=\"color:#f3ecdd;text-decoration:none\">Flowers in Flight: the Florida State postgame edition</a></p><p style=\"margin:10px 0 0;font-family:&#39;barlow&#39; , &#39;arial&#39; , &#39;helvetica&#39; , sans-serif;font-size:15px;line-height:1.5;font-weight:bold;letter-spacing:1.5px;text-align:left;text-transform:uppercase\"><a href=\"https://www.gatorbaitmedia.com/magazine?utm_source&#61;email&amp;utm_medium&#61;story_alert&amp;utm_campaign&#61;magazine\" style=\"padding:14px 0;color:#fa4616;text-decoration:none\">Open the Magazine →</a></p></div>","fonts":[],"systemFontsOnly":true,"styles":{"region":{"backgroundColor":"#08143A","marginTop":"0px","marginLeft":"0px","paddingRight":"32px","paddingTop":"20px","marginBottom":"0px","paddingBottom":"26px","marginRight":"0px","paddingLeft":"32px"}}},"fixed":false}};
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
  const iImg = comp.regions.findIndex(r => r.regionId === IMG);
  const iTxt = comp.regions.findIndex(r => r.regionId === TXT);
  if (iImg < 0 || iTxt < 0) return { aborted: "Magazine regions not found; nothing written" };
  if (comp.regions[iImg].data.relativeUri !== NEW_ID) return { aborted: "live card is not the Signing Day card; nothing written" };
  comp.regions[iImg] = OLD.image;
  comp.regions[iTxt] = OLD.text;
  const content = {
    emailSubject: before.content.emailSubject,
    emailPreheader: before.content.emailPreheader,
    composer: { composerDataJson: JSON.stringify(comp), defaultValues: before.content.composer.defaultValues },
    editorType: before.content.editorType
  };
  await wix.request({ method: "POST", url: `${BASE}/email-content`, body: { content } });
  const after = (await wix.request({ method: "GET", url: `${BASE}/email-content` })).data;
  const preview = (await wix.request({ method: "POST", url: `${BASE}/email-content/preview`, body: { customPayload: { triggerPayload: PAYLOAD } } })).data;
  const html = preview.html || "";
  const checks = {
    oldCardBack: html.includes("d3cfa5_ec319961e6e744c2ac5b43d79446faf4") && html.includes("Flowers in Flight"),
    noUnresolved: !html.includes("${"),
    storyStillThere: html.includes("READ THE FULL STORY") && html.includes("Have Gators, Will Travel"),
    footerStillThere: html.includes("If you no longer wish to receive this email")
  };
  const failed = Object.keys(checks).filter(k => !checks[k]);
  if (failed.length) {
    await wix.request({ method: "POST", url: `${BASE}/email-content`, body: { content: before.content } });
    return { restoredWhatWasFound: true, failed };
  }
  return { ok: true, checks, regions: JSON.parse(after.content.composer.composerDataJson).regions.length };
}
