window.startFairuzCard = function (key, basePath) {
  const cards = {
    card1: { num:'01', title:'Nassam Alayna El Hawa', subtitle:'Fairuz • نسم علينا الهوى', image:'1.jpg', videoId:'fUbnEfOd9L8' },
    card2: { num:'02', title:'Kifak Inta', subtitle:'Fairuz • كيفك إنت', image:'2.jpg', videoId:'i-AZ29pXd9Y' },
    card3: { num:'03', title:'Saalouny El Naas', subtitle:'Fairuz • سألوني الناس', image:'3.jpg', videoId:'11hywlTbOkw' },
    card4: { num:'04', title:'Konna Netlaka', subtitle:'Fairuz • كنا نتلاقى', image:'4.jpg', videoId:'gHYhVQhYEVI' },
    card5: { num:'05', title:'Ya Ana Ya Ana', subtitle:'Fairuz • يا أنا يا أنا', image:'5.jpg', videoId:'BTICpPmf1yA' },
    card6: { num:'06', title:'Al Bint Al Shalabiya', subtitle:'Fairuz • البنت الشلبية', image:'6.jpg', videoId:'7f-SmC7V6jQ' }
  };
  const data = cards[key];
  if (!data) return;

  const vinyl = document.getElementById('vinyl');
  const ringFill = document.getElementById('ringFill');
  const statusText = document.getElementById('statusText');
  const circumference = 2 * Math.PI * 115;
  let player, isPlaying = false, progressTimer;

  document.title = `${data.title} — Fairuz`;
  document.getElementById('trackBadge').textContent = `FAIRUZ EDITION • TRACK ${data.num}`;
  document.getElementById('title').textContent = data.title;
  document.getElementById('subtitle').textContent = data.subtitle;
  document.getElementById('vinylArt').style.backgroundImage = `url('${basePath}${data.image}')`;
  document.getElementById('bgBlur').style.backgroundImage = `url('${basePath}${data.image}')`;

  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title:data.title, artist:'Fairuz', album:'NFC Vinyl Collection', artwork:[{src:basePath+data.image,sizes:'512x512',type:'image/jpeg'}] });
  }

  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player('ytplayer', {
      height:'200', width:'200', videoId:data.videoId,
      playerVars:{playsinline:1,rel:0,loop:1,playlist:data.videoId},
      events:{onStateChange:onPlayerStateChange}
    });
  };

  function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
      isPlaying = true; vinyl.classList.add('playing'); statusText.textContent = '⏸ Playing • Tap Vinyl to Pause'; startProgress();
    } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
      isPlaying = false; vinyl.classList.remove('playing'); statusText.textContent = '▶ Tap Vinyl to Play'; clearInterval(progressTimer);
    } else if (event.data === YT.PlayerState.BUFFERING) {
      statusText.textContent = '⏳ Loading...';
    }
  }

  function startProgress() {
    clearInterval(progressTimer);
    progressTimer = setInterval(function () {
      if (!player || typeof player.getDuration !== 'function') return;
      const duration = player.getDuration(); const current = player.getCurrentTime();
      if (duration > 0) ringFill.style.strokeDashoffset = circumference - (current / duration) * circumference;
    }, 500);
  }

  function togglePlay() {
    if (!player || typeof player.playVideo !== 'function') return;
    if (navigator.vibrate) navigator.vibrate(15);
    isPlaying ? player.pauseVideo() : player.playVideo();
  }

  document.getElementById('vinylBtn').addEventListener('click', togglePlay);
  statusText.addEventListener('click', togglePlay);
  statusText.addEventListener('keydown', function (event) { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); togglePlay(); } });
};
