import type { Options } from '@wdio/types';

const platform = (process.env.PLATFORM ?? 'android').toLowerCase();

const androidCapabilities = {
  platformName: 'Android',
  'appium:automationName': 'UiAutomator2',
  'appium:deviceName': process.env.ANDROID_DEVICE ?? 'Pixel_8_API_34',
  'appium:platformVersion': process.env.ANDROID_VERSION ?? '14.0',
  'appium:app': process.env.ANDROID_APP_PATH ?? './apps/android-demo.apk',
  'appium:autoGrantPermissions': true,
  'appium:newCommandTimeout': 120,
};

const iosCapabilities = {
  platformName: 'iOS',
  'appium:automationName': 'XCUITest',
  'appium:deviceName': process.env.IOS_DEVICE ?? 'iPhone 15 Pro',
  'appium:platformVersion': process.env.IOS_VERSION ?? '17.5',
  'appium:app': process.env.IOS_APP_PATH ?? './apps/ios-demo.app',
  'appium:newCommandTimeout': 120,
};

export const config: Options.Testrunner = {
  runner: 'local',
  port: 4723,
  specs: ['./tests/specs/**/*.spec.ts'],
  maxInstances: 1,
  capabilities: [platform === 'ios' ? iosCapabilities : androidCapabilities],
  logLevel: 'warn',
  bail: 0,
  waitforTimeout: 15_000,
  connectionRetryTimeout: 120_000,
  connectionRetryCount: 3,
  framework: 'mocha',
  reporters: [
    'spec',
    ['allure', { outputDir: 'allure-results', disableWebdriverStepsReporting: true }],
  ],
  mochaOpts: {
    ui: 'bdd',
    timeout: 60_000,
  },
  afterTest: async (_test, _context, { error }) => {
    if (error) {
      await browser.takeScreenshot();
    }
  },
};
