const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await page.goto('http://localhost:8000/index.html', { waitUntil: 'networkidle0' });
  await page.waitForTimeout(2000); // give it some time to render
  
  await page.screenshot({ path: 'index_test.png' });
  console.log('Took index_test.png');
  
  await page.goto('http://localhost:8000/referenceCode.html', { waitUntil: 'networkidle0' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'reference_test.png' });
  console.log('Took reference_test.png');
  
  await browser.close();
})();
