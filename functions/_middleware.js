export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'www.sondahaskovo.com') {
    url.protocol = 'https:';
    url.hostname = 'sondahaskovo.com';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
