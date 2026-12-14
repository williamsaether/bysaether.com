'use client'

import {Analytics} from "@vercel/analytics/next";

/** Invite links to Ferne's shared lists hold the key to the list, so those pages aren't counted. */
export default function SiteAnalytics() {
  return <Analytics beforeSend={(event) => (/\/l\/[^/]+/.test(new URL(event.url).pathname) ? null : event)} />;
}
