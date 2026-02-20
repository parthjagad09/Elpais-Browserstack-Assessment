function analyzeWords(titles) {
  const freq = {};

  titles.forEach((title) => {
    const words = title
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(" ");

    words.forEach((word) => {
      if (!word) return;
      freq[word] = (freq[word] || 0) + 1;
    });
  });

  console.log("\n Words repeated more than twice:\n");

  Object.entries(freq).forEach(([word, count]) => {
    if (count > 2) console.log(`${word} → ${count}`);
  });
}

module.exports = analyzeWords;