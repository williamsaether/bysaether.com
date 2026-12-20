export const dynamic = "force-static";

const links = (comment: string) => [{"/": "/l/*", comment}, {"/": "/no/l/*", comment: `${comment}, Norwegian`}];

/** Tells iOS which links open in an app: Ferne's invites and Julehylla's cards. Apple wants it as JSON, without a redirect. */
export function GET() {
  return Response.json({
    applinks: {
      details: [
        {appIDs: ["Q54422AH7W.com.bysaether.ferne"], components: links("Invites to shared lists")},
        {appIDs: ["Q54422AH7W.com.bysaether.julehylla"], components: links("Christmas cards")},
      ],
    },
  });
}
