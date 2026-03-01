const { chromium } = require('playwright');

const seeds = [76,77,78,79,80,81,82,83,84,85];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let total = 0;

  for (const seed of seeds) {
    const url = `https://sanand0.github.io/tdsdata/playwright/${seed}.html`;
    await page.goto(url);
    await page.waitForLoadState('networkidle');

    const numbers = await page.$$eval('table td', tds =>
      tds.map(td => parseInt(td.innerText)).filter(n => !isNaN(n))
    );

    total += numbers.reduce((a, b) => a + b, 0);
  }

  console.log("FINAL TOTAL:", total);
  await browser.close();
})();
