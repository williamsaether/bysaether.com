import { NextResponse, type NextRequest } from "next/server";

export const config = {
  matcher: ["/((?!api/|_next/|_static/|_vercel/|images/|icons/|\\.well-known/|[^/]+\\.[^/]+$).*)"],
};

const appPaths: Record<string, string[]> = {
  codecore: ["/", "/privacy-policy", "/manage-data", "/terms-of-service"],
  codegrab: ["/", "/privacy-policy"],
  recigrab: ["/", "/privacy-policy", "/manage-data", "/oembed-demo", "/terms-of-service"],
  oneset: ["/", "/privacy-policy", "/terms-of-service"],
  ferne: ["/", "/privacy-policy", "/terms-of-service"],
  julehylla: [], // only the cards, until the app has a page of its own
};

export function proxy(req: NextRequest) {
  const url = new URL(req.url);
  const host = (req.headers.get("host") || "").split(":")[0];
  const subdomain = host.split(".")[0];
  const paths = Object.hasOwn(appPaths, subdomain) ? appPaths[subdomain] : undefined;
  const no = /^\/no(?:\/|$)/.test(url.pathname);
  const prefix = no ? "/no" : "";
  let path = url.pathname.slice(prefix.length) || "/";

  function redirect(target: string, studio = false) {
    if (studio) {
      url.protocol = "https:";
      url.host = "www.bysaether.com";
      url.port = "";
    }
    url.pathname = prefix + (target === "/" ? "" : target) || "/";
    return NextResponse.redirect(url);
  }

  // English URLs have no public prefix. Both languages share the same route tree.
  if (!no && /^\/en(?:\/|$)/.test(path)) return redirect(path.slice(3) || "/");
  if (path === "/home") return redirect("/", Boolean(paths) || subdomain === "contact");
  if (subdomain === "contact") return redirect(path === "/" ? "/contact" : path, true);
  if (paths) {
    const base = "/" + subdomain;
    if (path === base || path.startsWith(base + "/")) return redirect(path.slice(base.length) || "/");
    if (paths.includes(path) || ((subdomain === "ferne" || subdomain === "julehylla") && /^\/l\/[\w-]+$/.test(path))) {
      path = base + (path === "/" ? "" : path);
    } else {
      return redirect(path, true);
    }
  }
  url.pathname = (no ? "/no" : "/en") + (path === "/" ? "" : path);
  return url.pathname === req.nextUrl.pathname ? NextResponse.next() : NextResponse.rewrite(url);
}
