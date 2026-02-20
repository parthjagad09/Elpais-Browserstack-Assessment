const axios = require("axios");

const RAPID_KEY = process.env.RAPID_API_KEY;

async function translateTitles(titles) {
  const translated = [];

  for (let title of titles) {
    try {
      const response = await axios({
        method: "POST",
        url: "https://rapid-translate-multi-traduction.p.rapidapi.com/t",
        headers: {
          "content-type": "application/json",
          "X-RapidAPI-Key": RAPID_KEY,
          "X-RapidAPI-Host":
            "rapid-translate-multi-traduction.p.rapidapi.com",
        },
        data: {
          from: "es",
          to: "en",
          q: title,
        },
      });

      const english = response.data[0];
      console.log("English:", english);
      translated.push(english);
    } catch (err) {
      console.log("Translation error:", err.message);
    }
  }

  return translated;
}

module.exports = translateTitles;