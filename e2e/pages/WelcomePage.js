const BasePage = require('./BasePage');

class WelcomePage extends BasePage {
  constructor() {
    super();
    // Define element IDs here
    this.loginButtonId = 'login_button';
    this.signupButtonId = 'signup_button';
    this.welcomeMessageId = 'welcome_message';
  }

  async tapLogin() {
    await this.tap(this.loginButtonId);
  }

  async tapSignup() {
    await this.tap(this.signupButtonId);
  }

  async verifyWelcomeMessage() {
    await this.isVisible(this.welcomeMessageId);
  }

  async verifyStaticText(text) {
    await this.verifyText(text);
  }
}

module.exports = new WelcomePage();
