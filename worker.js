// Static asset server for the Docusaurus build output (build/).
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const res = await env.ASSETS.fetch(request);
    if (res.status !== 404) return res;

    // Docusaurus writes every page as <route>/index.html.
    // Try the folder form and the .html form for routes without a trailing slash.
    const candidates = [];
    if (!url.pathname.endsWith('/')) candidates.push(url.pathname + '/');
    candidates.push(url.pathname + '.html');
    for (const path of candidates) {
      const alt = new URL(url);
      alt.pathname = path;
      const retry = await env.ASSETS.fetch(new Request(alt.toString(), request));
      if (retry.status === 200) return retry;
    }
    return res;
  },
};
