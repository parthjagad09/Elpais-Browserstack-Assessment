# El País Opinion Scraper – Selenium + BrowserStack (Node.js)

# Project Overview

This project demonstrates web scraping, API integration, text processing, and cross-browser testing using Selenium WebDriver with Node.js.
The automation script extracts articles from the Opinion section of El País (Spanish news website), translates article titles into English, performs word frequency analysis, and executes tests locally as well as on BrowserStack.

# 🚀 Features Implemented

1️⃣ Web Scraping (Spanish Content)

Navigates to: https://elpais.com/opinion/

Ensures the content is displayed in Spanish

Extracts the first five articles

Prints:

Article titles (Spanish)

Article content preview

Downloads and saves cover images (if available)

# 2️⃣ Translation API Integration

Uses RapidAPI Translation

Translates article titles from Spanish → English

Handles API rate limits gracefully

Prints translated titles in console

# 3️⃣ Text Processing

Analyzes translated titles

Identifies words repeated more than twice

Displays repeated words with occurrence count

# 4️⃣ Cross-Browser Execution

Runs locally using Selenium (Chrome)

Executes on BrowserStack Cloud

Parallel execution across multiple environments:

Windows + Chrome

Windows + Edge

macOS / Mobile devices

iPhone / Android devices

# 🛠 Tech Stack

Node.js

Selenium WebDriver

Axios (API calls)

RapidAPI (Translation)

BrowserStack Automate

dotenv (Environment variables)

# 📂 Project Structure
elpais-browserstack-assessment

│── src/

│   ├── scraper.

│   ├── translator.js

│   ├── analyzer.js

│── images/

│── index.js

|── browserstack

│── ├── parallelTest.js

│── .env

│── package.json

│── README.md


# ⚙️ Setup Instructions

# 1️⃣ Clone Repository
git clone https://github.com/<your-username>/elpais-browserstack-assessment.git
cd elpais-browserstack-assessment

# 2️⃣ Install Dependencies
npm install

# 3️⃣ Set Environment Variables

Create a .env file in the root directory:

RAPID_API_KEY=your_rapidapi_key
BROWSERSTACK_USERNAME=your_username
BROWSERSTACK_ACCESS_KEY=your_access_key

# ▶️ Run Project
Run Locally
npm start

This will:

Scrape El País articles

Save images

Translate titles

Perform word frequency analysis

Run on BrowserStack (Parallel Execution)
npm start browserstack

This will execute tests on BrowserStack cloud across multiple browsers/devices.

# 📊 Expected Output

Spanish article titles printed

Images saved in /images folder:

article_1.jpg

article_2.jpg

English translated titles

Repeated word frequency analysis

Successful BrowserStack execution logs

# ✅ Assignment Coverage

✔ Web scraping using Selenium
✔ Spanish content validation
✔ Image download automation
✔ Translation API integration
✔ Text processing & frequency analysis
✔ Parallel execution on BrowserStack

# 📌 Notes

Includes handling for RapidAPI rate limits (HTTP 429).

Modular structure for easy debugging and extension.

Compatible with both local and cloud execution.

# 👤 Author

Parth Jagad
B.Tech Computer Engineering Student
