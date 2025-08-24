import { Page, Locator, expect } from '@playwright/test';

export class TranslatePage {
  public page: Page;

  // Верх страницы
  public backToAddButton: Locator;
  public langCH: Locator;
  public langEN: Locator;
  public langRU: Locator;

  // Название товара
  public nameInput: Locator;
  public nameOutput: Locator;
  public nameTranslateBtn: Locator;
  public nameLike: Locator;
  public nameDislike: Locator;
  public nameFeedbackInput: Locator;
  public nameFeedbackSubmit: Locator;
  public nameErrorTooLong: Locator;
  public nameErrorTranslateTooLong: Locator;
  public nameErrorRequiered: Locator;

  // Описание товара
  public descInput: Locator;
  public descOutput: Locator;
  public descTranslateBtn: Locator;
  public descLike: Locator;
  public descDislike: Locator;
  public descFeedbackInput: Locator;
  public descFeedbackSubmit: Locator;
  public descErrorTooLong: Locator;
  public descErrorTranslateTooLong: Locator;
  public descErrorRequiered: Locator;

  // Изображения
  public uploadArea: Locator;
  public uploadInput: Locator;
  public thumbList: Locator;
  public thumbItem: Locator;
  public imageLimitBanner: Locator;
  public imageTranslateBtn: Locator;
  public imageReplaceBtn : Locator;
  public imageOptionBtn: Locator;
  public imageDeleteBtn: Locator;
  public imagesDismissBanner: Locator;
  public retranslateModal: Locator;
  public retranslateConfirmBtn: Locator;
  public retranslateCancelBtn: Locator;
  public uploadMaxSizePopup: Locator;
  public uploadMaxSizeClose: Locator;
  public uploadMaxCountPopup: Locator;
  public uploadMaxCountClose: Locator;

  // OCR
  public ocrOriginalList: Locator;
  public ocrOriginalItem: Locator;
  public ocrTranslationList: Locator;
  public ocrTranslationItem: Locator;
  public ocrOriginalLike: Locator;
  public ocrOriginalDislike: Locator;
  public ocrTranslationLike: Locator;
  public ocrTranslationDislike: Locator;
  public ocrTranslateButton: Locator;
  public ocrOriginalFeedbackInput: Locator;
  public ocrOriginalFeedbackSubmit: Locator;
  public ocrTranslationFeedbackInput: Locator;
  public ocrTranslationFeedbackSubmit: Locator;


  // Нижняя кнопка
  public addToCardButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Верх
    this.backToAddButton = page.getByTestId('breadcrumbs-back-link');
    this.langCH = page.getByTestId('lang-switcher-CH');
    this.langEN = page.getByTestId('lang-switcher-EN');
    this.langRU = page.getByTestId('lang-switcher-RU');

    // Название товара
    this.nameInput = page.getByTestId('product-name-input');
    this.nameOutput = page.getByTestId('product-name-output');
    this.nameTranslateBtn = page.getByTestId('product-name-translate-button');
    // this.nameLike = page.getByTestId('product-name-like');
    // this.nameDislike = page.getByTestId('product-name-dislike');
    
    // Альтернативные локаторы для лайков/дизлайков названия
    this.nameLike = page.locator('[data-testid="product-name-like"], ._rateIcon_ictc0_17:not(._disliked_ictc0_36)').first();
    this.nameDislike = page.locator('[data-testid="product-name-dislike"], ._rateIcon_ictc0_17._disliked_ictc0_36').first();
    
    this.nameFeedbackInput = page.getByTestId('product-name-feedback-input');
    this.nameFeedbackSubmit = page.getByTestId('product-name-feedback-submit');

    this.nameErrorTooLong = page.getByText('Название не должно быть длиннее 150 символов', { exact: true });
    this.nameErrorTranslateTooLong = page.getByText('Перевод не должен быть длиннее 256 символов.', { exact: true });
    this.nameErrorRequiered = page.getByText('Это обязательное поле', { exact: true });
    

    // Описание товара
    this.descInput = page.getByTestId('product-description-input');
    this.descOutput = page.getByTestId('product-description-output');
    this.descTranslateBtn = page.getByTestId('product-description-translate-button');
    // this.descLike = page.getByTestId('product-description-like');
    // this.descDislike = page.getByTestId('product-description-dislike');
    
    // Альтернативные локаторы для лайков/дизлайков описания
    this.descLike = page.locator('[data-testid="product-description-like"], ._rateIcon_ictc0_17:not(._disliked_ictc0_36)').first();
    this.descDislike = page.locator('[data-testid="product-description-dislike"], ._rateIcon_ictc0_17._disliked_ictc0_36').first();
    
    this.descFeedbackInput = page.getByTestId('product-description-feedback-input');
    this.descFeedbackSubmit = page.getByTestId('product-description-feedback-submit');

    this.descErrorTooLong = page.getByText('Описание не должно быть длиннее 2000 символов', { exact: true });
    this.descErrorTranslateTooLong = page.getByText('Перевод не должен быть длиннее 6000 символов.', { exact: true });
    

    // Изображения
    this.uploadArea = page.getByTestId('product-images-upload-area');
    this.uploadInput = page.getByTestId('product-image-upload-input');
    this.thumbList = page.getByTestId('product-image-list');
    this.thumbItem = page.getByTestId('product-image-thumb');
    this.imageTranslateBtn = page.getByTestId('product-images-translate-button');
    this.imageOptionBtn = page.getByTestId('product-image-option-button');
    this.imageDeleteBtn = page.getByTestId('product-image-delete-button');
    this.imageReplaceBtn = page.getByTestId('product-image-replace-button');
    // Банер лимита 30 изображений
    this.imageLimitBanner = page.getByTestId('product-image-limit-banner');
    // Банер изображение без текста
    this.imagesDismissBanner = page.getByTestId('product-images-dismiss-banner');
    // Попап «Повторить перевод?» 
    this.retranslateModal = page.getByTestId('ocr-retranslate-modal');
    this.retranslateConfirmBtn = page.getByTestId('ocr-retranslate-confirm-button');
    this.retranslateCancelBtn = page.getByTestId('ocr-retranslate-cancel-button');

    // Поп-апы валидации загрузки изображений
    this.uploadMaxSizePopup = page.getByTestId('product-images-upload-max-size-popup');
    this.uploadMaxSizeClose = page.getByTestId('product-images-upload-max-size-close-button');
    this.uploadMaxCountPopup = page.getByTestId('product-images-upload-max-count-popup');
    this.uploadMaxCountClose = page.getByTestId('product-images-upload-max-count-close-button');

    // OCR
    this.ocrOriginalList = page.getByTestId('ocr-original-list');
    this.ocrOriginalItem = page.getByTestId('ocr-original-item');
    this.ocrTranslationList = page.getByTestId('ocr-translation-list');
    this.ocrTranslationItem = page.getByTestId('ocr-translation-item');
    // this.ocrOriginalLike = page.getByTestId('ocr-original-like');
    // this.ocrOriginalDislike = page.getByTestId('ocr-original-dislike');
    
    // Альтернативные локаторы для лайков/дизлайков без data-testid
    this.ocrOriginalLike = page.locator('[data-testid="ocr-original-like"], ._rateIcon_ictc0_17:not(._disliked_ictc0_36)').first();
    this.ocrOriginalDislike = page.locator('[data-testid="ocr-original-dislike"], ._rateIcon_ictc0_17._disliked_ictc0_36').first();
    this.ocrTranslationLike = page.locator('[data-testid="ocr-translation-like"], ._rateIcon_ictc0_17:not(._disliked_ictc0_36)').nth(1);
    this.ocrTranslationDislike = page.locator('[data-testid="ocr-translation-dislike"], ._rateIcon_ictc0_17._disliked_ictc0_36').nth(1);
    
    this.ocrOriginalFeedbackInput  = page.getByTestId('ocr-original-feedback-input');
    this.ocrOriginalFeedbackSubmit = page.getByTestId('ocr-original-feedback-submit');
    // this.ocrTranslationLike = page.getByTestId('ocr-translation-like');
    // this.ocrTranslationDislike = page.getByTestId('ocr-translation-dislike');
    this.ocrTranslateButton = page.getByTestId('ocr-translate-button');
    this.ocrTranslationFeedbackInput  = page.getByTestId('ocr-translation-feedback-input');
    this.ocrTranslationFeedbackSubmit = page.getByTestId('ocr-translation-feedback-submit');

    // Низ
    this.addToCardButton = page.getByTestId('add-to-product-card-button');
  }
 
 // -------- Навигация
  public async open() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.nameTranslateBtn.waitFor({ state: 'visible' });
  }

 
  // Открытие страницы, где нужен user_id и гарантирован product_id
  public async openWithUser(userId = crypto.randomUUID()) {
    const created = this.page.waitForResponse(r =>
      r.url().includes('/api/products') &&
      r.request().method() === 'POST' &&
      r.status() === 201
    );
    await this.page.goto(`/?user_id=${userId}`, { waitUntil: 'domcontentloaded' });
    const resp = await created;
    const { id: productId } = await resp.json();
    await this.nameTranslateBtn.waitFor({ state: 'visible' });
    return { userId, productId: productId as string };
  }


 // -------- Изображения
  private async ensureImagesSectionReady() {
    await this.page.getByRole('heading', { level: 2, name: /Изображения/i })
      .scrollIntoViewIfNeeded().catch(() => {});
    await this.uploadArea.waitFor({ state: 'attached' });
  }

  // Загрузка файлов с кликом как пользователь
  public async uploadUserLike(files: string | string[]) {
    await this.ensureImagesSectionReady();
    let chooser: any = null;
    try {
      [chooser] = await Promise.all([
        this.page.waitForEvent('filechooser', { timeout: 1500 }),
        this.uploadArea.click(),
      ]);
    } catch {
      await this.uploadArea.click().catch(() => {});
    }
    if (chooser) await chooser.setFiles(files);
    else await this.uploadInput.setInputFiles(files);
  }


  public async expectThumbCount(n: number) { 
    await expect(this.thumbItem).toHaveCount(n); 
  }


  //  Кнопка "три точки" 
  public imageOptionBtnAt(index = 0) {
    const thumb = this.thumbItem.nth(index);
    return this.imageOptionBtn.nth(index);
  }

  // Открыть меню опций у превью и вернуть локаторы пунктов
  public async openImageOptionsAt(index = 0) {
    const thumb = this.thumbItem.nth(index);
    const btn = this.imageOptionBtnAt(index);

    await thumb.scrollIntoViewIfNeeded().catch(() => {});
    await thumb.hover();
    await btn.waitFor({ state: 'visible', timeout: 2000 }).catch(() => {});
    await btn.click();

    const menu = this.page.locator('[role="menu"], [class*="_menu_"]').first();
    await menu.waitFor({ state: 'visible', timeout: 5000 });

    let deleteBtn = this.page.getByTestId('product-image-delete-button');
    if (await deleteBtn.count() === 0)
      deleteBtn = this.page.getByRole('menuitem', { name: /Удалить/i })
                  .or(this.page.getByRole('button', { name: /Удалить/i }));

    let replaceBtn = this.page.getByTestId('product-image-replace-button');
    if (await replaceBtn.count() === 0)
      replaceBtn = this.page.getByRole('menuitem', { name: /Заменить/i })
                    .or(this.page.getByRole('button', { name: /Заменить/i }));

    await expect(deleteBtn).toBeVisible({ timeout: 5000 });
    await expect(replaceBtn).toBeVisible({ timeout: 5000 });

    return { menu, deleteBtn, replaceBtn };
  }


 // -------- OCR
private async extractValues(list: Locator, items: Locator): Promise<string[]> {
  const count = await items.count();
  const vals: string[] = [];
  for (let i = 0; i < count; i++) {
    const item = items.nth(i);
    const input = item.locator('textarea, input').first();
    if (await input.count()) {
      vals.push((await input.inputValue()).trim());
    } else {
      const t = (await item.innerText()).trim();
      vals.push(t.replace(/^\s*\d+\s*/, '').trim());
    }
  }
  return vals.filter(Boolean);
}

public async ocrFromImagesAndTranslate(timeout = 100_000) {
  await this.imageTranslateBtn.scrollIntoViewIfNeeded().catch(() => {});
  await expect(this.imageTranslateBtn).toBeEnabled();
  await this.imageTranslateBtn.click();

  await this.page.waitForFunction(
    () => document.querySelectorAll('[data-testid="ocr-original-item"]').length > 0,
    null,
    { timeout}
  );

  const original = await this.extractValues(this.ocrOriginalList, this.ocrOriginalItem);
  expect(original.length).toBeGreaterThan(0);

  await this.ocrTranslateButton.scrollIntoViewIfNeeded().catch(() => {});
  //wait expect(this.ocrTranslateButton).toBeEnabled();
  //await this.ocrTranslateButton.click();

  // ждём, пока переводов станет столько же, сколько оригиналов, и все непустые
  await this.page.waitForFunction(
    () => {
      const o = document.querySelectorAll('[data-testid="ocr-original-item"]').length;
      const t = Array.from(document.querySelectorAll('[data-testid="ocr-translation-item"]'));
      if (!o || t.length !== o) return false;
      return t.every(el => {
        const inp = el.querySelector('textarea, input') as HTMLInputElement | HTMLTextAreaElement | null;
        const v = inp ? inp.value : el.textContent;
        return !!v && v.trim().length > 0;
      });
    },
    null,
    { timeout }
  );

  const translation = await this.extractValues(this.ocrTranslationList, this.ocrTranslationItem);
  return { original, translation };
}

// -------- Методы для работы с лайками и дизлайками

/**
 * Находит все элементы лайков на странице
 */
public getAllLikeButtons(): Locator {
  return this.page.locator('._rateIcon_ictc0_17:not(._disliked_ictc0_36)');
}

/**
 * Находит все элементы дизлайков на странице
 */
public getAllDislikeButtons(): Locator {
  return this.page.locator('._rateIcon_ictc0_17._disliked_ictc0_36');
}

/**
 * Находит лайк для конкретного элемента (название, описание, OCR оригинал, OCR перевод)
 */
public getLikeButtonForSection(section: 'name' | 'description' | 'ocr-original' | 'ocr-translation'): Locator {
  const selectors = {
    'name': '._rateIcon_ictc0_17:not(._disliked_ictc0_36)',
    'description': '._rateIcon_ictc0_17:not(._disliked_ictc0_36)',
    'ocr-original': '._rateIcon_ictc0_17:not(._disliked_ictc0_36)',
    'ocr-translation': '._rateIcon_ictc0_17:not(._disliked_ictc0_36)'
  };
  
  // Используем nth для выбора правильного элемента
  const index = section === 'name' ? 0 : 
                section === 'description' ? 1 : 
                section === 'ocr-original' ? 2 : 3;
  
  return this.page.locator(selectors[section]).nth(index);
}

/**
 * Находит дизлайк для конкретного элемента
 */
public getDislikeButtonForSection(section: 'name' | 'description' | 'ocr-original' | 'ocr-translation'): Locator {
  const selectors = {
    'name': '._rateIcon_ictc0_17._disliked_ictc0_36',
    'description': '._rateIcon_ictc0_17._disliked_ictc0_36',
    'ocr-original': '._rateIcon_ictc0_17._disliked_ictc0_36',
    'ocr-translation': '._rateIcon_ictc0_17._disliked_ictc0_36'
  };
  
  // Используем nth для выбора правильного элемента
  const index = section === 'name' ? 0 : 
                section === 'description' ? 1 : 
                section === 'ocr-original' ? 2 : 3;
  
  return this.page.locator(selectors[section]).nth(index);
}

/**
 * Альтернативный метод для поиска лайков по тексту рядом с элементом
 */
public getLikeButtonByContext(contextText: string): Locator {
  return this.page.locator(`text=${contextText}`)
    .locator('xpath=..')
    .locator('._rateIcon_ictc0_17:not(._disliked_ictc0_36)')
    .first();
}

/**
 * Альтернативный метод для поиска дизлайков по тексту рядом с элементом
 */
public getDislikeButtonByContext(contextText: string): Locator {
  return this.page.locator(`text=${contextText}`)
    .locator('xpath=..')
    .locator('._rateIcon_ictc0_17._disliked_ictc0_36')
    .first();
}

/**
 * Универсальный метод для клика по лайку
 */
public async clickLike(section: 'name' | 'description' | 'ocr-original' | 'ocr-translation' | 'context', contextText?: string): Promise<void> {
  let likeButton: Locator;
  
  if (section === 'context' && contextText) {
    likeButton = this.getLikeButtonByContext(contextText);
  } else {
    likeButton = this.getLikeButtonForSection(section as 'name' | 'description' | 'ocr-original' | 'ocr-translation');
  }
  
  await likeButton.scrollIntoViewIfNeeded();
  await likeButton.click();
}

/**
 * Универсальный метод для клика по дизлайку
 */
public async clickDislike(section: 'name' | 'description' | 'ocr-original' | 'ocr-translation' | 'context', contextText?: string): Promise<void> {
  let dislikeButton: Locator;
  
  if (section === 'context' && contextText) {
    dislikeButton = this.getDislikeButtonByContext(contextText);
  } else {
    dislikeButton = this.getDislikeButtonForSection(section as 'name' | 'description' | 'ocr-original' | 'ocr-translation');
  }
  
  await dislikeButton.scrollIntoViewIfNeeded();
  await dislikeButton.click();
}

/**
 * Проверяет, активен ли лайк для конкретного элемента
 */
public async isLikeActive(section: 'name' | 'description' | 'ocr-original' | 'ocr-translation'): Promise<boolean> {
  const likeButton = this.getLikeButtonForSection(section);
  await likeButton.scrollIntoViewIfNeeded();
  
  // Проверяем наличие класса, указывающего на активное состояние
  const hasActiveClass = await likeButton.evaluate(el => {
    return el.classList.contains('active') || 
           el.classList.contains('liked') || 
           el.getAttribute('data-active') === 'true' ||
           el.style.color === 'red' ||
           el.style.fill === 'red';
  });
  
  return hasActiveClass;
}

/**
 * Проверяет, активен ли дизлайк для конкретного элемента
 */
public async isDislikeActive(section: 'name' | 'description' | 'ocr-original' | 'ocr-translation'): Promise<boolean> {
  const dislikeButton = this.getDislikeButtonForSection(section);
  await dislikeButton.scrollIntoViewIfNeeded();
  
  // Проверяем наличие класса, указывающего на активное состояние
  const hasActiveClass = await dislikeButton.evaluate(el => {
    return el.classList.contains('active') || 
           el.classList.contains('disliked') || 
           el.getAttribute('data-active') === 'true' ||
           el.style.color === 'red' ||
           el.style.fill === 'red';
  });
  
  return hasActiveClass;
}

}
