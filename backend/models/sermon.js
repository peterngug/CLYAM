const mongoose = require('mongoose');

const sermonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  preacher: { type: String, required: true },
  date: { type: Date, required: true },
  audioUrl: { type: String },  // URL to audio (e.g., hosted on S3 or YouTube)
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Sermon', sermonSchema);