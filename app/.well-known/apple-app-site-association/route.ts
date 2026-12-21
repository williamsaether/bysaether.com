export const dynamic = "force-static";

/** Tells iOS that invite links to Ferne's shared lists open in the app. Apple wants it as JSON, without a redirect. */
export function GET() {
  return Response.json({
    applinks: {details: [{appIDs: ["Q54422AH7W.com.bysaether.ferne"], components: [{"/": "/l/*", comment: "Invites to shared lists"}, {"/": "/no/l/*", comment: "Norwegian invites"}]}]},
  });
}
