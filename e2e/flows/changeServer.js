const SettingsPage = require('../pages/SettingsPage');
const logger = require('../utils/logger');
const config = require('../config/environment');

module.exports = () => {
  describe('Server Selection', () => {
    beforeAll(async () => {
      await logger.step('Starting test suite: Server Selection');
      // Launch app for this suite
      await device.launchApp();
    });

    beforeEach(async () => {
      await logger.step('Reloading React Native...');
      await device.reloadReactNative();
    });

    // Conditionally skip this test if shouldChangeServer is false (e.g. in PROD)
    it('should change server based on configuration', async () => {
      await logger.step('Starting Server Selection Test');
      
      const targetServer = config.server;
      await logger.info(`Target Server: ${targetServer}`);

      await SettingsPage.navigateToSettings();
      await SettingsPage.tapChooseServer();
      await SettingsPage.selectServer(targetServer);

      await logger.step('Server Selection Test Completed Successfully');
    });
  });
};
