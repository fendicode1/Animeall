const express = require('express');
const router = express.Router();
const episodeController = require('../controllers/episodeController');

// Get episodes dari anime
router.get('/anime/:animeId', episodeController.getEpisodesByAnime);

// Get detail episode
router.get('/anime/:animeId/episode/:episodeNumber', episodeController.getEpisodeDetail);

module.exports = router;