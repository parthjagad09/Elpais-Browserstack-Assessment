require("dotenv").config();
const { Builder } = require("selenium-webdriver");

const USERNAME = process.env.BROWSERSTACK_USERNAME;
const ACCESS_KEY = process.env.BROWSERSTACK_ACCESS_KEY;

const GRID_URL = `https://${USERNAME}:${ACCESS_KEY}@hub-cloud.browserstack.com/wd/hub`;

const caps = [
  {
    browserName: "Chrome",
    browserVersion: "latest",
    "bstack:options": { os: "Windows", osVersion: "11", sessionName: "Win Chrome" },
  },
  {
    browserName: "Firefox",
    browserVersion: "latest",
    "bstack:options": { os: "OS X", osVersion: "Ventura", sessionName: "Mac Firefox" },
  },
  {
    browserName: "Edge",
    browserVersion: "latest",
    "bstack:options": { os: "Windows", osVersion: "10", sessionName: "Win Edge" },
  },
  {
    browserName: "Chrome",
    "bstack:options": {
      deviceName: "Samsung Galaxy S22",
      realMobile: true,
      osVersion: "12.0",
      sessionName: "Android Chrome",
    },
  },
  {
    browserName: "Safari",
    "bstack:options": {
      deviceName: "iPhone 14",
      realMobile: true,
      osVersion: "16",
      sessionName: "iPhone Safari",
    },
  },
];

async function runTest(cap) {
  let driver = await new Builder()
    .usingServer(GRID_URL)
    .withCapabilities(cap)
    .build();

  try {
    console.log("Running on:", cap["bstack:options"].sessionName);
    await driver.get("https://elpais.com/opinion/");
    await driver.sleep(4000);
  } finally {
    await driver.quit();
  }
}

(async () => {
  await Promise.all(caps.map(runTest));
  console.log("Parallel execution completed ✅");
})();