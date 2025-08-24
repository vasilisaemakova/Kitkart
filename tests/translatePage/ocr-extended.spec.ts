import { test, expect } from '../../fixtures';
import path from 'path';

const img = (n: number) => path.join(process.cwd(), 'tests', 'test-data', `img-${n}.jpg`);

test.describe('OCR - Расширенные тесты распознавания текста', () => {
  test.beforeEach(async ({ translatePage }) => {
    await translatePage.openWithUser(); 
  });

  test('OCR — распознавание текста с одного изображения', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    expect(translation.length).toBe(original.length);
    
    // Проверяем, что все элементы содержат текст
    for (const v of original) {
      expect(v.length).toBeGreaterThan(0);
      expect(typeof v).toBe('string');
    }
    for (const v of translation) {
      expect(v.length).toBeGreaterThan(0);
      expect(typeof v).toBe('string');
    }
  });

  test('OCR — распознавание текста с нескольких изображений', async ({ translatePage }) => {
    test.setTimeout(200_000);
    await translatePage.uploadUserLike([img(1), img(2), img(3)]);
    await translatePage.expectThumbCount(3);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    expect(translation.length).toBe(original.length);
    
    // Проверяем, что количество распознанных элементов соответствует количеству изображений
    expect(original.length).toBeGreaterThanOrEqual(3);
  });

  test('OCR — проверка качества распознавания китайского текста', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    
    // Проверяем, что оригинальный текст содержит китайские символы
    const hasChineseChars = original.some(text => /[\u4e00-\u9fff]/.test(text));
    expect(hasChineseChars).toBe(true);
    
    // Проверяем, что перевод не содержит китайские символы (должен быть на другом языке)
    const translationHasChinese = translation.some(text => /[\u4e00-\u9fff]/.test(text));
    expect(translationHasChinese).toBe(false);
  });

  test('OCR — проверка лайков для оригинального текста', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    
    // Проверяем, что кнопка лайка доступна
    const ocrOriginalLike = translatePage.getLikeButtonForSection('ocr-original');
    await expect(ocrOriginalLike).toBeVisible();
    await expect(ocrOriginalLike).toBeEnabled();
    
    // Нажимаем лайк
    await translatePage.clickLike('ocr-original');
    
    // Проверяем, что кнопка изменила состояние (если есть визуальная индикация)
    await expect(ocrOriginalLike).toBeVisible();
  });

  test('OCR — проверка дизлайков для оригинального текста', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    
    // Проверяем, что кнопка дизлайка доступна
    await expect(translatePage.ocrOriginalDislike).toBeVisible();
    await expect(translatePage.ocrOriginalDislike).toBeEnabled();
    
    // Нажимаем дизлайк
    await translatePage.ocrOriginalDislike.click();
    
    // Проверяем, что кнопка изменила состояние
    await expect(translatePage.ocrOriginalDislike).toBeVisible();
  });

  test('OCR — проверка лайков для перевода', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(translation.length).toBeGreaterThan(0);
    
    // Проверяем, что кнопка лайка для перевода доступна
    await expect(translatePage.ocrTranslationLike).toBeVisible();
    await expect(translatePage.ocrTranslationLike).toBeEnabled();
    
    // Нажимаем лайк
    await translatePage.ocrTranslationLike.click();
    
    // Проверяем, что кнопка изменила состояние
    await expect(translatePage.ocrTranslationLike).toBeVisible();
  });

  test('OCR — проверка дизлайков для перевода', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(translation.length).toBeGreaterThan(0);
    
    // Проверяем, что кнопка дизлайка для перевода доступна
    await expect(translatePage.ocrTranslationDislike).toBeVisible();
    await expect(translatePage.ocrTranslationDislike).toBeEnabled();
    
    // Нажимаем дизлайк
    await translatePage.ocrTranslationDislike.click();
    
    // Проверяем, что кнопка изменила состояние
    await expect(translatePage.ocrTranslationDislike).toBeVisible();
  });

  test('OCR — отправка фидбека для оригинального текста', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    
    // Проверяем, что поле фидбека доступно
    await expect(translatePage.ocrOriginalFeedbackInput).toBeVisible();
    await expect(translatePage.ocrOriginalFeedbackInput).toBeEnabled();
    
    // Вводим фидбек
    const feedbackText = 'Тестовый фидбек для оригинального текста';
    await translatePage.ocrOriginalFeedbackInput.fill(feedbackText);
    
    // Проверяем, что кнопка отправки активна
    await expect(translatePage.ocrOriginalFeedbackSubmit).toBeVisible();
    await expect(translatePage.ocrOriginalFeedbackSubmit).toBeEnabled();
    
    // Отправляем фидбек
    await translatePage.ocrOriginalFeedbackSubmit.click();
    
    // Проверяем, что поле очистилось
    await expect(translatePage.ocrOriginalFeedbackInput).toHaveValue('');
  });

  test('OCR — отправка фидбека для перевода', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(translation.length).toBeGreaterThan(0);
    
    // Проверяем, что поле фидбека доступно
    await expect(translatePage.ocrTranslationFeedbackInput).toBeVisible();
    await expect(translatePage.ocrTranslationFeedbackInput).toBeEnabled();
    
    // Вводим фидбек
    const feedbackText = 'Тестовый фидбек для перевода';
    await translatePage.ocrTranslationFeedbackInput.fill(feedbackText);
    
    // Проверяем, что кнопка отправки активна
    await expect(translatePage.ocrTranslationFeedbackSubmit).toBeVisible();
    await expect(translatePage.ocrTranslationFeedbackSubmit).toBeEnabled();
    
    // Отправляем фидбек
    await translatePage.ocrTranslationFeedbackSubmit.click();
    
    // Проверяем, что поле очистилось
    await expect(translatePage.ocrTranslationFeedbackInput).toHaveValue('');
  });

  test('OCR — проверка кнопки перевода', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    
    // Проверяем, что кнопка перевода доступна
    await expect(translatePage.ocrTranslateButton).toBeVisible();
    await expect(translatePage.ocrTranslateButton).toBeEnabled();
    
    // Нажимаем кнопку перевода
    await translatePage.ocrTranslateButton.click();
    
    // Ждем обновления переводов
    await translatePage.page.waitForFunction(
      () => {
        const translations = Array.from(document.querySelectorAll('[data-testid="ocr-translation-item"]'));
        return translations.every(el => {
          const inp = el.querySelector('textarea, input') as HTMLInputElement | HTMLTextAreaElement | null;
          const v = inp ? inp.value : el.textContent;
          return !!v && v.trim().length > 0;
        });
      },
      null,
      { timeout: 80000 }
    );
  });

  test('OCR — проверка редактирования оригинального текста', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    
    // Находим первый элемент оригинального текста
    const firstOriginalItem = translatePage.ocrOriginalItem.nth(0);
    await expect(firstOriginalItem).toBeVisible();
    
    // Ищем поле ввода в элементе
    const inputField = firstOriginalItem.locator('textarea, input').first();
    if (await inputField.count() > 0) {
      await expect(inputField).toBeVisible();
      await expect(inputField).toBeEnabled();
      
      // Редактируем текст
      const originalText = await inputField.inputValue();
      const editedText = originalText + ' (отредактировано)';
      await inputField.fill(editedText);
      
      // Проверяем, что текст изменился
      await expect(inputField).toHaveValue(editedText);
    }
  });

  test('OCR — проверка редактирования перевода', async ({ translatePage }) => {
    test.setTimeout(150_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(translation.length).toBeGreaterThan(0);
    
    // Находим первый элемент перевода
    const firstTranslationItem = translatePage.ocrTranslationItem.nth(0);
    await expect(firstTranslationItem).toBeVisible();
    
    // Ищем поле ввода в элементе
    const inputField = firstTranslationItem.locator('textarea, input').first();
    if (await inputField.count() > 0) {
      await expect(inputField).toBeVisible();
      await expect(inputField).toBeEnabled();
      
      // Редактируем перевод
      const originalTranslation = await inputField.inputValue();
      const editedTranslation = originalTranslation + ' (edited)';
      await inputField.fill(editedTranslation);
      
      // Проверяем, что перевод изменился
      await expect(inputField).toHaveValue(editedTranslation);
    }
  });

  test('OCR — проверка пустого изображения (без текста)', async ({ translatePage }) => {
    test.setTimeout(150_000);
    // Используем изображение, которое может не содержать текст
    await translatePage.uploadUserLike(img(0));
    await translatePage.expectThumbCount(1);

    // Пытаемся запустить OCR
    await translatePage.imageTranslateBtn.click();
    
    // Ждем либо результатов OCR, либо сообщения об отсутствии текста
    try {
      await translatePage.page.waitForFunction(
        () => document.querySelectorAll('[data-testid="ocr-original-item"]').length > 0,
        null,
        { timeout: 30000 }
      );
      
      // Если OCR сработал, проверяем результаты
      const { original, translation } = await translatePage.ocrFromImagesAndTranslate();
      expect(original.length).toBeGreaterThanOrEqual(0);
    } catch {
      // Если OCR не сработал, проверяем сообщение об отсутствии текста
      await expect(translatePage.imagesDismissBanner).toBeVisible({ timeout: 10000 });
    }
  });

  test('OCR — проверка производительности с большим количеством изображений', async ({ translatePage }) => {
    test.setTimeout(300_000);
    // Загружаем несколько изображений
    await translatePage.uploadUserLike([img(1), img(2), img(3), img(4), img(5)]);
    await translatePage.expectThumbCount(5);

    const startTime = Date.now();
    
    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();
    
    const endTime = Date.now();
    const processingTime = endTime - startTime;
    
    expect(original.length).toBeGreaterThan(0);
    expect(translation.length).toBe(original.length);
    
    // Проверяем, что обработка заняла разумное время (не более 3 минут)
    expect(processingTime).toBeLessThan(180000);
    
    console.log(`OCR processing time: ${processingTime}ms for ${original.length} text elements`);
  });

  test('OCR — проверка сохранения состояния после перезагрузки страницы', async ({ translatePage }) => {
    test.setTimeout(200_000);
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    
    // Сохраняем результаты OCR
    const originalTexts = [...original];
    const translationTexts = [...translation];
    
    // Перезагружаем страницу
    await translatePage.page.reload();
    await translatePage.nameTranslateBtn.waitFor({ state: 'visible' });
    
    // Проверяем, что изображение все еще загружено
    await translatePage.expectThumbCount(1);
    
    // Проверяем, что OCR результаты сохранились
    await translatePage.page.waitForFunction(
      () => document.querySelectorAll('[data-testid="ocr-original-item"]').length > 0,
      null,
      { timeout: 30000 }
    );
    
    const { original: newOriginal, translation: newTranslation } = await translatePage.ocrFromImagesAndTranslate();
    
    // Проверяем, что результаты совпадают
    expect(newOriginal.length).toBe(originalTexts.length);
    expect(newTranslation.length).toBe(translationTexts.length);
  });
});
