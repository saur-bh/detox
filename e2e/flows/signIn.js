const SignInPage = require('../pages/SignInPage');

module.exports = () => {
  describe('Sign In Flow', () => {
    it('should sign in via API Key identifier', async () => {
      await SignInPage.tapSignIn();
      await SignInPage.tapApiKey();
      await SignInPage.typePublicKeyFromConfig();
      await SignInPage.typeSecretKeyFromConfig();
      await SignInPage.tapLoginButton();
    });
  });
};
