import { test, expect } from '../../fixtures';
import { NAME, DESC } from '../../utils/data_const';

const BASE_URL = process.env.BASE_URL ?? 'http://school.devopn.ru';



async function createProductViaApi(request, userId: string) {
  const resp = await request.post(`${BASE_URL}/api/products`, {
    params: { user_id: userId },
  });
  expect(resp.status()).toBe(201);
  const { id } = await resp.json();
  return id as string;
}


test.describe('Название и описание товара', () => {

  test.beforeEach(async ({ translatePage }) => {
    await translatePage.openWithUser(); 
  });

  test('Название — перевод названия с китайского', async ({ translatePage }) => {
    await translatePage.nameInput.fill(NAME.sampleCn);
    await expect(translatePage.nameTranslateBtn).toBeEnabled();
    await translatePage.nameTranslateBtn.click();
    await expect(translatePage.nameOutput).toHaveValue(/.+/, { timeout: 15_000 });
    await expect(translatePage.nameOutput).toHaveText('Розетка белая', { timeout: 15_000 });
  });
   test('Название — перевод названия с английского', async ({ translatePage }) => {
    await translatePage.nameInput.fill(NAME.sampleEn);
    await expect(translatePage.nameTranslateBtn).toBeEnabled();
    await translatePage.nameTranslateBtn.click();
    await expect(translatePage.nameOutput).toHaveValue(/.+/, { timeout: 15_000 });
    await expect(translatePage.nameOutput).toHaveText('Розетка белая', { timeout: 15_000 });
  });

  test('Название — ввод длинной 150 символов', async ({ translatePage }) => {
    await translatePage.nameInput.fill(NAME.max150);
    await expect(translatePage.nameTranslateBtn).toBeEnabled();
    await translatePage.nameTranslateBtn.click();
    await expect(translatePage.nameOutput).toHaveValue(/.+/, { timeout: 15_000 });
  });

 test('Название — обязательное поле', async ({ translatePage, page }) => {
    await translatePage.nameInput.fill(NAME.sampleCn);
    await translatePage.nameInput.fill('');
    await expect(translatePage.nameErrorRequiered).toBeVisible();
  });

  test('Название — ошибка при >150 символов', async ({ translatePage, page }) => {
    await translatePage.nameInput.fill(NAME.long151);
    await expect(translatePage.nameErrorTooLong).toBeVisible();
  });

   test('Название — ошибка при >256 символов в переводе', async ({ translatePage, page }) => {
      await translatePage.nameInput.fill(NAME.longTranslate);
      await translatePage.nameTranslateBtn.click();
      await expect(translatePage.nameErrorTranslateTooLong).toBeVisible();
    });  

      test('Название — повторный перевод после возникновения ошибки', async ({ translatePage, page }) => {
      await translatePage.nameInput.fill(NAME.longTranslate);
      await translatePage.nameTranslateBtn.click();
      await expect(translatePage.nameErrorTranslateTooLong).toBeVisible();
      await translatePage.nameInput.fill('');
      await translatePage.nameInput.fill(NAME.sampleCn1);
      await expect(translatePage.nameTranslateBtn).toBeEnabled();
      await translatePage.nameTranslateBtn.click();
      await expect(translatePage.nameOutput).toHaveValue(/.+/, { timeout: 15_000 });
    }); 

     test('Название — проставление лайка', async ({ translatePage }) => {
    await translatePage.open();
    await translatePage.nameInput.fill('测试产品');
    await translatePage.nameTranslateBtn.click();
    await expect(translatePage.nameOutput).toHaveValue(/.+/, { timeout: 15_000 });
    await translatePage.nameLike.click(); 
     });
    
    test('Название — проставление дизлайка', async ({ translatePage }) => {
    await translatePage.open();
    await translatePage.nameInput.fill('测试产品');
    await translatePage.nameTranslateBtn.click();
    await expect(translatePage.nameOutput).toHaveValue(/.+/, { timeout: 15_000 });
    await translatePage.nameDislike.click(); 
     });
 

  test('Название — фидбек по переводу названия', async ({ translatePage }) => {
    await translatePage.open();
    await translatePage.nameInput.fill('测试产品');
    await translatePage.nameTranslateBtn.click();
    await expect(translatePage.nameOutput).toHaveValue(/.+/, { timeout: 15_000 });

    await translatePage.nameDislike.click(); 
    await translatePage.nameFeedbackInput.fill('Есть неточность.');
    await translatePage.nameFeedbackSubmit.click();
  });

});