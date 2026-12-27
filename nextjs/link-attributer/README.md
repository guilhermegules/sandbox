# Link Attributer

Run this single-user dashboard locally with Node 24+ and npm.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. The app stores links and visits in `.data/links.sqlite`. There is no authentication. Keep the server on localhost. A copied loopback link points to the device that opens it, so it only works where the app is running.

## Create and measure a link

1. Choose **New link**, enter an HTTP or HTTPS destination, and choose an alias or leave it blank for automatic generation.
2. Search by alias or destination. Use the copy button to copy the full local URL. Opening the short link records a click and redirects to its destination.
3. Choose **Try demo** to follow the built-in welcome link. Select **Simulate signup** and return to the dashboard. Each welcome visit can record one simulated conversion. External destinations never report conversions.
4. Use **Refresh metrics** to include visits made in another tab. Search filters the list only. The all-time conversion rate divides recorded conversions by all successful GET redirects, including repeat visits and automated requests, and multiplies by 100.

## Verify

From the project directory, run the following with port 3417 available. The browser test starts a production server with a temporary SQLite database.

```sh
npm ci
npm test
npm run build
npm run typecheck
npx playwright install chromium
npm run test:browser
```
