const puppeteer = require("puppeteer");
const Event = require("../models/Event");

async function scrapeEventbrite() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto("https://www.eventbrite.com.au/d/australia--sydney/events/");

  const events = await page.evaluate(() => {
    const items = document.querySelectorAll("a.event-card-link");

    return Array.from(items).map(item => ({
      title: item.innerText,
      url: item.href
    }));
  });

  for (let ev of events) {
    const exists = await Event.findOne({ originalUrl: ev.url });

    if (!exists) {
      await Event.create({
        title: ev.title,
        sourceName: "Eventbrite",
        originalUrl: ev.url,
        lastScrapedAt: new Date()
      });
    }
  }

  await browser.close();
}

module.exports = scrapeEventbrite;
