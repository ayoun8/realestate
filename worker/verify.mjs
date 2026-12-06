function plainText(html) {
  return html.replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi,' ')
    .replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;|&#xA0;/gi,' ')
    .replace(/\s+/g,' ').toLowerCase();
}
export async function verifyClaim(claim, requestPage=fetch) {
  if(!claim)return Response.json({text:'No reviewed answer is available.'},{status:404});
  try {
    const response=await requestPage(claim.url,{redirect:'follow',cache:'no-store',signal:AbortSignal.timeout(6500),headers:{Accept:'text/html'}});
    if(!response.ok || new URL(response.url).hostname!==new URL(claim.url).hostname || !/text\/html/i.test(response.headers.get('Content-Type')||''))throw Error();
    const current=plainText(await response.text());
    if(!current.includes(plainText(claim.passage)))throw Error();
    return Response.json({text:claim.text,guide:claim.guide,source:{url:claim.url,label:claim.label}},{headers:{'Cache-Control':'no-store'}});
  } catch {
    return Response.json({text:'I couldn’t confirm the source just now. Please try again later.'},{headers:{'Cache-Control':'no-store'}});
  }
}
