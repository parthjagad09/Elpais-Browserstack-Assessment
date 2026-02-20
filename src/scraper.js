const { Builder, By, until } = require("selenium-webdriver");
const fs = require("fs-extra");
const path = require("path");

async function scrapeArticles() {
  const driver = await new Builder().forBrowser("chrome").build();

  try {
    await driver.get("https://elpais.com/");
    await driver.wait(until.elementLocated(By.css("article")), 10000);

    const articles = await driver.findElements(By.css("article"));

    const results = [];

    for (let i = 0; i < Math.min(5, articles.length); i++) {
      try {
        // Re-fetch fresh article each time (fix stale)
        const article = (await driver.findElements(By.css("article")))[i];

        const titleEl = await article.findElement(By.css("h2, h1"));
        const title = await titleEl.getText();

        console.log(` Spanish Title ${i + 1}:`, title);

        // Image
        try {
          const img = await article.findElement(By.css("img"));
          const src = await img.getAttribute("src");

          const imgPath = path.join(__dirname, "../images", `img${i}.jpg`);
          const response = await fetch(src);
          const buffer = await response.arrayBuffer();
          await fs.outputFile(imgPath, Buffer.from(buffer));

          console.log(" Image saved");
        } catch {
          console.log(" No image found");
        }

        results.push(title);
      } catch (err) {
        console.log("Skipping stale article...");
      }
    }

    return results;
  } finally {
    await driver.quit();
  }
}

module.exports = scrapeArticles;