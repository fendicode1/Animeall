const Scraper = require('../services/scraper');

exports.getEpisodesByAnime = async (req, res) => {
  try {
    const { animeId } = req.params;
    const episodes = await Scraper.fetchEpisodes(animeId);
    res.json({
      success: true,
      data: episodes,
      count: episodes.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

exports.getEpisodeDetail = async (req, res) => {
  try {
    const { animeId, episodeNumber } = req.params;
    const episode = await Scraper.fetchEpisodeDetail(animeId, episodeNumber);
    res.json({
      success: true,
      data: episode
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      error: error.message
    });
  }
};