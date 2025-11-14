import { expect, test } from '@playwright/test';

import { ExamplePage } from '../support/example';

/* Optionally set up fake routes:
test.beforeEach(async ({ page }) => {
  await page.route('https://code.siemens.com/simpl/simpl-element', route => {
    return route.fulfill({ json: {} });
  });
};
*/

test.describe('Example', () => {
  test('should load example', async ({ page }) => {
    await page.goto(''); // Per default waits for `load` event

    const examplePage = new ExamplePage(page);

    const example = examplePage.exampleText().first(); // No await, so no waiting here. It is evaluated on every use. Per default only only one match is allowed.

    await expect(example).toBeVisible(); // Waits for it to be visible.
  });

  test.describe('Sub-example', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 1000, height: 1000 });
      await page.goto(''); // Per default waits for `load` event
    });

    [0, 1].forEach(index => {
      // Skipped because this is for example purposes.
      test.skip('should look correct after button ' + index + ' is clicked', async ({ page }) => {
        const examplePage = new ExamplePage(page);
        const allButtons = examplePage.allButtons(); // No await, so no waiting here. It is evaluated on every use.
        const nthButton = allButtons.nth(index);
        await nthButton.click();
        await expect(page).toHaveScreenshot('example-file-name-' + index + '.png');
      });
    });
  });
});
