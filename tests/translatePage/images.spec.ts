import { test, expect } from '../../fixtures';
import path from 'path';
const img = (n: number) => path.join(process.cwd(), 'tests', 'test-data', `img-${n}.jpg`);

test.describe('Изображения', () => {
  test.beforeEach(async ({ translatePage }) => {
    await translatePage.openWithUser(); 
  });

  test('Изображения — загрузка одного (как пользователь)', async ({ translatePage }) => {
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);
  });

  test('Изображения — лимит 30 + баннер', async ({ translatePage }) => {
    for (let i = 0; i < 10; i++) {
      await translatePage.uploadUserLike([img(1), img(2), img(3)]);
    }
    await translatePage.expectThumbCount(30);
    await expect(translatePage.imageLimitBanner).toBeVisible();
  });

  
  test('Изображения — открыть меню у второй миниатюры и удалить её', async ({ translatePage }) => {
    await translatePage.uploadUserLike([img(1), img(2), img(3)]);
    await translatePage.expectThumbCount(3);

    const { deleteBtn, replaceBtn } = await translatePage.openImageOptionsAt(1);
    await expect(deleteBtn).toBeVisible();
    await expect(replaceBtn).toBeVisible();

    await deleteBtn.click();
    await translatePage.expectThumbCount(2);

    await expect(deleteBtn).toBeHidden();
  });

  test('Изображения — заменить первую миниатюру через меню опций', async ({ translatePage, page }) => {
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { replaceBtn } = await translatePage.openImageOptionsAt(0);

    let chooser: import('@playwright/test').FileChooser | null = null;
    try {
      [chooser] = await Promise.all([
        page.waitForEvent('filechooser', { timeout: 1500 }),
        replaceBtn.click(),
      ]);
    } catch {
      await replaceBtn.click().catch(() => {});
    }

    if (chooser) {
      await chooser.setFiles(img(2));
    } else {
      const replaceInput = translatePage
        .thumbItem.nth(0)
        .locator('input[type="file"][accept*="image"]')
        .first();
      await replaceInput.setInputFiles(img(2));
    }

    await translatePage.expectThumbCount(1);
  });

  
  test('Изображения — меню можно открыть у каждого превью', async ({ translatePage }) => {
    await translatePage.uploadUserLike([img(0), img(1), img(2)]);
    await translatePage.expectThumbCount(3);

    const m1 = await translatePage.openImageOptionsAt(0);
    await expect(m1.deleteBtn).toBeVisible();
    await translatePage.page.mouse.click(10, 10);

    // const m2 = await translatePage.openImageOptionsAt(1);
    // await expect(m2.replaceBtn).toBeVisible();

    const m3 = await translatePage.openImageOptionsAt(2);
    await expect(m3.replaceBtn).toBeVisible();
  });
});