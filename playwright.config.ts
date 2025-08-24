import { defineConfig, devices } from '@playwright/test';
import path from 'path';

/**
 * See https://playwright.dev/docs/test-configuration.
 */


//dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 2,
  


  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['allure-playwright'],
    ['list'], 
    [ 'html' ],  
  ],
  
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'https://school.devopn.ru',

    httpCredentials: {
      username: 'kit',
      password: 'ee8e8bb7319da53e',
    },
    
    locale: 'ru-RU',   

    //headless: false,// чтобы видеть браузер во время запуска, можно убрать

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    
    trace: 'on-first-retry',

    /* Screenshot on failure */
    screenshot: 'only-on-failure',

    /* Video on failure */
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
  
    
    {
      name: 'firefox',
      
      use: {
        ...devices['Desktop Firefox']
      },
    }

  ],
  
});
