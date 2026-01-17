const WelcomePage = require('../pages/WelcomePage');
const logger = require('../utils/logger');
const config = require('../config/environment');
const testData = require('../data/testData');

module.exports = () => {
  describe('Launch Application', () => {
    beforeAll(async () => {
      await logger.step('Starting test suite: Launch Application');
      await device.launchApp({
        permissions: {
          notifications: 'YES',
          camera: 'YES',
        },
      });
    });

    beforeEach(async () => {
      await logger.step('Reloading React Native...');
      await device.reloadReactNative();
    });

    it('should launch the application and verify welcome screen static texts', async () => {
      await logger.step(`Running test in ${config.env} environment`);
      
      // Verify "LIKE WHAT YOU SEE?"
      await logger.step(`Verifying text: "${testData.welcomeScreen.likeWhatYouSeeText}"`);
      await WelcomePage.verifyStaticText(testData.welcomeScreen.likeWhatYouSeeText);

      // Verify "Build your watchlist"
      await logger.step(`Verifying text: "${testData.welcomeScreen.watchlistText}"`);
      await WelcomePage.verifyStaticText(testData.welcomeScreen.watchlistText);
      
      await logger.step('Welcome screen texts verified successfully');
    });
  });
};
