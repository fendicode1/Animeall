const express = require('express');
const router = express.Router();
const streamController = require('../controllers/streamController');

// Get stream link
router.get('/:animeId/:episodeNumber', streamController.getStreamLink);

module.exports = router;