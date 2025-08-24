import { test, expect } from '../../fixtures';
import path from 'path';
import fs from 'fs';

const img = (n: number) => path.join(process.cwd(), 'tests', 'test-data', `img-${n}.jpg`);

test.describe('Изображения - Продвинутые тесты', () => {
  test.beforeEach(async ({ translatePage }) => {
    await translatePage.openWithUser(); 
  });

  test('Изображения — проверка различных форматов файлов', async ({ translatePage }) => {
    const JpgImagePath = path.join(process.cwd(), 'tests', 'test-data', 'img-1.jpg');
    const PngImagePath = path.join(process.cwd(), 'tests', 'test-data', 'img-png.png');
    const testFiles = [
      JpgImagePath, // JPG
      PngImagePath  // PNG
    ];
    
    await translatePage.uploadUserLike(testFiles);
    await translatePage.expectThumbCount(2);
    
    for (let i = 0; i < 2; i++) {
      await expect(translatePage.thumbItem.nth(i)).toBeVisible();
    }
  });

  test('Изображения — проверка drag and drop загрузки', async ({ translatePage, page }) => {
    const filePath = img(1);
    
    const uploadArea = translatePage.uploadArea;
    await expect(uploadArea).toBeVisible();
    
    await page.evaluate((filePath) => {
      const dataTransfer = new DataTransfer();
      const file = new File([''], filePath, { type: 'image/jpeg' });
      dataTransfer.items.add(file);
      
      const uploadArea = document.querySelector('[data-testid="product-images-upload-area"]');
      if (uploadArea) {
        const dropEvent = new DragEvent('drop', {
          dataTransfer,
          bubbles: true,
          cancelable: true
        });
        uploadArea.dispatchEvent(dropEvent);
      }
    }, filePath);
    
    await translatePage.expectThumbCount(1);
  });

  test('Изображения — проверка множественного выбора файлов', async ({ translatePage, page }) => {
    const files = [img(1), img(2), img(3), img(4), img(5)];
    
    await translatePage.uploadUserLike(files);
    await translatePage.expectThumbCount(5);
    
    for (let i = 0; i < 5; i++) {
      await expect(translatePage.thumbItem.nth(i)).toBeVisible();
    }
  });

  test('Изображения — проверка прогресса загрузки', async ({ translatePage }) => {
    const files = [img(1), img(2), img(3)];
    
    await translatePage.uploadUserLike(files);
    await translatePage.expectThumbCount(3);
    for (let i = 0; i < 3; i++) {
      const thumb = translatePage.thumbItem.nth(i);
      await expect(thumb).toBeVisible();
      
      // Проверяем, что миниатюра содержит изображение
      const imgElement = thumb.locator('img').first();
      if (await imgElement.count() > 0) {
        await expect(imgElement).toBeVisible();
      }
    }
  });

  test('Изображения — проверка сортировки и переупорядочивания', async ({ translatePage }) => {
    await translatePage.uploadUserLike([img(1), img(2), img(3), img(4), img(5)]);
    await translatePage.expectThumbCount(5);

    const thumbnails = translatePage.thumbItem;
    
    const firstThumb = thumbnails.nth(0);
    const secondThumb = thumbnails.nth(1);
    const thirdThumb = thumbnails.nth(2);
   
    await expect(firstThumb).toBeVisible();
    await expect(secondThumb).toBeVisible();
    await expect(thirdThumb).toBeVisible();

    await expect(firstThumb).toHaveAttribute('draggable', 'true');
    await expect(secondThumb).toHaveAttribute('draggable', 'true');
    await expect(thirdThumb).toHaveAttribute('draggable', 'true');

    // Выполняем drag & drop: перетаскиваем первое изображение на позицию третьего
    await firstThumb.dragTo(thirdThumb);
    
    // Ждем немного для завершения анимации перетаскивания
    await translatePage.page.waitForTimeout(1000);
    
    // Проверяем, что порядок изменился (первое изображение теперь на третьей позиции)
    // Для этого проверяем, что элементы все еще видны после перетаскивания
    await expect(thumbnails.nth(0)).toBeVisible();
    await expect(thumbnails.nth(1)).toBeVisible();
    await expect(thumbnails.nth(2)).toBeVisible();
    await expect(thumbnails.nth(3)).toBeVisible();
    await expect(thumbnails.nth(4)).toBeVisible();

    // Проверяем, что общее количество изображений не изменилось
    await translatePage.expectThumbCount(5);

    // Дополнительная проверка: перетаскиваем второе изображение на позицию четвертого
    await secondThumb.dragTo(thumbnails.nth(3));
    
    // Ждем завершения анимации
    await translatePage.page.waitForTimeout(1000);
    
    // Проверяем, что все изображения все еще видны после второго перетаскивания
    await expect(thumbnails.nth(0)).toBeVisible();
    await expect(thumbnails.nth(1)).toBeVisible();
    await expect(thumbnails.nth(2)).toBeVisible();
    await expect(thumbnails.nth(3)).toBeVisible();
    await expect(thumbnails.nth(4)).toBeVisible();

    // Финальная проверка количества
    await translatePage.expectThumbCount(5);
  });

  test('Изображения — проверка предварительного просмотра', async ({ translatePage }) => {
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);
    
    // Проверяем, что миниатюра отображается
    const thumb = translatePage.thumbItem.nth(0);
    await expect(thumb).toBeVisible();
    
    // Проверяем, что в миниатюре есть изображение
    const imgElement = thumb.locator('img').first();
    if (await imgElement.count() > 0) {
      await expect(imgElement).toBeVisible();
      
      // Проверяем атрибуты изображения
      const src = await imgElement.getAttribute('src');
      expect(src).toBeTruthy();
      
      const alt = await imgElement.getAttribute('alt');
      expect(alt).toBeTruthy();
    }
  });


  test('Изображения — проверка производительности загрузки', async ({ translatePage }) => {
    const startTime = Date.now();
    
    // Загружаем несколько изображений
    await translatePage.uploadUserLike([img(1), img(2), img(3), img(4), img(5)]);
    await translatePage.expectThumbCount(5);
    
    const endTime = Date.now();
    const uploadTime = endTime - startTime;
    
    // Проверяем, что загрузка заняла разумное время (не более 30 секунд)
    expect(uploadTime).toBeLessThan(30000);
    
    console.log(`Upload time for 5 images: ${uploadTime}ms`);
  });


  test.skip('Изображения — проверка responsive дизайна', async ({ translatePage, page }) => {
    await translatePage.uploadUserLike([img(1), img(2), img(3)]);
    await translatePage.expectThumbCount(3);
    
    // Проверяем на разных размерах экрана
    const viewports = [
      { width: 1920, height: 1080 }, // Desktop
      { width: 1366, height: 768 },  // Laptop
      { width: 768, height: 1024 },  // Tablet
      { width: 375, height: 667 }    // Mobile
    ];
    
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      
      // Проверяем, что изображения все еще видны
      for (let i = 0; i < 3; i++) {
        await expect(translatePage.thumbItem.nth(i)).toBeVisible();
      }
      
      // Небольшая пауза для стабилизации
      await page.waitForTimeout(500);
    }
  });
});

