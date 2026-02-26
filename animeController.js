const Scraper = require('../services/scraper');

exports.getAllAnime = async (req, res) => {
  try {
    const anime = await Scraper.fetchAllAnime();
    res.json({
      success: true,
      data: anime,
      count: anime.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

exports.getAnimeById = async (req, res) => {
  try {
    const { id } = req.params;
    const anime = await Scraper.fetchAnimeDetail(id);
    res.json({
      success: true,
      data: anime
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      error: error.message
    });
  }
};

exports.searchAnime = async (req, res) => {
  try {
    const { query } = req.params;
    if (!query || query.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Query must be at least 2 characters'
      });
    }
    const results = await Scraper.searchAnime(query);
    res.json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};