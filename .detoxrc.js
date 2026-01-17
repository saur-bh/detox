/** @type {Detox.DetoxConfig} */
module.exports = {
  testRunner: {
    args: {
      '$0': 'jest',
      config: 'e2e/jest.config.js'
    },
    jest: {
      setupTimeout: 120000
    }
  },
  apps: {

    'ios.release': {
      type: 'ios.app',
      binaryPath: 'apps/iOS/Bitfinexdev.app',
      bundleId: 'com.bitfinex.bfxdev'
    },
    'android.release': {
      type: 'android.apk',
      binaryPath: 'apps/android/btx.apk',
      testBinaryPath: 'apps/android/btx.apk',
      package: 'com.bitfinex.mobileapp.dev'
    }
  },
  devices: {
    simulator: {
      type: 'ios.simulator',
      device: {
        id: 'A2E351C0-39A1-40D2-BC1F-D03932A95461'
      }
    },
    attached: {
      type: 'android.attached',
      device: {
        adbName: '.*'
      }
    },
    'emulator_5554': {
      type: 'android.attached',
      device: {
        adbName: 'emulator-5554'
      }
    },
    emulator: {
      type: 'android.emulator',
      device: {
        avdName: 'Pixel_3a_API_30_x86'
      }
    }
  },
  configurations: {
    'ios.sim.debug': {
      device: 'simulator',
      app: 'ios.debug'
    },
    'ios.sim.release': {
      device: 'simulator',
      app: 'ios.release'
    },
    'android.att.debug': {
      device: 'attached',
      app: 'android.debug'
    },
    'android.att.release': {
      device: 'attached',
      app: 'android.release'
    },
    'android.emu.debug': {
      device: 'emulator',
      app: 'android.debug'
    },
    'android.emu.release': {
      device: 'emulator',
      app: 'android.release'
    },
    'android.release.5554': {
      device: 'emulator_5554',
      app: 'android.release'
    }
  }
};
