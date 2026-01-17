require('dotenv').config();

const ENV = process.env.TEST_ENV || 'staging';
const SERVER = process.env.SERVER || 'PROD'; // Default to PROD if not provided

const config = {
  staging: {
    username: '5aa3c4fee62f7e8cb7db90f0e24f6d759156cec8431',
    password: '261d6c3449dd7cd65fd939bfc67f004fff567939994',
  },
  production: {
    username: '9adc54d641d4eeffec2bcce116faa6ce08c8d3135ff',
    password: 'd1e8a0624ff40c7b60375f4476bfb4cf9355b053984',
  },
};

module.exports = {
  env: ENV,
  server: SERVER,
  shouldChangeServer: SERVER !== 'PROD',
  ...config[ENV],
};
