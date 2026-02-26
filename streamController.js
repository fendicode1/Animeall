const Scraper = require('../services/scraper');

exports.getStreamLink = async (req, res) => {
  try {
    const { animeId, episodeNumber } = req.params;
    const episode = await Scraper.fetchEpisodeDetail(animeId, episodeNumber);
    
    res.json({
      success: true,
      data: {
        animeId,
        episodeNumber,
        streamUrl: episode.streamUrl,
        // Embed player options
        embedOptions: {
          autoplay: false,
          controls: true,
          quality: 'auto'
        }
      }
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      error: error.message
    });
  }
};