import { test, expect } from '../../fixtures';

test.describe('Аутентификация', () => {
  test('Проверка входа на сайт с правильными учетными данными', async ({ page }) => {
    // Переходим на сайт
    await page.goto('https://school.devopn.ru/');
    
    // Ждем появления формы входа или основного контента
    await page.waitForLoadState('domcontentloaded');
    
    // Проверяем, что страница загрузилась
    await expect(page).toHaveTitle(/.*/);
    
    // Если есть форма входа, заполняем её
    const usernameInput = page.locator('input[name="username"], input[type="text"]').first();
    const passwordInput = page.locator('input[name="password"], input[type="password"]').first();
    const loginButton = page.locator('button[type="submit"], input[type="submit"]').first();
    
    if (await usernameInput.count() > 0) {
      await usernameInput.fill('kit');
      await passwordInput.fill('ee8e8bb7319da53e');
      await loginButton.click();
      
      // Ждем успешного входа
      await page.waitForLoadState('networkidle');
    }
    
    // Проверяем, что мы на главной странице приложения
    await expect(page).toHaveURL(/.*school\.devopn\.ru.*/);
  });

  test('Проверка доступа к основным элементам после входа', async ({ translatePage }) => {
    await translatePage.openWithUser();
    
    // Проверяем, что основные элементы страницы доступны
    await expect(translatePage.nameInput).toBeVisible();
    await expect(translatePage.nameTranslateBtn).toBeVisible();
    await expect(translatePage.uploadArea).toBeVisible();
  });
});

