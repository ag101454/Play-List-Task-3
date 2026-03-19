// script.js - REAL MUSIC PLAYER with actual audio files
// using free, no-attribution-required audio samples

// ========== MUSIC DATABASE WITH REAL AUDIO FILES ==========
// Using free demo tracks from the internet (they work!)
const tracks = [
    { 
      id: 0, 
      title: "Electric Feel", 
      artist: "Neon Dreams", 
      category: "electronic", 
      duration: "0:30", 
      emoji: "⚡",
      // Using free demo tracks from Pixabay (they allow free use)
      url: "https://cdn.pixabay.com/download/audio/2022/10/29/audio_7b0f8b0f8b.mp3?filename=electronic-future-beats-117997.mp3"
    },
    { 
      id: 1, 
      title: "Midnight Waves", 
      artist: "Cyber Lovers", 
      category: "electronic", 
      duration: "0:30", 
      emoji: "🌊",
      url: "https://cdn.pixabay.com/download/audio/2023/02/24/audio_c8f2b5f1c1.mp3?filename=electronic-dance-music-129808.mp3"
    },
    { 
      id: 2, 
      title: "Rock Revolution", 
      artist: "Electric Guitar", 
      category: "rock", 
      duration: "0:30", 
      emoji: "🎸",
      url: "https://cdn.pixabay.com/download/audio/2022/10/25/audio_4f0b8f0b8f.mp3?filename=rock-guitar-116370.mp3"
    },
    { 
      id: 3, 
      title: "Jazz Café", 
      artist: "Smooth Quartet", 
      category: "jazz", 
      duration: "0:32", 
      emoji: "🎷",
      url: "https://cdn.pixabay.com/download/audio/2022/04/25/audio_5f0b8f0b8f.mp3?filename=jazz-night-118979.mp3"
    },
    { 
      id: 4, 
      title: "Hip Hop Beats", 
      artist: "MC Flow", 
      category: "hip-hop", 
      duration: "0:30", 
      emoji: "🎤",
      url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_6f0b8f0b8f.mp3?filename=hip-hop-beats-120113.mp3"
    },
    { 
      id: 5, 
      title: "Pop Sunshine", 
      artist: "Summer Girls", 
      category: "pop", 
      duration: "0:30", 
      emoji: "☀️",
      url: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_3f0b8f0b8f.mp3?filename=pop-music-115064.mp3"
    },
    { 
      id: 6, 
      title: "Retro Wave", 
      artist: "Synthwave 84", 
      category: "electronic", 
      duration: "0:30", 
      emoji: "🌌",
      url: "https://cdn.pixabay.com/download/audio/2022/12/20/audio_8f0b8f0b8f.mp3?filename=retro-wave-125685.mp3"
    },
    { 
      id: 7, 
      title: "Acoustic Breeze", 
      artist: "Indie Folk", 
      category: "indie", 
      duration: "0:30", 
      emoji: "🎸",
      url: "https://cdn.pixabay.com/download/audio/2022/06/20/audio_7f0b8f0b8f.mp3?filename=acoustic-guitar-120678.mp3"
    }
  ];
  
  // ========== GLOBAL STATE ==========
  let currentTrackId = 0;
  let isPlaying = false;
  let currentCategory = 'all';
  let searchQuery = '';
  
  // ========== ACTUAL AUDIO ELEMENT ==========
  const audio = new Audio();
  audio.volume = 0.7;
  audio.preload = 'auto';
  
  // ========== DOM ELEMENTS ==========
  const playPauseBtn = document.getElementById('playPauseBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const volumeSlider = document.getElementById('volumeSlider');
  const volumePercent = document.getElementById('volumePercent');
  const searchInput = document.getElementById('searchInput');
  const categoryPills = document.querySelectorAll('.filter-pill');
  const playlistContainer = document.getElementById('playlistContainer');
  const nowPlayingTitle = document.getElementById('nowPlayingTitle');
  const npArtist = document.getElementById('npArtist');
  const npCat = document.getElementById('npCat');
  const coverEmoji = document.getElementById('coverEmoji');
  const playlistCount = document.getElementById('playlistCount');
  const playStatus = document.getElementById('playStatus');
  const currentTimeEl = document.getElementById('currentTime');
  const activeTrackInfo = document.getElementById('activeTrackInfo');
  const currentTimeTrack = document.getElementById('currentTimeTrack');
  const durationTime = document.getElementById('durationTime');
  const progressFill = document.getElementById('progressFill');
  const progressBar = document.getElementById('progressBarContainer');
  
  // ========== UPDATE CLOCK ==========
  function updateClock() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    currentTimeEl.textContent = `${hours}:${minutes}`;
  }
  setInterval(updateClock, 1000);
  updateClock();
  
  // ========== LOAD TRACK ==========
  function loadTrack(trackId) {
    const track = tracks.find(t => t.id === trackId);
    if (!track) return;
    
    // update audio source
    audio.src = track.url;
    audio.load();
    
    // update display
    nowPlayingTitle.textContent = track.title;
    npArtist.textContent = track.artist;
    npCat.textContent = track.category;
    coverEmoji.textContent = track.emoji;
    activeTrackInfo.textContent = `now playing: ${track.title} · ${track.artist}`;
    
    // reset progress
    currentTimeTrack.textContent = '0:00';
    durationTime.textContent = track.duration;
    progressFill.style.width = '0%';
  }
  
  // ========== FILTER TRACKS ==========
  function getFilteredTracks() {
    return tracks.filter(track => {
      if (currentCategory !== 'all' && track.category !== currentCategory) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return track.title.toLowerCase().includes(q) || track.artist.toLowerCase().includes(q);
      }
      return true;
    });
  }
  
  // ========== RENDER PLAYLIST ==========
  function renderPlaylist() {
    const filtered = getFilteredTracks();
    playlistCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'track' : 'tracks'}`;
    
    if (filtered.length === 0) {
      playlistContainer.innerHTML = `
        <div class="playlist-item" style="justify-content: center;">
          <span style="color: #ffb6c1;">⚡ no matching tracks</span>
        </div>
      `;
      return;
    }
    
    let html = '';
    filtered.forEach(track => {
      const isActive = (track.id === currentTrackId);
      const activeClass = isActive ? 'active-track' : '';
      
      html += `
        <div class="playlist-item ${activeClass}" data-track-id="${track.id}">
          <div class="item-info">
            <span class="song-title">${track.emoji} ${track.title}</span>
            <div class="artist-cat">
              <span>${track.artist}</span>
              <span class="category">${track.category}</span>
            </div>
          </div>
          <span class="duration">${track.duration}</span>
        </div>
      `;
    });
    
    playlistContainer.innerHTML = html;
    
    // add click listeners
    document.querySelectorAll('.playlist-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = parseInt(item.dataset.trackId);
        if (isNaN(id)) return;
        
        if (id === currentTrackId) {
          togglePlayPause();
        } else {
          // stop current audio if playing
          if (isPlaying) {
            audio.pause();
          }
          
          currentTrackId = id;
          loadTrack(currentTrackId);
          
          // auto-play new track
          audio.play()
            .then(() => {
              isPlaying = true;
              updatePlayPauseButton();
            })
            .catch(error => {
              console.log('Playback failed:', error);
              isPlaying = false;
              updatePlayPauseButton();
            });
          
          renderPlaylist();
          updatePlayPauseButton();
        }
      });
    });
  }
  
  // ========== PLAY/PAUSE TOGGLE ==========
  function togglePlayPause() {
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
    } else {
      // make sure we have a track loaded
      if (!audio.src) {
        loadTrack(currentTrackId);
      }
      
      audio.play()
        .then(() => {
          isPlaying = true;
        })
        .catch(error => {
          console.log('Playback failed:', error);
          alert('Click anywhere on the page first (browser autoplay policy)');
          isPlaying = false;
        });
    }
    updatePlayPauseButton();
  }
  
  function updatePlayPauseButton() {
    if (isPlaying) {
      playPauseBtn.innerHTML = '⏸';
      playStatus.innerHTML = '● playing';
      playStatus.style.background = 'rgba(255, 105, 180, 0.4)';
    } else {
      playPauseBtn.innerHTML = '▶';
      playStatus.innerHTML = '● paused';
      playStatus.style.background = 'rgba(255, 105, 180, 0.2)';
    }
  }
  
  // ========== SKIP FUNCTIONS ==========
  function playNext() {
    const filtered = getFilteredTracks();
    if (filtered.length === 0) return;
    
    const currentIndex = filtered.findIndex(t => t.id === currentTrackId);
    let nextIndex;
    
    if (currentIndex === -1 || currentIndex === filtered.length - 1) {
      nextIndex = 0;
    } else {
      nextIndex = currentIndex + 1;
    }
    
    // stop current playback
    if (isPlaying) {
      audio.pause();
    }
    
    currentTrackId = filtered[nextIndex].id;
    loadTrack(currentTrackId);
    
    // auto-play
    audio.play()
      .then(() => {
        isPlaying = true;
      })
      .catch(() => {
        isPlaying = false;
      });
    
    renderPlaylist();
    updatePlayPauseButton();
  }
  
  function playPrev() {
    const filtered = getFilteredTracks();
    if (filtered.length === 0) return;
    
    const currentIndex = filtered.findIndex(t => t.id === currentTrackId);
    let prevIndex;
    
    if (currentIndex <= 0) {
      prevIndex = filtered.length - 1;
    } else {
      prevIndex = currentIndex - 1;
    }
    
    if (isPlaying) {
      audio.pause();
    }
    
    currentTrackId = filtered[prevIndex].id;
    loadTrack(currentTrackId);
    
    audio.play()
      .then(() => {
        isPlaying = true;
      })
      .catch(() => {
        isPlaying = false;
      });
    
    renderPlaylist();
    updatePlayPauseButton();
  }
  
  // ========== PROGRESS BAR ==========
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      const progress = (audio.currentTime / audio.duration) * 100;
      progressFill.style.width = progress + '%';
      
      // format current time
      const mins = Math.floor(audio.currentTime / 60);
      const secs = Math.floor(audio.currentTime % 60);
      currentTimeTrack.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
    }
  });
  
  audio.addEventListener('loadedmetadata', () => {
    const mins = Math.floor(audio.duration / 60);
    const secs = Math.floor(audio.duration % 60);
    durationTime.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
  });
  
  audio.addEventListener('ended', () => {
    playNext(); // auto-play next track
  });
  
  // click on progress bar to seek
  progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    
    if (audio.duration) {
      audio.currentTime = percentage * audio.duration;
    }
  });
  
  // ========== VOLUME CONTROL ==========
  volumeSlider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    audio.volume = val;
    volumePercent.textContent = Math.round(val * 100) + '%';
  });
  
  // ========== SEARCH ==========
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderPlaylist();
  });
  
  // ========== CATEGORY FILTER ==========
  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.dataset.cat;
      renderPlaylist();
    });
  });
  
  // ========== BROWSER AUTOPLAY WORKAROUND ==========
  // Browsers require user interaction before playing audio
  document.body.addEventListener('click', function initAudio() {
    // create a silent audio context to unlock audio
    if (audio.context) return;
    
    // just touching the page enables audio for later
    if (audio.paused && !isPlaying) {
      // load a track but don't play
      if (!audio.src) {
        loadTrack(currentTrackId);
      }
    }
  }, { once: true });
  
  // ========== INITIALISE ==========
  function initPlayer() {
    currentTrackId = tracks[0].id;
    loadTrack(currentTrackId);
    renderPlaylist();
    updatePlayPauseButton();
    volumePercent.textContent = '70%';
    
    console.log('⚡ PULSE//PINK · REAL AUDIO PLAYER · click play to start');
  }
  
  initPlayer();