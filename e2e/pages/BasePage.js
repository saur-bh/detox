const logger = require('../utils/logger');

class BasePage {
  async tap(elementId) {
    await logger.step(`Tapping element: ${elementId}`);
    await element(by.id(elementId)).tap();
  }

  async typeText(elementId, text) {
    await logger.step(`Typing text: "${text}" into element: ${elementId}`);
    await element(by.id(elementId)).typeText(text);
  }

  async isVisible(elementId) {
    await logger.step(`Checking visibility of element: ${elementId}`);
    try {
      await expect(element(by.id(elementId))).toBeVisible();
      return true;
    } catch (e) {
      return false;
    }
  }

  async waitForElement(elementId, timeout = 5000) {
    await logger.step(`Waiting for element: ${elementId}`);
    await waitFor(element(by.id(elementId))).toBeVisible().withTimeout(timeout);
  }

  async verifyText(text) {
    await logger.step(`Verifying text: "${text}"`);
    // Strategy 1: Specific iOS staticText trait match (most precise)
    try {
      await expect(element(by.text(text).and(by.traits(['staticText'])))).toBeVisible();
      return;
    } catch (e) {
      logger.debug(`Strategy 1 failed for text: "${text}". Trying fallback...`);
    }

    // Strategy 2: Exact text match (generic)
    try {
      await expect(element(by.text(text))).toBeVisible();
      return;
    } catch (e) {
      logger.debug(`Strategy 2 failed for text: "${text}". Trying fallback...`);
    }

    // Strategy 3: Accessibility Label match (React Native fallback)
    try {
      await expect(element(by.label(text))).toBeVisible();
      return;
    } catch (e) {
      logger.error(`All text matching strategies failed for text: "${text}"`);
      throw e;
    }
  }
}

module.exports = BasePage;
