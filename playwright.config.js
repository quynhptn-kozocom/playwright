// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
    reporter: [['html', { open: 'never' }]], // tạo report dạng HTML
    testDir: './tests', // thư mục chứa file test
});
