const Subscription = require("../models/Subscription");
const scrapeEventbrite = require("../scrapers/eventbriteScraper");
const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

router.get("/", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
router.post("/add", async (req, res) => {
  try {
    const newEvent = await Event.create(req.body);
    res.json(newEvent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/scrape", async (req, res) => {
  try {
    await scrapeEventbrite();
    res.json({ message: "Scraping completed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/import", async (req, res) => {
  try {
    await scrapeEventbrite(); // make sure this function is imported
    res.json({ message: "Events imported successfully" });
  } catch (error) {
    res.status(500).json({ message: "Import failed" });
  }
});
router.post("/subscribe", async (req, res) => {
  try {
    const { email, consent, eventId } = req.body;

    if (!email || !consent) {
      return res.status(400).json({ message: "Email and consent required" });
    }

    const sub = await Subscription.create({
      email,
      consent,
      eventId
    });

    res.json(sub);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

