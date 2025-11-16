document.addEventListener('DOMContentLoaded', function() {
    const playBtn = document.getElementById('playBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const shuffleBtn = document.getElementById('shuffleBtn');
    const repeatBtn = document.getElementById('repeatBtn');
    const progressBar = document.getElementById('progressBar');
    const progressFill = document.getElementById('progressFill');
    const progressHandle = document.getElementById('progressHandle');
    const currentTimeEl = document.getElementById('currentTime');
    const durationEl = document.getElementById('duration');
    const volumeSlider = document.getElementById('volumeSlider');
    const muteBtn = document.getElementById('muteBtn');
    const favoriteBtn = document.getElementById('favoriteBtn');
    const albumArt = document.getElementById('albumArt');
    const albumImage = document.getElementById('albumImage');
    const songTitle = document.getElementById('songTitle');
    const songArtist = document.getElementById('songArtist');
    const playlistItems = document.querySelectorAll('.playlist-item');
    const themeBtn = document.getElementById('themeBtn');
    const visualizer = document.getElementById('visualizer');
    
    const songs = [
        { title: 'Summer Vibes', artist: 'Chill Beats', duration: 225, image: 'https://picsum.photos/400/400?random=1' },
        { title: 'Midnight Dreams', artist: 'Lo-Fi Collective', duration: 260, image: 'https://picsum.photos/400/400?random=2' },
        { title: 'Ocean Waves', artist: 'Nature Sounds', duration: 312, image: 'https://picsum.photos/400/400?random=3' },
        { title: 'Neon Lights', artist: 'Synth Wave', duration: 238, image: 'https://picsum.photos/400/400?random=4' },
        { title: 'Coffee Shop Jazz', artist: 'Jazz Ensemble', duration: 275, image: 'https://picsum.photos/400/400?random=5' },
        { title: 'Tokyo Nights', artist: 'City Pop', duration: 222, image: 'https://picsum.photos/400/400?random=6' },
        { title: 'Mountain Breeze', artist: 'Ambient Flow', duration: 375, image: 'https://picsum.photos/400/400?random=7' },
        { title: 'Starlight Serenade', artist: 'Piano Dreams', duration: 248, image: 'https://picsum.photos/400/400?random=8' },
        { title: 'Electric Paradise', artist: 'EDM Hits', duration: 208, image: 'https://picsum.photos/400/400?random=9' },
        { title: 'Golden Hour', artist: 'Indie Vibes', duration: 322, image: 'https://picsum.photos/400/400?random=10' }
    ];
    
    let currentSongIndex = 0;
    let isPlaying = false;
    let currentTime = 0;
    let isRepeat = false;
    let isShuffle = false;
    let isMuted = false;
    let previousVolume = 70;
    let animationId;
    let themeIndex = 0;
    
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    function updateSongInfo() {
        const song = songs[currentSongIndex];
        songTitle.textContent = song.title;
        songArtist.textContent = song.artist;
        albumImage.src = song.image;
        durationEl.textContent = formatTime(song.duration);
        currentTime = 0;
        updateProgress();
    }
    
    function updateProgress() {
        const song = songs[currentSongIndex];
        const percentage = (currentTime / song.duration) * 100;
        progressFill.style.width = percentage + '%';
        progressHandle.style.left = percentage + '%';
        currentTimeEl.textContent = formatTime(currentTime);
    }
    
    function play() {
        isPlaying = true;
        playBtn.querySelector('i').className = 'fas fa-pause';
        albumArt.classList.add('playing');
        startProgress();
        startVisualizer();
    }
    
    function pause() {
        isPlaying = false;
        playBtn.querySelector('i').className = 'fas fa-play';
        albumArt.classList.remove('playing');
        stopProgress();
    }
    
    function startProgress() {
        function animate() {
            if (isPlaying) {
                const song = songs[currentSongIndex];
                currentTime += 0.1;
                
                if (currentTime >= song.duration) {
                    if (isRepeat) {
                        currentTime = 0;
                    } else {
                        nextSong();
                        return;
                    }
                }
                
                updateProgress();
                animationId = requestAnimationFrame(animate);
            }
        }
        animate();
    }
    
    function stopProgress() {
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
    }
    
    function nextSong() {
        pause();
        if (isShuffle) {
            currentSongIndex = Math.floor(Math.random() * songs.length);
        } else {
            currentSongIndex = (currentSongIndex + 1) % songs.length;
        }
        updatePlaylistActive();
        updateSongInfo();
        play();
    }
    
    function prevSong() {
        pause();
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
        updatePlaylistActive();
        updateSongInfo();
        play();
    }
    
    function updatePlaylistActive() {
        playlistItems.forEach((item, index) => {
            item.classList.toggle('active', index === currentSongIndex);
        });
    }
    
    playBtn.addEventListener('click', function() {
        if (isPlaying) {
            pause();
        } else {
            play();
        }
    });
    
    albumArt.addEventListener('click', function() {
        if (isPlaying) {
            pause();
        } else {
            play();
        }
    });
    
    nextBtn.addEventListener('click', nextSong);
    prevBtn.addEventListener('click', prevSong);
    
    shuffleBtn.addEventListener('click', function() {
        isShuffle = !isShuffle;
        this.classList.toggle('active');
    });
    
    repeatBtn.addEventListener('click', function() {
        isRepeat = !isRepeat;
        this.classList.toggle('active');
    });
    
    progressBar.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const percentage = (e.clientX - rect.left) / rect.width;
        currentTime = percentage * songs[currentSongIndex].duration;
        updateProgress();
    });
    
    let isDragging = false;
    
    progressHandle.addEventListener('mousedown', function() {
        isDragging = true;
    });
    
    document.addEventListener('mousemove', function(e) {
        if (isDragging) {
            const rect = progressBar.getBoundingClientRect();
            let percentage = (e.clientX - rect.left) / rect.width;
            percentage = Math.max(0, Math.min(1, percentage));
            currentTime = percentage * songs[currentSongIndex].duration;
            updateProgress();
        }
    });
    
    document.addEventListener('mouseup', function() {
        isDragging = false;
    });
    
    volumeSlider.addEventListener('input', function() {
        if (isMuted) {
            isMuted = false;
            muteBtn.classList.remove('muted');
            muteBtn.querySelector('i').className = 'fas fa-volume-up';
        }
    });
    
    muteBtn.addEventListener('click', function() {
        isMuted = !isMuted;
        this.classList.toggle('muted');
        
        if (isMuted) {
            previousVolume = volumeSlider.value;
            volumeSlider.value = 0;
            this.querySelector('i').className = 'fas fa-volume-mute';
        } else {
            volumeSlider.value = previousVolume;
            this.querySelector('i').className = 'fas fa-volume-up';
        }
    });
    
    favoriteBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        const icon = this.querySelector('i');
        if (this.classList.contains('active')) {
            icon.className = 'fas fa-heart';
        } else {
            icon.className = 'far fa-heart';
        }
    });
    
    playlistItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            pause();
            currentSongIndex = index;
            updatePlaylistActive();
            updateSongInfo();
            play();
        });
        
        const favoriteBtn = item.querySelector('.playlist-favorite');
        favoriteBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            const icon = this.querySelector('i');
            if (this.classList.contains('active')) {
                icon.className = 'fas fa-heart';
            } else {
                icon.className = 'far fa-heart';
            }
        });
    });
    
    themeBtn.addEventListener('click', function() {
        themeIndex = (themeIndex + 1) % 3;
        document.body.className = themeIndex === 0 ? '' : `theme-${themeIndex + 1}`;
    });
    
    function startVisualizer() {
        const ctx = visualizer.getContext('2d');
        visualizer.width = visualizer.offsetWidth;
        visualizer.height = visualizer.offsetHeight;
        
        const bars = 32;
        const barWidth = visualizer.width / bars;
        
        function draw() {
            if (!isPlaying) return;
            
            ctx.clearRect(0, 0, visualizer.width, visualizer.height);
            
            for (let i = 0; i < bars; i++) {
                const height = Math.random() * visualizer.height * 0.8;
                const gradient = ctx.createLinearGradient(0, visualizer.height - height, 0, visualizer.height);
                gradient.addColorStop(0, '#667eea');
                gradient.addColorStop(1, '#764ba2');
                
                ctx.fillStyle = gradient;
                ctx.fillRect(
                    i * barWidth + 2,
                    visualizer.height - height,
                    barWidth - 4,
                    height
                );
            }
            
            requestAnimationFrame(draw);
        }
        
        draw();
    }
    
    updateSongInfo();
    updatePlaylistActive();
});
