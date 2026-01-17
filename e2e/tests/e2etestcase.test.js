const launchFlow = require('../flows/launch');
const changeServerFlow = require('../flows/changeServer');
const signInFlow = require('../flows/signIn');
const config = require('../config/environment');

describe('E2E Test Suite', () => {
  launchFlow();
  
  if (config.shouldChangeServer) {
    changeServerFlow();
  }

  signInFlow();
});
