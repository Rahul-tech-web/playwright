// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';
import { TIMEOUT } from 'node:dns';
import dotenv from "dotenv"

dotenv.config({
  path:`C:\Users\MRAHUL\OneDrive - Capgemini\Desktop\Testing\tests\env-files\.env.dev`
})

const config = ({
  testDir: './tests',
  reporter : 'html',

  use: {
        
        browserName : 'chromium',
        extraHTTPHeaders: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          //'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM=',
        },
        testIdAttribute: 'data-test',
        ignoreHTTPSErrors: true,
        
  },
  projects: [
    {
      name: 'chromium',
      use: {...devices['Desktop Chrome']},
    },
    
  ]
 
});
      
module.exports = config

