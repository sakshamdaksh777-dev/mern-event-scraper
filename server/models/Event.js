const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
  title: String,
  dateTime: Date,
  venueName: String,
  venueAddress: String,
  city: { type: String, default: "Sydney" },
  description: String,
  category: [String],
  imageUrl: String,
  sourceName: String,
  originalUrl: { type: String, unique: true },

  status: {
    type: String,
    enum: ["new", "updated", "inactive", "imported"],
    default: "new"
  },

  importedAt: Date,
  importedBy: String,
  importNotes: String,

  lastScrapedAt: Date
}, { timestamps: true });

module.exports = mongoose.model("Event", EventSchema);
