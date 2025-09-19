const express = require('express');
const router = express.Router();
const Sermon = require('../models/sermon');

// GET all sermons
router.get('/', async (req, res) => {
  try {
    const sermons = await Sermon.find().sort({ date: -1 });  // Sort newest first
    res.json(sermons);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new sermon
router.post('/', async (req, res) => {
  const sermon = new Sermon({
    title: req.body.title,
    preacher: req.body.preacher,
    date: req.body.date,
    audioUrl: req.body.audioUrl,
    description: req.body.description,
  });

  try {
    const newSermon = await sermon.save();
    res.status(201).json(newSermon);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;