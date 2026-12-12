const page = /* HTML_PAGE */;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/" && url.pathname !== "/index.html") return new Response("Not found", {status:404});
    if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, {status:405,headers:{Allow:"GET, HEAD"}});
    return new Response(request.method === "HEAD" ? null : page, {headers:{
      "Content-Type":"text/html; charset=UTF-8",
      "Cache-Control":"no-cache",
      "X-Content-Type-Options":"nosniff",
      "Content-Security-Policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'"
    }});
  }
};
