import assert from "node:assert/strict";
import test from "node:test";
import worker from "./worker.mjs";

function follow(path, options) {
  return worker.fetch(new Request("https://go.bysaether.com" + path, options));
}

for (const product of ["photobook", "photocalendar", "photocards", "photoposter"]) {
  test(product + " has a temporary destination without forwarded query parameters", () => {
    for (const suffix of ["", "/", "?next=https://example.org/&order=123"]) {
      const response = follow("/" + product + suffix);
      assert.equal(response.status, 307);
      assert.equal(response.headers.get("location"), "https://www.bysaether.com/photobook");
      assert.equal(response.headers.get("cache-control"), "no-store");
    }
    const no = follow("/" + product, {method: "HEAD", headers: {"accept-language": "nb-NO,nb;q=0.9,en;q=0.8"}});
    assert.equal(no.headers.get("location"), "https://www.bysaether.com/no/photobook");
    assert.equal(no.headers.get("vary"), "Accept-Language");
  });
}

test("unrecognized paths, hosts and request bodies cannot redirect", () => {
  for (const path of ["/missing", "/photobook/extra", "//evil.example", "/constructor", "/__proto__", "/%2Fphotobook"]) {
    assert.equal(follow(path).status, 404);
  }
  assert.equal(worker.fetch(new Request("https://example.org/photobook")).status, 404);
  assert.equal(follow("/photobook", {method: "POST", body: "x"}).status, 405);
});
