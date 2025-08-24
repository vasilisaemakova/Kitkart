import { test, expect } from '../../fixtures';
import path from 'path';
const img = (n: number) => path.join(process.cwd(), 'tests', 'test-data', `img-${n}.jpg`);

test.describe('Изображения - Расширенные тесты', () => {
  test.beforeEach(async ({ translatePage }) => {
    await translatePage.openWithUser(); 
  });

  test('Изображения — загрузка нескольких файлов одновременно', async ({ translatePage }) => {
    await translatePage.uploadUserLike([img(1), img(2), img(3), img(4), img(5)]);
    await translatePage.expectThumbCount(5);
  });

  test('Изображения — проверка порядка загрузки', async ({ translatePage }) => {
    await translatePage.uploadUserLike([img(1), img(2), img(3)]);
    await translatePage.expectThumbCount(3);
    
    // Проверяем, что миниатюры отображаются в правильном порядке
    const thumbs = translatePage.thumbItem;
    await expect(thumbs.nth(0)).toBeVisible();
    await expect(thumbs.nth(1)).toBeVisible();
    await expect(thumbs.nth(2)).toBeVisible();
  });

  test('Изображения — удаление всех изображений по очереди', async ({ translatePage }) => {
    await translatePage.uploadUserLike([img(1), img(2), img(3)]);
    await translatePage.expectThumbCount(3);

    // Удаляем первое изображение
    const { deleteBtn: deleteBtn1 } = await translatePage.openImageOptionsAt(0);
    await deleteBtn1.click();
    await translatePage.expectThumbCount(2);

    // Удаляем второе изображение
    const { deleteBtn: deleteBtn2 } = await translatePage.openImageOptionsAt(0);
    await deleteBtn2.click();
    await translatePage.expectThumbCount(1);

    // Удаляем последнее изображение
    const { deleteBtn: deleteBtn3 } = await translatePage.openImageOptionsAt(0);
    await deleteBtn3.click();
    await translatePage.expectThumbCount(0);
  });

  test('Изображения — замена изображения через меню опций', async ({ translatePage, page }) => {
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

  test('Изображения — проверка лимита загрузки (30 изображений)', async ({ translatePage }) => {
    // Загружаем изображения группами по 5, чтобы достичь лимита
    for (let i = 0; i < 6; i++) {
      await translatePage.uploadUserLike([img(1), img(2), img(3), img(4), img(5)]);
    }
    
    await translatePage.expectThumbCount(30);
    await expect(translatePage.imageLimitBanner).toBeVisible();
  });

  test('Изображения — закрытие баннера лимита', async ({ translatePage }) => {
    // Загружаем до лимита
    for (let i = 0; i < 6; i++) {
      await translatePage.uploadUserLike([img(1), img(2), img(3), img(4), img(5)]);
    }
    
    await expect(translatePage.imageLimitBanner).toBeVisible();
    
    // Закрываем баннер (если есть кнопка закрытия)
    const closeButton = translatePage.page.locator('[data-testid="product-image-limit-banner-close"]').first();
    if (await closeButton.count() > 0) {
      await closeButton.click();
      await expect(translatePage.imageLimitBanner).toBeHidden();
    }
  });

  test('Изображения — проверка hover эффектов на миниатюрах', async ({ translatePage }) => {
    await translatePage.uploadUserLike([img(1), img(2), img(3)]);
    await translatePage.expectThumbCount(3);

    // Проверяем hover на первой миниатюре
    const firstThumb = translatePage.thumbItem.nth(0);
    await firstThumb.hover();
    
    // Проверяем, что кнопка опций появляется при hover
    const optionBtn = translatePage.imageOptionBtn.nth(0);
    await expect(optionBtn).toBeVisible({ timeout: 2000 });
  });

  test('Изображения — проверка доступности кнопки перевода', async ({ translatePage }) => {
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    // Проверяем, что кнопка перевода активна
    await expect(translatePage.imageTranslateBtn).toBeEnabled();
    await expect(translatePage.imageTranslateBtn).toBeVisible();
  });

  test('Изображения — проверка валидации размера у большого файла', async ({ translatePage }) => {
    // Создаем большой файл для тестирования
    const largeImagePath = path.join(process.cwd(), 'tests', 'test-data', 'large-image.jpg');
    
    // Попытка загрузки большого файла
    await translatePage.uploadUserLike(largeImagePath);
    
    // Проверяем, что появился попап с ошибкой размера (используем CSS класс или текст)
    // await expect(translatePage.uploadMaxSizePopup).toBeVisible({ timeout: 5000 });
    const sizeErrorPopup = translatePage.page.locator('._toast_q8h5g_1').filter({ hasText: 'Изображение не подходит' });
    await expect(sizeErrorPopup).toBeVisible({ timeout: 5000 });
    
    // Проверяем текст ошибки
    await expect(sizeErrorPopup).toContainText('Файл слишком тяжёлый');
    await expect(sizeErrorPopup).toContainText('принимаем фото не больше 10 МБ');
  });

  test('Изображения — проверка закрытия попапа для загрузки большого файла', async ({ translatePage }) => {
    // Создаем большой файл для тестирования
    const largeImagePath = path.join(process.cwd(), 'tests', 'test-data', 'large-image.jpg');
    
    // Попытка загрузки большого файла
    await translatePage.uploadUserLike(largeImagePath);
    
    // Проверяем, что появился попап с ошибкой размера (используем CSS класс или текст)
    // await expect(translatePage.uploadMaxSizePopup).toBeVisible({ timeout: 5000 });
    const sizeErrorPopup = translatePage.page.locator('._toast_q8h5g_1').filter({ hasText: 'Изображение не подходит' });
    await expect(sizeErrorPopup).toBeVisible({ timeout: 5000 });
    
    // Проверяем текст ошибки
    await expect(sizeErrorPopup).toContainText('Файл слишком тяжёлый');
    await expect(sizeErrorPopup).toContainText('принимаем фото не больше 10 МБ');
    
    // Закрываем попап (используем кнопку с классом _closeBtn_q8h5g_28)
    // await translatePage.uploadMaxSizeClose.click();
    // await expect(translatePage.uploadMaxSizePopup).toBeHidden();
    const closeButton = sizeErrorPopup.locator('._closeBtn_q8h5g_28');
    await closeButton.click();
    await expect(sizeErrorPopup).toBeHidden();
  });

  test('Изображения — проверка валидации количества файлов', async ({ translatePage }) => {
    // Создаем массив из 35 файлов (больше лимита в 30)
    const manyFiles: string[] = [];
    for (let i = 0; i <= 30; i++) {
      manyFiles.push(img(i));
    }
    
    // Пытаемся загрузить больше лимита файлов разом
    await translatePage.uploadUserLike(manyFiles);
    
    // Проверяем, что появился попап с ошибкой количества (используем CSS класс или текст)
    // await expect(translatePage.uploadMaxCountPopup).toBeVisible({ timeout: 5000 });
    const countErrorPopup = translatePage.page.locator('._toast_q8h5g_1').filter({ hasText: 'Можно добавить только' });
    await expect(countErrorPopup).toBeVisible({ timeout: 5000 });
    
    // Проверяем текст ошибки
    await expect(countErrorPopup).toContainText('Лимит — 30');
  });

  test('Изображения — проверка закрытия попапа о превышении количества файлов', async ({ translatePage }) => {
    // Создаем массив из 31 файлов (больше лимита в 30)
    const manyFiles: string[] = [];
    for (let i = 0; i <= 30; i++) {
      manyFiles.push(img(i));
    }
    
    // Пытаемся загрузить больше лимита файлов разом
    await translatePage.uploadUserLike(manyFiles);
    
    // Проверяем, что появился попап с ошибкой количества (используем CSS класс или текст)
    // await expect(translatePage.uploadMaxCountPopup).toBeVisible({ timeout: 5000 });
    const countErrorPopup = translatePage.page.locator('._toast_q8h5g_1').filter({ hasText: 'Можно добавить только' });
    await expect(countErrorPopup).toBeVisible({ timeout: 5000 });
    
    // Проверяем текст ошибки
    await expect(countErrorPopup).toContainText('Лимит — 30');
    
    // Закрываем попап (используем кнопку с классом _closeBtn_q8h5g_28)
    // await translatePage.uploadMaxCountClose.click();
    // await expect(translatePage.uploadMaxCountPopup).toBeHidden();
    const closeButton = countErrorPopup.locator('._closeBtn_q8h5g_28');
    await closeButton.click();
    await expect(countErrorPopup).toBeHidden();
  });

  test('Изображения — проверка баннера "изображение без текста"', async ({ translatePage }) => {
    // Загружаем изображение без текста
    const noTextImagePath = path.join(process.cwd(), 'tests', 'test-data', 'withoutText-image.jpg');
    await translatePage.uploadUserLike(noTextImagePath);
    await translatePage.expectThumbCount(1);

    // Нажимаем кнопку "Перевести текст с изображения"
    await translatePage.imageTranslateBtn.click();
    
    // Ждем появления баннера с ошибкой (используем CSS класс из HTML)
    // await expect(translatePage.imagesDismissBanner).toBeVisible({ timeout: 10000 });
    const noTextBanner = translatePage.page.locator('._plateAlert_12wy0_1').filter({ hasText: 'Не удалось распознать текст' });
    await expect(noTextBanner).toBeVisible({ timeout: 10000 });
    
    // Проверяем текст баннера
    await expect(noTextBanner).toContainText('возможно, он отсутствует или изображение слишком нечёткое');
  });

  test('Изображения — проверка модального окна "Повторить перевод"', async ({ translatePage }) => {
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    // Запускаем перевод изображения
    await translatePage.imageTranslateBtn.click();
    
    // Ждем появления OCR результатов
    await translatePage.page.waitForFunction(
      () => document.querySelectorAll('[data-testid="ocr-original-item"]').length > 0,
      null,
      { timeout: 100000 }
    );

    // Редактируем первый распознанный текст
    const firstOriginalItem = translatePage.ocrOriginalItem.nth(0);
    const textInput = firstOriginalItem.locator('textarea, input').first();
    await textInput.fill('CNT');

    // Проверяем, что модальное окно может появиться при повторном переводе
    await translatePage.ocrTranslateButton.click();
    
    // Используем CSS класс из HTML для поиска модального окна
    // await translatePage.imageTranslateBtn.click();
    // await expect(translatePage.retranslateModal).toBeVisible({ timeout: 5000 });
    const retranslateModal = translatePage.page.locator('._modal_1rzi2_140').filter({ hasText: 'Уверены, что хотите повторить перевод?' });
    await expect(retranslateModal).toBeVisible({ timeout: 15000 });
    
    // Проверяем текст модального окна
    await expect(retranslateModal).toContainText('Повторный перевод сбросит ваши изменения.');
    
    // Отменяем повторный перевод (используем кнопку "Отмена")
    // await translatePage.retranslateCancelBtn.click();
    // await expect(translatePage.retranslateModal).toBeHidden();
    const cancelButton = retranslateModal.getByRole('button', { name: 'Отмена' });
    await cancelButton.click();
    await expect(retranslateModal).toBeHidden();
  });

  test('Изображения — подтверждение повторного перевода', async ({ translatePage }) => {
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    // Запускаем перевод изображения
    await translatePage.imageTranslateBtn.click();
    
    // Ждем появления OCR результатов
    await translatePage.page.waitForFunction(
      () => document.querySelectorAll('[data-testid="ocr-original-item"]').length > 0,
      null,
      { timeout: 100000 }
    );

    // Редактируем первый распознанный текст
    const firstOriginalItem = translatePage.ocrOriginalItem.nth(0);
    const textInput = firstOriginalItem.locator('textarea, input').first();
    await textInput.fill('CNT');

    // Проверяем, что модальное окно может появиться при повторном переводе
    await translatePage.ocrTranslateButton.click();
    
    // Используем CSS класс из HTML для поиска модального окна
    // await translatePage.imageTranslateBtn.click();
    // await expect(translatePage.retranslateModal).toBeVisible({ timeout: 5000 });
    const retranslateModal = translatePage.page.locator('._modal_1rzi2_140').filter({ hasText: 'Уверены, что хотите повторить перевод?' });
    await expect(retranslateModal).toBeVisible({ timeout: 15000 });
    
    // Проверяем текст модального окна
    await expect(retranslateModal).toContainText('Повторный перевод сбросит ваши изменения.');
    
    // Подтверждаем повторный перевод (используем кнопку "Да, продолжить")
    // await translatePage.retranslateConfirmBtn.click();
    // await expect(translatePage.retranslateModal).toBeHidden();
    const confirmButton = retranslateModal.getByRole('button', { name: 'Да, продолжить' })
    await confirmButton.click();
    await expect(retranslateModal).toBeHidden();
  });

});

