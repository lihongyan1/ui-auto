const { test, expect } = require('@playwright/test');

function getVisibleSearchBox(page) {
  return page.locator('textarea[name="q"]:visible, input[name="q"]:visible').first();
}

async function acceptConsentIfPresent(page) {
  const consentButton = page
    .getByRole('button', {
      name: /accept all|i agree|全部接受|接受全部|同意/i,
    })
    .first();

  await consentButton.click({ timeout: 3000 }).catch(() => {});
}

test('open Google and submit a search for AI', async ({ page }) => {
  await page.goto('https://www.google.com/ncr?hl=en');
  await acceptConsentIfPresent(page);

  const searchBox = getVisibleSearchBox(page);
  await expect(searchBox).toBeVisible();

  await searchBox.fill('AI');
  await searchBox.press('Enter');

  await expect
    .poll(() => page.url(), {
      message: 'expected Google to open a results page or an anti-bot challenge',
    })
    .toMatch(/google\.com\/(search\?|sorry\/index)/);

  if (page.url().includes('/sorry/')) {
    await expect(
      page.getByText(/our systems have detected unusual traffic|about this page/i)
    ).toBeVisible();
    return;
  }

  await expect(page).toHaveURL(/[\?&]q=AI(?:&|$)/);
  await expect(getVisibleSearchBox(page)).toHaveValue('AI');
});
