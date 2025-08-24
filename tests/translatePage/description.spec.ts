import { test, expect } from '../../fixtures';
import path from 'path';
import { NAME, DESC } from '../../utils/data_const';

test.describe('Описание', () => {

  test.beforeEach(async ({ translatePage }) => {
    await translatePage.openWithUser(); 
    await translatePage.descInput.scrollIntoViewIfNeeded();
  });

  // === ОПИСАНИЕ ===

    test('Описание — перевод описания', async ({ translatePage }) => {
    await translatePage.open();
    await translatePage.descInput.fill(DESC.sampleCn);
    await expect(translatePage.descTranslateBtn).toBeEnabled();
    await translatePage.descTranslateBtn.click();
    await expect(translatePage.descOutput).toHaveValue(/.+/, { timeout: 15_000 });
  });

  test('Описание — ошибка при >2000 символов', async ({ translatePage, page }) => {
    await translatePage.open();
    await translatePage.descInput.fill(DESC.long2001);
    await expect(translatePage.descErrorTooLong).toBeVisible();
  });

  test('Описание — ошибка при переводе >6000 символов', async ({ translatePage, page }) => {
    await translatePage.open();
    test.setTimeout(100_000);  
    await translatePage.descInput.fill(DESC.longTranslate);
    await translatePage.descTranslateBtn.click();
    await expect(translatePage.descOutput).toHaveValue(/.+/, { timeout: 30_000 });
    await expect(translatePage.descErrorTranslateTooLong).toBeVisible();
  
  });
  test('Описание — проставление лайка', async ({ translatePage }) => {
    await translatePage.open();
    await translatePage.descInput.fill(DESC.sampleCn);
    await translatePage.descTranslateBtn.click();
    await expect(translatePage.descOutput).toHaveValue(/.+/, { timeout: 15_000 });
    await translatePage.descLike.click();
  });

  test('Описание — проставление дизлайка', async ({ translatePage }) => {
    await translatePage.open();
    await translatePage.descInput.fill(DESC.sampleCn);
    await translatePage.descTranslateBtn.click();
    await expect(translatePage.descOutput).toHaveValue(/.+/, { timeout: 15_000 });
    await translatePage.descDislike.click();
  });

   test('Описание — фидбек по переводу описания', async ({ translatePage }) => {
    await translatePage.open();
    await translatePage.descInput.fill(DESC.sampleCn);
    await translatePage.descTranslateBtn.click();
    await expect(translatePage.descOutput).toHaveValue(/.+/, { timeout: 15_000 });

    await translatePage.descDislike.click();
    await translatePage.descFeedbackInput.fill('Слишком дословно.');
    await translatePage.descFeedbackSubmit.click();
  });
});