// Printed paths stay stable. Split destinations as each product gets a page.
const destinations = new Map([
  ["/photobook", "/photobook"],
  ["/photocalendar", "/photobook"],
  ["/photocards", "/photobook"],
  ["/photoposter", "/photobook"],
]);

const worker = {
  fetch(request) {
    const url = new URL(request.url);
    const path = destinations.get(url.pathname.replace(/\/$/, ""));
    if (url.hostname !== "go.bysaether.com" || !path) {
      return new Response("Not found", { status: 404 });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const language = request.headers.get("Accept-Language") ?? "";
    const prefix = /^(nb|nn|no)(?:[-,;]|$)/i.test(language) ? "/no" : "";
    return new Response(null, {
      status: 307,
      headers: {
        Location: "https://www.bysaether.com" + prefix + path,
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
        Vary: "Accept-Language",
      },
    });
  },
};

export default worker;
