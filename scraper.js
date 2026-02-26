const axios = require('axios');
const cheerio = require('cheerio');
const config = require('../config/config');

// Mock data untuk demonstrasi
const MOCK_ANIME_DATA = [
  {
    id: 1,
    title: 'Naruto Shippuden',
    image: 'https://via.placeholder.com/200x300?text=Naruto',
    genre: ['Action', 'Adventure', 'Shounen'],
    status: 'Completed',
    episodes: 500,
    description: 'Naruto Uzumaki, seorang ninja pemuda yang ambisius'
  },
  {
    id: 2,
    title: 'Attack on Titan',
    image: 'https://via.placeholder.com/200x300?text=AOT',
    genre: ['Action', 'Dark', 'Drama'],
    status: 'Completed',
    episodes: 139,
    description: 'Manusia melawan Titan raksasa dalam peperangan epik'
  },
  {
    id: 3,
    title: 'One Piece',
    image: 'https://via.placeholder.com/200x300?text=OnePiece',
    genre: ['Action', 'Adventure', 'Comedy'],
    status: 'Ongoing',
    episodes: 1000,
    description: 'Perjalanan Monkey D. Luffy untuk menjadi Raja Bajak Laut'
  },
  {
    id: 4,
    title: 'Demon Slayer',
    image: 'https://via.placeholder.com/200x300?text=DemonSlayer',
    genre: ['Action', 'Supernatural'],
    status: 'Ongoing',
    episodes: 55,
    description: 'Tanjiro melawan setan untuk menyelamatkan keluarganya'
  },
  {
    id: 5,
    title: 'My Hero Academia',
    image: 'https://via.placeholder.com/200x300?text=MHA',
    genre: ['Action', 'School', 'Shounen'],
    status: 'Ongoing',
    episodes: 139,
    description: 'Seorang pemuda tanpa kekuatan supernatural bermimpi menjadi pahlawan'
  }
];

const MOCK_EPISODES = {
  1: Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    animeId: 1,
    number: i + 1,
    title: `Episode ${i + 1}: Petualangan Dimulai`,
    image: `https://via.placeholder.com/200x300?text=Episode+${i + 1}`,
    uploadDate: new Date(2024, 0, i + 1).toISOString(),
    duration: '24 min',
    streamUrl: `https://example.com/stream/${i + 1}`
  })),
  2: Array.from({ length: 16 }, (_, i) => ({
    id: i + 1,
    animeId: 2,
    number: i + 1,
    title: `Episode ${i + 1}: Pertempuran Titan`,
    image: `https://via.placeholder.com/200x300?text=Episode+${i + 1}`,
    uploadDate: new Date(2024, 0, i + 1).toISOString(),
    duration: '24 min',
    streamUrl: `https://example.com/stream/${i + 1}`
  }))
};

class Scraper {
  /**
   * Fetch semua anime
   */
  static async fetchAllAnime() {
    try {
      // Dalam praktik nyata, lakukan web scraping di sini
      // Contoh dengan cheerio:
      // const response = await axios.get(source, { timeout: config.REQUEST_TIMEOUT });
      // const $ = cheerio.load(response.data);
      // const anime = [];
      // $('#anime-container .anime-item').each((index, element) => { ... });
      
      return MOCK_ANIME_DATA;
    } catch (error) {
      console.error('Error fetching anime:', error.message);
      throw error;
    }
  }

  /**
   * Fetch detail anime
   */
  static async fetchAnimeDetail(animeId) {
    try {
      const anime = MOCK_ANIME_DATA.find(a => a.id === parseInt(animeId));
      if (!anime) {
        throw new Error('Anime not found');
      }
      return anime;
    } catch (error) {
      console.error('Error fetching anime detail:', error.message);
      throw error;
    }
  }

  /**
   * Fetch episodes dari anime
   */
  static async fetchEpisodes(animeId) {
    try {
      const episodes = MOCK_EPISODES[animeId] || [];
      return episodes;
    } catch (error) {
      console.error('Error fetching episodes:', error.message);
      throw error;
    }
  }

  /**
   * Fetch detail episode
   */
  static async fetchEpisodeDetail(animeId, episodeNumber) {
    try {
      const episodes = MOCK_EPISODES[animeId] || [];
      const episode = episodes.find(e => e.number === parseInt(episodeNumber));
      if (!episode) {
        throw new Error('Episode not found');
      }
      return episode;
    } catch (error) {
      console.error('Error fetching episode detail:', error.message);
      throw error;
    }
  }

  /**
   * Search anime
   */
  static async searchAnime(query) {
    try {
      const results = MOCK_ANIME_DATA.filter(anime =>
        anime.title.toLowerCase().includes(query.toLowerCase()) ||
        anime.genre.some(g => g.toLowerCase().includes(query.toLowerCase()))
      );
      return results;
    } catch (error) {
      console.error('Error searching anime:', error.message);
      throw error;
    }
  }
}

module.exports = Scraper;