import { test, expect } from '../../fixtures';
import path from 'path';

const img = (n: number) => path.join(process.cwd(), 'tests', 'test-data', `img-${n}.jpg`);

test.describe('OCR: распознанный текст и перевод', () => {
  test.beforeEach(async ({ translatePage }) => {
    await translatePage.openWithUser(); 
  });

  test('OCR — списки оригинала и перевода', async ({ translatePage }) => {
    test.setTimeout(150_000);  
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    expect(translation.length).toBe(original.length);
    for (const v of original) expect(v.length).toBeGreaterThan(0);
    for (const v of translation) expect(v.length).toBeGreaterThan(0);

  });

    test('OCR — проставление лайков для определившегося текста', async ({ translatePage }) => {
    test.setTimeout(150_000);  
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    expect(translation.length).toBe(original.length);
    for (const v of original) expect(v.length).toBeGreaterThan(0);
    for (const v of translation) expect(v.length).toBeGreaterThan(0);

    await translatePage.ocrOriginalLike.click();
  });

  test('OCR — проставление лайков для перевода', async ({ translatePage }) => {
    test.setTimeout(150_000);  
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    expect(translation.length).toBe(original.length);
    for (const v of original) expect(v.length).toBeGreaterThan(0);
    for (const v of translation) expect(v.length).toBeGreaterThan(0);

    await translatePage.ocrTranslationLike.click();
  });

  test('OCR — проставление дизлайков для определившегося текста', async ({ translatePage }) => {
    test.setTimeout(150_000);  
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    expect(translation.length).toBe(original.length);
    for (const v of original) expect(v.length).toBeGreaterThan(0);
    for (const v of translation) expect(v.length).toBeGreaterThan(0);

    await translatePage.ocrOriginalDislike.click();
  });

    test('OCR — проставление дизлайков для перевода', async ({ translatePage }) => {
    test.setTimeout(150_000);  
    await translatePage.uploadUserLike(img(1));
    await translatePage.expectThumbCount(1);

    const { original, translation } = await translatePage.ocrFromImagesAndTranslate();

    expect(original.length).toBeGreaterThan(0);
    expect(translation.length).toBe(original.length);
    for (const v of original) expect(v.length).toBeGreaterThan(0);
    for (const v of translation) expect(v.length).toBeGreaterThan(0);

    await translatePage.ocrTranslationDislike.click();
  });

});
