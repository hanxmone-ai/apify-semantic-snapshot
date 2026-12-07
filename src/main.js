import { PlaywrightCrawler } from '@crawlee/playwright';
import { Actor } from 'apify';
import { createRouter } from './routes.js';

await Actor.init();

const input = (await Actor.getInput()) ?? {};
const {
    startUrls = [{ url: 'https://example.com' }],
    maxRequestsPerCrawl = 20,
    maxChars = 6000,
    maxElements = 150,
    includeText = true,
    sensitive = true,
    sameHrefLimit = 3,
    waitForMs = 500,
    includeRefsMap = true,
    proxyConfiguration: proxyInput,
} = input;

let proxyConfiguration;
if (proxyInput && (proxyInput.useApifyProxy || (Array.isArray(proxyInput.proxyUrls) && proxyInput.proxyUrls.length > 0))) {
    proxyConfiguration = await Actor.createProxyConfiguration(proxyInput);
}

const router = createRouter({
    maxChars,
    maxElements,
    includeText,
    sensitive,
    sameHrefLimit,
    waitForMs,
    includeRefsMap,
});

const crawler = new PlaywrightCrawler({
    proxyConfiguration,
    maxRequestsPerCrawl,
    requestHandler: router,
    launchContext: {
        launchOptions: {
            args: ['--disable-gpu'],
        },
    },
});

await crawler.run(startUrls);
await Actor.exit();
