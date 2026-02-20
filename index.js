require("dotenv").config();

const scrape = require("./src/scraper");
const translate = require("./src/translator");
const analyze = require("./src/analyzer");

(async () => {
  console.log(" Starting Assessment...\n");

  const spanishTitles = await scrape();
  const englishTitles = await translate(spanishTitles);
  analyze(englishTitles);

  console.log("\n Done!");
})();