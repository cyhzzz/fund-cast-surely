const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Screenshot Home page
  await page.goto('http://localhost:5173/');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: '/root/.openclaw/workspace/fund-cast-surely-refactored/screenshots/home.png', fullPage: true });
  console.log('Home page screenshot saved');
  
  // Screenshot InvestZone page
  await page.goto('http://localhost:5173/invest-zone');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: '/root/.openclaw/workspace/fund-cast-surely-refactored/screenshots/invest-zone.png', fullPage: true });
  console.log('InvestZone page screenshot saved');
  
  // Screenshot ProfitCalc page
  await page.goto('http://localhost:5173/profit-calc');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: '/root/.openclaw/workspace/fund-cast-surely-refactored/screenshots/profit-calc.png', fullPage: true });
  console.log('ProfitCalc page screenshot saved');
  
  await browser.close();
  console.log('All screenshots completed!');
})();
