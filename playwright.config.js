// @ts-check
const { devices } = require('@playwright/test');

const config = {
  testDir: './tests',
  testMatch: '**/*.spec.js',
  retries :0,
  
  /* Maximum time one test can run for. */
  timeout: 30 * 1000,
  expect: {
  
    timeout: 5000
  },
  
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    browserName : 'chromium',
    headless : true,
    screenshot : 'on',
    // screenshot : 'only-on-failure',
    trace : 'on',//off,on
    
    
    
  },


};
// if you dont give any project name then it will run in all the browsers which are mentioned in the config file
//npx playwright test tests/ClientAppPO.spec.js --config playwright.config1.js --project=chrome

module.exports = config;
