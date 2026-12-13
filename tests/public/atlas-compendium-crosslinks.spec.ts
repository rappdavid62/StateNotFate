import { expect, test } from '@playwright/test';

test('Atlas connections work without JavaScript and point to existing reader sections', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
  const page = await context.newPage();
  await page.goto('/evidence.html#atlas-compendium-bridges');
  const section = page.locator('#atlas-compendium-bridges');
  await expect(section).toBeVisible();
  await expect(section.locator('[data-cross-domain-bridge]')).toHaveCount(10);
  await expect(section).toContainText('Project synthesis and navigation');
  await expect(section).not.toContainText('[VERIFIED]');
  await expect(section.locator('a[href="tel:988"]')).toBeVisible();
  await expect(section.locator('a[href="tel:911"]')).toBeVisible();
  const data = await (await context.request.get('/data/depression_atlas_compendium_crosslinks.json')).json();
  for (const bridge of data.cross_domain_bridges) {
    await expect(page.locator(`#bridge-${bridge.loop_id}`)).toContainText(bridge.public_summary);
  }
  const targets = [...new Set(data.cross_domain_bridges.map((bridge: { reader_href: string }) => bridge.reader_href))] as string[];
  for (const target of targets) {
    await page.goto('/' + target);
    await expect(page.locator('#' + target.split('#')[1])).toBeVisible();
  }
  await page.goto('/education-reader.html#depression-atlas-connections');
  const backLink = page.locator('#depression-atlas-connections a');
  await expect(backLink).toHaveAttribute('href', 'evidence.html#atlas-compendium-bridges');
  await backLink.click();
  await expect(page.locator('#atlas-compendium-bridges')).toBeVisible();
  await context.close();
});
