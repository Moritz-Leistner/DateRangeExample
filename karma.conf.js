// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html
const selenium = process.env.SELENIUM_URL;
const headless = process.env.HEADLESS !== '0';

const readIpAddress = () => {
  const { networkInterfaces } = require('os');
  const nets = networkInterfaces();
  const results = [];

  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        results.push(net.address);
      }
    }
  }
  return results[0];
};

module.exports = function (config) {
  config.set({
    basePath: '',
    hostname: process.env.SELENIUM_URL ? readIpAddress() : 'localhost',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-junit-reporter'),
      require('karma-chrome-launcher'),
      require('@doubleslashde/karma-selenium-grid-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage')
    ],
    client: {
      jasmine: {
        // you can add configuration options for Jasmine here
        // the possible options are listed at https://jasmine.github.io/api/edge/Configuration.html
        // for example, you can disable the random execution with `random: false`
        // or set a specific seed with `seed: 4321`
      },
      clearContext: false // leave Jasmine Spec Runner output visible in browser
    },
    jasmineHtmlReporter: {
      suppressAll: true // removes the duplicated traces
    },
    coverageReporter: {
      dir: require('path').join(__dirname, 'dist/coverage/date-range-example'),
      subdir: '.',
      reporters: [{ type: 'html' }, { type: 'text-summary' }, { type: 'cobertura' }]
    },
    junitReporter: {
      outputFile: require('path').join(__dirname, 'dist/reports/date-range-example/test-unit.xml')
    },
    customLaunchers: {
      'Chrome-Webdriver': {
        base: 'SeleniumGrid',
        gridUrl: selenium,
        browserName: 'chrome'
      }
    },
    reporters: ['progress', 'kjhtml', 'junit'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: !selenium,
    browsers: [selenium ? 'Chrome-Webdriver' : headless ? 'ChromeHeadless' : 'Chrome'],
    singleRun: !!selenium,
    restartOnFileChange: !process.env.SELENIUM_URL,
    browserNoActivityTimeout: 100000
  });
};
