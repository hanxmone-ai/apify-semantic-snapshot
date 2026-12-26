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

## Example Tasks — Ready-to-Run Use Cases

Each example task opens with the input already set and a sample dataset attached, so you can clone it in one click, run it, and swap in your own URLs.

| Example task | What it does | Demo page → context cut |
|---|---|---|
| [Extract LLM-Ready Markdown & Semantic Tree from Dynamic Docs](https://apify.com/hanxmone/semantic-web-snapshot/examples/llm-ready-markdown-from-docs) | Turn a JS-rendered docs page into LLM-ready text plus a semantic element tree | Playwright docs → 95.1% |
| [Monitor SaaS Pricing Pages & Structured Feature Tables](https://apify.com/hanxmone/semantic-web-snapshot/examples/saas-pricing-page-monitor) | Track pricing pages and feature tables on a schedule | Resend pricing → 99.5% |
| [Ingest Docs & Product Pages into RAG-Ready Snapshots](https://apify.com/hanxmone/semantic-web-snapshot/examples/rag-ready-web-pages) | Batch-ingest pages for RAG pipelines, one dataset item per page | FastAPI tutorial ×3 → 94.9–96.3% |
| [Audit Accessibility Trees & Element Roles from Live Pages](https://apify.com/hanxmone/semantic-web-snapshot/examples/accessibility-tree-audit) | Snapshot ARIA roles and the accessibility tree for WCAG review | W3C WAI demo page → 82.8% |
| [Monitor SaaS Status Pages & Feed Incidents to AI Workflows](https://apify.com/hanxmone/semantic-web-snapshot/examples/status-page-incident-monitor) | Feed structured incident data to n8n, Make, or Zapier on a schedule | status.openai.com → 99.8% |
| [Track Competitor Changelogs & Release Notes with AI](https://apify.com/hanxmone/semantic-web-snapshot/examples/competitor-changelog-monitor) | Follow competitor release notes without reading raw HTML | Stripe changelog → 90% |
| [Extract Dynamic Web Pages to JSON for n8n & AI Workflows](https://apify.com/hanxmone/semantic-web-snapshot/examples/n8n-dynamic-page-to-json) | Feed JS-rendered pages into n8n, Make, or Zapier HTTP Request nodes | n8n HTTP Request docs → 99.5% |
| [Extract Interactive DOM Controls & Element Refs for Agents](https://apify.com/hanxmone/semantic-web-snapshot/examples/ai-agent-interactive-elements) | Return buttons, links, inputs, and ARIA roles with `@eN` refs for agents | Playwright TodoMVC → 63.5% |
| [Monitor SaaS Terms of Service & Privacy Policy Page Changes](https://apify.com/hanxmone/semantic-web-snapshot/examples/saas-terms-privacy-diff-monitor) | Track legal and API policy updates without noisy HTML diffs | GitHub Terms of Service → 98.0% |
| [Extract Structured Job Postings & Roles from Career Pages](https://apify.com/hanxmone/semantic-web-snapshot/examples/job-board-structured-snapshot) | Capture open roles, departments, and apply links from JS career boards | Linear careers → 98.2% |
