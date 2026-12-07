# Semantic Web Snapshot — Compact `@eN` DOM & Accessibility Tree Extractor

Turn any live JS-rendered web page into a **token-efficient semantic DOM snapshot** (`@eN` refs + clean headings/body text) built for LLM agents, web QA pipelines, and RAG ingestion.

Instead of feeding 80,000+ tokens of raw HTML or heavyweight screenshots into an LLM context window, **Semantic Web Snapshot** extracts only visible, interactive elements (`a[href]`, `button`, `input`, `select`, `textarea`, ARIA roles, `contenteditable`) alongside prioritized headings and body text — typically cutting page context by **70–95%**.

## Key Features

- **Compact `@eN` Element Referencing**: Assigns stable `@e1`, `@e2`, ... handles with inferred ARIA roles, visible names, values, placeholders, and URLs.
- **Open Shadow DOM & Same-Origin Iframes**: Recursively traverses open shadow roots and same-origin iframes (marking cross-origin iframes safely without blocking).
- **Automatic PII & Secret Masking**: Automatically masks password, OTP, token, CVV, and API key values as `•••`.
- **Smart Navigation Deduplication**: Collapses repeated links sharing the same URL pathname (`(+N similar links)`) while keeping the primary ref.
- **Token Compression Metrics**: Outputs `tokensEst`, `rawTokensEst`, and `savingsPct` for every crawled page.

## Example Output Item

```json
{
  "url": "https://example.com/",
  "title": "Example Domain",
  "tokensEst": 82,
  "rawTokensEst": 612,
  "savingsPct": 86.6,
  "snapshot": "URL https://example.com/ | Title \"Example Domain\" | 1 els\n@e1 link \"More information...\" href=https://www.iana.org/domains/example\n--- text ---\nH1 Example Domain\nP This domain is for use in illustrative examples in documents.",
  "refs": {
    "e1": {
      "role": "link",
      "name": "More information...",
      "href": "https://www.iana.org/domains/example"
    }
  }
}
```

## Input Parameters

- `startUrls`: List of URLs to snapshot.
- `maxRequestsPerCrawl` *(default: 20)*: Maximum pages per run.
- `maxChars` *(default: 6000)*: Character budget per semantic snapshot.
- `maxElements` *(default: 150)*: Maximum `@eN` interactive items per page.
- `includeText` *(default: true)*: Include headings and readable text blocks.
- `sensitive` *(default: true)*: Mask sensitive input values (`•••`).
- `sameHrefLimit` *(default: 3)*: Fold repeated links sharing the same path after N occurrences.
- `waitForMs` *(default: 500)*: Settle delay after load for client-side rendering.
- `includeRefsMap` *(default: true)*: Include the structured `refs` lookup object.
