FROM apify/actor-node-playwright-chrome:24-1.65.1

RUN npm ls @crawlee/core apify puppeteer playwright

COPY --chown=myuser:myuser package*.json Dockerfile ./

RUN node check-playwright-version.mjs

RUN npm --quiet set progress=false \
    && if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi \
    && echo "Installed NPM packages:" \
    && (npm list --omit=dev --all || true) \
    && echo "Node.js version:" \
    && node --version \
    && echo "NPM version:" \
    && npm --version \
    && rm -r ~/.npm

COPY --chown=myuser:myuser . ./

CMD ["node", "src/main.js"]
