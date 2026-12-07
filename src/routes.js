import { createRequire } from 'node:module';
import { createPlaywrightRouter } from '@crawlee/playwright';

const require = createRequire(import.meta.url);
const { snapshotPage } = require('./snapshot.cjs');

export function createRouter(snapshotOpts) {
    const router = createPlaywrightRouter();

    router.addDefaultHandler(async ({ request, page, log, pushData }) => {
        if (snapshotOpts.waitForMs > 0) {
            await page.waitForTimeout(snapshotOpts.waitForMs);
        }

        const snap = await snapshotPage(page, {
            maxChars: snapshotOpts.maxChars,
            maxElements: snapshotOpts.maxElements,
            includeText: snapshotOpts.includeText,
            sensitive: snapshotOpts.sensitive,
            sameHrefLimit: snapshotOpts.sameHrefLimit,
        });

        const stats = snap.stats || {};
        const rawTokensEst = stats.rawTokensEst || 0;
        const tokensEst = stats.tokensEst || 0;
        const savingsPct = rawTokensEst > 0
            ? Math.max(0, Math.round(((rawTokensEst - tokensEst) / rawTokensEst) * 1000) / 10)
            : 0;

        log.info(`Snapshotted ${request.loadedUrl}`, {
            elements: stats.elements,
            tokensEst,
            rawTokensEst,
            savingsPct,
        });

        const item = {
            url: request.loadedUrl || request.url,
            title: await page.title(),
            snapshot: snap.text,
            tokensEst,
            rawTokensEst,
            savingsPct,
            stats,
        };

        if (snapshotOpts.includeRefsMap) {
            item.refs = snap.refs;
        }

        await pushData(item);
    });

    return router;
}
