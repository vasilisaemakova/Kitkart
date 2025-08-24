import { test as base } from '@playwright/test';
import { TranslatePage } from './pages/TranslatePage';

type Fixtures = {
  translatePage: TranslatePage;
};

export const test = base.extend<Fixtures>({
  translatePage: async ({ page }, use) => {
    await use(new TranslatePage(page));
  },
});

export const expect = test.expect;
