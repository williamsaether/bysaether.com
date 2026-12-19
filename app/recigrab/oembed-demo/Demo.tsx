"use client";

import { FormEvent, useMemo, useState } from "react";
import styles from "./oembed-demo.module.css";

const SAMPLE_URL = "https://www.instagram.com/reel/DUl7wExk_Y5/";

type OEmbedSuccess = {
  success: true;
  data: {
    endpoint: string;
    providerName: string;
    authorName: string;
    title: string;
    type: string;
    width: number | null;
    height: number | null;
    html: string;
    url: string;
  };
};

type OEmbedError = {
  success: false;
  error?: string;
};

type OEmbedResponse = OEmbedSuccess | OEmbedError;

function buildSafeSrcDoc(embedHtml: string): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    body { margin: 0; padding: 16px; background: #ffffff; display: flex; justify-content: center; }
    iframe, blockquote { max-width: 100%; }
  </style>
</head>
<body>${embedHtml}</body>
</html>`;
}

function normalizeInstagramUrl(value: string): string | null {
  try {
    const parsed = new URL(value);
    const hostname = parsed.hostname.toLowerCase();
    if (!(hostname === "instagram.com" || hostname.endsWith(".instagram.com"))) return null;

    const cleanPath = parsed.pathname.replace(/\/+$/, "");
    const match = cleanPath.match(/^\/(p|reel|tv)\/([^/]+)/i);
    if (!match) return null;

    const type = match[1].toLowerCase();
    const mediaId = match[2];
    return `https://www.instagram.com/${type}/${mediaId}/`;
  } catch {
    return null;
  }
}

export default function Demo({ norwegian: no }: { norwegian: boolean }) {
  const [url, setUrl] = useState<string>(SAMPLE_URL);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [oembedData, setOembedData] = useState<OEmbedSuccess["data"] | null>(null);
  const [showFallbackPreview, setShowFallbackPreview] = useState<boolean>(false);
  const [fallbackEmbedUrl, setFallbackEmbedUrl] = useState<string>("");

  const srcDoc = useMemo(() => {
    if (!oembedData?.html) return "";
    return buildSafeSrcDoc(oembedData.html);
  }, [oembedData]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setOembedData(null);
    setFallbackEmbedUrl("");
    setShowFallbackPreview(false);

    const trimmedUrl = url.trim();
    if (!trimmedUrl) {
      setError(no ? "Skriv inn en offentlig lenke fra Instagram, Facebook eller Threads." : "Enter a public Instagram, Facebook, or Threads URL.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`/api/recigrab/oembed?url=${encodeURIComponent(trimmedUrl)}`, {
        method: "GET",
        cache: "no-store",
      });

      const payload = (await response.json()) as OEmbedResponse;

      if (response.ok && payload.success) {
        setOembedData(payload.data);
        setShowFallbackPreview(false);
        return;
      }

      const fallbackError = no ? "Prøv på nytt eller velg et annet offentlig innlegg." : "Could not load oEmbed data from Meta Graph API.";
      const normalizedInstagramUrl = normalizeInstagramUrl(trimmedUrl);
      if (normalizedInstagramUrl) {
        setFallbackEmbedUrl(`${normalizedInstagramUrl}embed/captioned`);
      }

      if (!payload.success) {
        const reason = response.status === 400
          ? "Sjekk at lenken går til Instagram, Facebook eller Threads."
          : response.status === 403 ? "Meta har ikke gitt appen tilgang til oEmbed." : fallbackError;
        setError(no ? reason : payload.error || fallbackError);
        setShowFallbackPreview(true);
      } else {
        setError(fallbackError);
        setShowFallbackPreview(true);
      }
    } catch {
      setError(no ? "Nettverksfeil ved henting av oEmbed-data." : "Network error while loading oEmbed data.");
      const normalizedInstagramUrl = normalizeInstagramUrl(trimmedUrl);
      if (normalizedInstagramUrl) {
        setFallbackEmbedUrl(`${normalizedInstagramUrl}embed/captioned`);
      }
      setShowFallbackPreview(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>{no ? "Meta oEmbed i ReciGrab" : "Meta oEmbed Review Demo for ReciGrab"}</h1>
        <p>
          {no ? "Her kan Meta teste" : "This page exists for Meta App Review to verify"} <strong>oEmbed Read</strong>{no ? " som en del av appgjennomgangen. Du trenger ikke logge inn for å åpne eller teste siden." : ". No user login is required to access or test this page."}
        </p>
      </header>

      <main className={styles.main}>
        <section className={styles.card}>
          <h2>{no ? "Slik tester du en innebygging" : "How to test an embed"}</h2>
          <ol>
            <li>{no ? "Bruk eksempellenken nedenfor eller lim inn en lenke til en offentlig video eller et innlegg på Instagram eller Facebook." : "Keep the sample URL below or paste another public Instagram/Facebook reel (or post) URL."}</li>
            <li>{no ? "Trykk på «Last inn Meta oEmbed»." : "Click \"Load Meta oEmbed\"."}</li>
            <li>{no ? "Kontroller at du ser forhåndsvisningen og metadataene." : "Confirm the embed preview renders and metadata appears."}</li>
          </ol>
          <p>
            <strong>{no ? "Eksempellenke" : "Exact sample URL:"}</strong> <code>{SAMPLE_URL}</code>
          </p>

        </section>

        <section className={styles.card}>
          <h2>{no ? "Prøv et offentlig innlegg" : "Try a public post"}</h2>
          <form onSubmit={handleSubmit} className={styles.form}>
            <label htmlFor="oembed-url">{no ? "Offentlig Meta-lenke" : "Public Meta URL"}</label>
            <input
              id="oembed-url"
              type="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://www.instagram.com/p/..."
              required
            />
            <div className={styles.actions}>
              <button type="submit" disabled={isLoading}>
                {no ? (isLoading ? "Laster inn …" : "Last inn Meta oEmbed") : isLoading ? "Loading..." : "Load Meta oEmbed"}
              </button>
                <button
                  type="button"
                  onClick={() => setUrl(SAMPLE_URL)}
                  disabled={isLoading}
                  className={styles.secondary}
                >
                  {no ? "Bruk eksempellenken" : "Use Sample URL"}
                </button>
            </div>
          </form>
        </section>

        {oembedData ? (
          <section className={styles.card}>
            <h2>{no ? "Svar fra oEmbed" : "oEmbed Response"}</h2>
            <p>
              <strong>{no ? "Forespurt nettadresse" : "Requested URL:"}</strong> <code>{oembedData.url}</code>
            </p>
            <p>
              <strong>{no ? "Leverandør" : "Provider:"}</strong> {oembedData.providerName || (no ? "Ikke oppgitt" : "N/A")}
            </p>
            <p>
              <strong>{no ? "Forfatter" : "Author:"}</strong> {oembedData.authorName || (no ? "Ikke oppgitt" : "N/A")}
            </p>
            <p>
              <strong>{no ? "Endepunkt" : "Endpoint used:"}</strong> <code>{oembedData.endpoint}</code>
            </p>
            <div className={styles.embedContainer}>
              <iframe
                title={no ? "Forhåndsvisning fra Meta oEmbed" : "Meta oEmbed preview"}
                srcDoc={srcDoc}
                loading="lazy"
                sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
                referrerPolicy="no-referrer"
              />
            </div>
          </section>
        ) : null}

        {showFallbackPreview ? (
          <section className={styles.card}>
            <h2>{no ? "Forhåndsvisning" : "Preview"}</h2>
            {fallbackEmbedUrl ? (
              <div className={styles.embedContainer}>
                <iframe title={no ? "Instagram-innlegg med bildetekst" : "Instagram captioned fallback preview"} src={fallbackEmbedUrl} loading="lazy" />
              </div>
            ) : (
              <p>{no ? "Kan ikke vise Instagram-innlegget med bildetekst fra denne lenken." : "Unable to build Instagram captioned preview from this URL."}</p>
            )}
            <p role="alert" className={styles.mockFailureNote}>
              {no ? "Kunne ikke laste inn Meta oEmbed." : "Could not load Meta oEmbed."} {error}
            </p>
          </section>
        ) : null}
      </main>
    </div>
  );
}
