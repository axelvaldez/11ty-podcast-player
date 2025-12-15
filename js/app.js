// Podcast Web App
let currentEpisodeIndex = null;
let isPlaying = false;
let allEpisodes = [];
let currentPage = 1;
const episodesPerPage = 20;

// DOM Elements
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const playerTitle = document.getElementById('playerTitle');
const playerShow = document.getElementById('playerShow');
const playerArtwork = document.getElementById('playerArtwork');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const progressFill = document.getElementById('progressFill');
const progressTrack = document.getElementById('progressTrack');
const episodeDetails = document.getElementById('episodeDetails');
const episodeCount = document.getElementById('episodeCount');
const episodesTable = document.getElementById('episodesTable');
const pagination = document.getElementById('pagination');
const rewindBtn = document.getElementById('rewindBtn');
const forwardBtn = document.getElementById('forwardBtn');
const closeSidebarBtn = document.getElementById('closeSidebarBtn');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  if (window.podcastData && window.podcastData.episodes) {
    allEpisodes = window.podcastData.episodes;
    const t = window.podcastData.translations || {};
    episodeCount.textContent = `${allEpisodes.length} ${t.episodes || 'episodes'}`;
    
    setupEventListeners();
    displayEpisodes();
  }
});

function setupEventListeners() {
  // Play/Pause button
  playBtn.addEventListener('click', togglePlayPause);
  
  // Previous/Next buttons
  prevBtn.addEventListener('click', playPrevious);
  nextBtn.addEventListener('click', playNext);
  
  // Skip buttons
  rewindBtn.addEventListener('click', rewind15);
  forwardBtn.addEventListener('click', forward30);
  
  // Close sidebar button
  closeSidebarBtn.addEventListener('click', closeSidebar);
  
  // Audio player events
  audioPlayer.addEventListener('timeupdate', updateProgress);
  audioPlayer.addEventListener('loadedmetadata', updateDuration);
  audioPlayer.addEventListener('ended', playNext);
  
  // Progress bar click
  progressTrack.addEventListener('click', seekTo);
  
  // Episode row clicks
  document.addEventListener('click', function(e) {
    const episodeRow = e.target.closest('.episode-row');
    if (episodeRow) {
      const index = parseInt(episodeRow.dataset.episodeIndex);
      showEpisodeDetails(index);
    }
  });
}

function displayEpisodes() {
  if (!episodesTable) return;
  
  const start = (currentPage - 1) * episodesPerPage;
  const end = start + episodesPerPage;
  const rows = episodesTable.querySelectorAll('.episode-row');
  
  rows.forEach((row, index) => {
    if (index >= start && index < end) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
  
  displayPagination();
}

function displayPagination() {
  if (!pagination) return;
  
  const totalPages = Math.ceil(allEpisodes.length / episodesPerPage);
  if (totalPages <= 1) return;
  
  const t = window.podcastData.translations || {};
  let html = '<div class="pagination-controls">';
  
  // Previous button
  if (currentPage > 1) {
    html += `<button class="page-btn" onclick="changePage(${currentPage - 1})">${t.previous || 'Previous'}</button>`;
  }
  
  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (i === currentPage) {
      html += `<button class="page-btn active">${i}</button>`;
    } else if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
      html += `<button class="page-btn" onclick="changePage(${i})">${i}</button>`;
    } else if (i === currentPage - 3 || i === currentPage + 3) {
      html += `<span class="page-ellipsis">...</span>`;
    }
  }
  
  // Next button
  if (currentPage < totalPages) {
    html += `<button class="page-btn" onclick="changePage(${currentPage + 1})">${t.next || 'Next'}</button>`;
  }
  
  html += '</div>';
  pagination.innerHTML = html;
}

function changePage(page) {
  currentPage = page;
  displayEpisodes();
  // Scroll to top of episodes
  if (episodesTable) {
    episodesTable.scrollTop = 0;
  }
}

function showEpisodeDetails(index) {
  const episode = allEpisodes[index];
  if (!episode) return;
  
  const t = window.podcastData.translations || {};
  
  // Show sidebar
  episodeDetails.classList.remove('hidden');
  
  // Check if this episode is currently playing
  const isCurrentlyPlaying = currentEpisodeIndex === index && isPlaying;
  const playButtonClass = isCurrentlyPlaying ? 'play-episode-btn now-playing' : 'play-episode-btn';
  const playButtonContent = isCurrentlyPlaying ? `
    <span class="now-playing-text">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="pulse-icon">
        <circle cx="4" cy="8" r="1.5"><animate attributeName="cy" values="8;4;8" dur="1s" repeatCount="indefinite"/></circle>
        <circle cx="8" cy="8" r="1.5"><animate attributeName="cy" values="8;4;8" dur="1s" begin="0.2s" repeatCount="indefinite"/></circle>
        <circle cx="12" cy="8" r="1.5"><animate attributeName="cy" values="8;4;8" dur="1s" begin="0.4s" repeatCount="indefinite"/></circle>
      </svg>
      ${t.nowPlaying || 'Now Playing'}
    </span>
    <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" class="pause-icon">
      <path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"/>
    </svg>
  ` : `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="play-icon">
      <path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"/>
    </svg>
    ${t.playEpisode || 'Play Episode'}
  `;
  
  // Update right sidebar
  episodeDetails.innerHTML = `
    <button class="close-sidebar-btn" onclick="closeSidebar()">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path d="M15.898 4.045c-.39-.39-1.024-.39-1.414 0L10 8.586 5.52 4.045c-.39-.39-1.024-.39-1.414 0-.39.39-.39 1.023 0 1.414L8.586 10l-4.48 4.54c-.39.39-.39 1.024 0 1.415.39.39 1.024.39 1.414 0L10 11.414l4.48 4.54c.39.39 1.024.39 1.414 0 .39-.39.39-1.024 0-1.414L11.414 10l4.48-4.54c.39-.39.39-1.024 0-1.414z"/>
      </svg>
    </button>
    <div class="details-content">
      <img src="${episode.image}" alt="${episode.title}" class="details-artwork">
      <h3>${episode.title}</h3>
      <p class="details-date">${episode.date}</p>
      <p class="details-duration">${t.duration || 'Duration'}: ${episode.duration}</p>
      <button class="${playButtonClass}" onclick="${isCurrentlyPlaying ? 'togglePlayPause()' : `playEpisode(${index})`}">
        ${playButtonContent}
      </button>
      <div class="details-description">
        <h4>${t.description || 'Description'}</h4>
        <p>${episode.description}</p>
      </div>
    </div>
  `;
  
  // Highlight selected episode in list
  document.querySelectorAll('.episode-row').forEach((row, i) => {
    if (parseInt(row.dataset.episodeIndex) === index) {
      row.classList.add('selected');
    } else {
      row.classList.remove('selected');
    }
  });
}

function playEpisode(index) {
  const episode = allEpisodes[index];
  if (!episode || !episode.audioUrl) return;
  
  currentEpisodeIndex = index;
  
  // Show player bar
  const playerBar = document.getElementById('playerBar');
  playerBar.classList.remove('hidden');
  
  // Update player UI
  playerTitle.textContent = episode.title;
  playerArtwork.src = episode.image;
  playerArtwork.alt = episode.title;
  
  // Load and play audio
  audioPlayer.src = episode.audioUrl;
  audioPlayer.load();
  audioPlayer.play().then(() => {
    isPlaying = true;
    updatePlayButton();
    updateNavigationButtons();
    // Refresh episode details if this episode is shown
    const selectedRow = document.querySelector('.episode-row.selected');
    if (selectedRow && parseInt(selectedRow.dataset.episodeIndex) === index) {
      showEpisodeDetails(index);
    }
  }).catch(error => {
    console.error('Error playing audio:', error);
  });
  
  // Highlight playing episode
  document.querySelectorAll('.episode-row').forEach((row, i) => {
    if (parseInt(row.dataset.episodeIndex) === index) {
      row.classList.add('playing');
    } else {
      row.classList.remove('playing');
    }
  });
}

function closeSidebar() {
  episodeDetails.classList.add('hidden');
  // Remove selected state from episodes
  document.querySelectorAll('.episode-row').forEach(row => {
    row.classList.remove('selected');
  });
}

function togglePlayPause() {
  if (!audioPlayer.src) {
    // Play first episode if none selected
    playEpisode(0);
    return;
  }
  
  if (isPlaying) {
    audioPlayer.pause();
    isPlaying = false;
  } else {
    audioPlayer.play();
    isPlaying = true;
  }
  updatePlayButton();
  
  // Refresh episode details if one is shown
  const selectedRow = document.querySelector('.episode-row.selected');
  if (selectedRow && !episodeDetails.classList.contains('hidden')) {
    const index = parseInt(selectedRow.dataset.episodeIndex);
    showEpisodeDetails(index);
  }
}

function updatePlayButton() {
  if (isPlaying) {
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
  } else {
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
  }
}

function playPrevious() {
  if (currentEpisodeIndex > 0) {
    playEpisode(currentEpisodeIndex - 1);
  }
}

function playNext() {
  if (currentEpisodeIndex < allEpisodes.length - 1) {
    playEpisode(currentEpisodeIndex + 1);
  }
}

function rewind15() {
  if (audioPlayer.currentTime) {
    audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - 15);
  }
}

function forward30() {
  if (audioPlayer.currentTime && audioPlayer.duration) {
    audioPlayer.currentTime = Math.min(audioPlayer.duration, audioPlayer.currentTime + 30);
  }
}

function updateNavigationButtons() {
  prevBtn.disabled = currentEpisodeIndex === 0;
  nextBtn.disabled = currentEpisodeIndex === allEpisodes.length - 1;
}

function updateProgress() {
  if (audioPlayer.duration) {
    const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressFill.style.width = `${percent}%`;
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
  }
}

function updateDuration() {
  if (audioPlayer.duration) {
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
  }
}

function seekTo(e) {
  const rect = progressTrack.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  audioPlayer.currentTime = percent * audioPlayer.duration;
}

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Make changePage and playEpisode available globally
window.changePage = changePage;
window.playEpisode = playEpisode;
window.closeSidebar = closeSidebar;
window.togglePlayPause = togglePlayPause;
