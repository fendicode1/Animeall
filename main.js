// DOM Elements
const animeGrid = document.getElementById('animeGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');
const searchResultsContainer = document.getElementById('searchResultsContainer');
const animeModal = document.getElementById('animeModal');
const closeBtn = document.querySelector('.close');
const modalBody = document.getElementById('modalBody');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadAnime();
    setupEventListeners();
});

/**
 * Load semua anime
 */
async function loadAnime() {
    try {
        animeGrid.innerHTML = '<div class="loading">Memuat anime...</div>';
        const result = await AnimeAPI.getAllAnime();
        
        if (result.success && result.data.length > 0) {
            displayAnime(result.data, animeGrid);
        } else {
            animeGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Tidak ada anime yang tersedia</p>';
        }
    } catch (error) {
        animeGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #ff6b6b;">Terjadi kesalahan saat memuat anime</p>';
        console.error(error);
    }
}

/**
 * Display anime dalam grid
 */
function displayAnime(animeList, container) {
    container.innerHTML = '';
    animeList.forEach(anime => {
        const card = createAnimeCard(anime);
        container.appendChild(card);
        card.addEventListener('click', () => openAnimeModal(anime.id));
    });
}

/**
 * Buat anime card
 */
function createAnimeCard(anime) {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.innerHTML = `
        <img src="${anime.image}" alt="${anime.title}">
        <div class="anime-card-content">
            <div class="anime-card-title" title="${anime.title}">${anime.title}</div>
            <div class="anime-card-genre">
                ${anime.genre.map(g => `<span class="genre-tag">${g}</span>`).join('')}
            </div>
            <div class="anime-card-status">📊 ${anime.status}</div>
            <div class="anime-card-episodes">Episodes: ${anime.episodes}</div>
        </div>
    `;
    return card;
}

/**
 * Buka modal detail anime
 */
async function openAnimeModal(animeId) {
    try {
        const animeResult = await AnimeAPI.getAnimeById(animeId);
        const episodesResult = await AnimeAPI.getEpisodes(animeId);
        
        const anime = animeResult.data;
        const episodes = episodesResult.data || [];

        modalBody.innerHTML = `
            <div class="modal-header">
                <img src="${anime.image}" alt="${anime.title}">
                <div class="modal-header-info">
                    <h2>${anime.title}</h2>
                    <p><strong>Status:</strong> ${anime.status}</p>
                    <p><strong>Episodes:</strong> ${anime.episodes}</p>
                    <p><strong>Genre:</strong> ${anime.genre.join(', ')}</p>
                    <p><strong>Deskripsi:</strong></p>
                    <p>${anime.description}</p>
                </div>
            </div>
            ${episodes.length > 0 ? `
                <div class="episodes-list">
                    <h3>📹 Daftar Episode (Menampilkan ${Math.min(10, episodes.length)} episode pertama)</h3>
                    ${episodes.slice(0, 10).map(ep => `
                        <div class="episode-item" onclick="playEpisode(${animeId}, ${ep.number})">
                            <strong>Episode ${ep.number}:</strong> ${ep.title}
                            <br>
                            <small style="color: #aaa;">${new Date(ep.uploadDate).toLocaleDateString('id-ID')}</small>
                        </div>
                    `).join('')}
                </div>
            ` : '<p style="color: #ffd93d;">Belum ada episode tersedia</p>'}
        `;

        animeModal.style.display = 'block';
    } catch (error) {
        alert('Gagal memuat detail anime');
        console.error(error);
    }
}

/**
 * Play episode
 */
async function playEpisode(animeId, episodeNumber) {
    try {
        const result = await AnimeAPI.getStreamLink(animeId, episodeNumber);
        const streamData = result.data;
        
        // Buka halaman player
        window.open(
            `pages/player.html?anime=${animeId}&episode=${episodeNumber}&url=${encodeURIComponent(streamData.streamUrl)}`,
            '_blank'
        );
    } catch (error) {
        alert('Gagal memuat stream');
        console.error(error);
    }
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    closeBtn.addEventListener('click', () => {
        animeModal.style.display = 'none';
    });
    window.addEventListener('click', (e) => {
        if (e.target === animeModal) {
            animeModal.style.display = 'none';
        }
    });
}

/**
 * Handle pencarian
 */
async function handleSearch() {
    const query = searchInput.value.trim();
    
    if (query.length < 2) {
        alert('Masukkan minimal 2 karakter untuk mencari');
        return;
    }

    try {
        searchResultsContainer.innerHTML = '<div class="loading">Mencari...</div>';
        const result = await AnimeAPI.searchAnime(query);
        
        if (result.success && result.data.length > 0) {
            searchResults.style.display = 'block';
            window.scrollTo({ top: searchResults.offsetTop - 100, behavior: 'smooth' });
            displayAnime(result.data, searchResultsContainer);
        } else {
            searchResults.style.display = 'block';
            searchResultsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Anime tidak ditemukan</p>';
        }
    } catch (error) {
        searchResultsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #ff6b6b;">Terjadi kesalahan saat mencari</p>';
        console.error(error);
    }
}