// Runs in YouTube Music's MAIN world. Only publish bounded metadata and playback snapshots;
// extension APIs, provider requests, lyric rendering and media ticks stay isolated.
(() => {
  const read = (player, method) => {
    try { return typeof player?.[method] === 'function' ? player[method]() : null; }
    catch { return null; }
  };
  const text = value => typeof value === 'string' ? value.trim().slice(0, 1000) : '';
  // Gapless playback can keep multiple songs on one HTMLMediaElement timeline.
  // The player API translates that timeline into the current song's position.
  document.addEventListener('ytmal:request-player-clock', () => {
    const player = document.querySelector('#movie_player');
    const videoId = text(read(player, 'getVideoData')?.video_id);
    const currentTime = read(player, 'getCurrentTime');
    if (!/^[\w-]{11}$/.test(videoId) || !Number.isFinite(currentTime) || currentTime < 0) return;
    const duration = read(player, 'getDuration');
    const playbackRate = read(player, 'getPlaybackRate');
    document.dispatchEvent(new CustomEvent('ytmal:player-clock', {detail: JSON.stringify({
      videoId,
      currentTime,
      duration: Number.isFinite(duration) && duration > 0 ? duration : 0,
      isPlaying: read(player, 'getPlayerState') === 1,
      playbackRate: Number.isFinite(playbackRate) && playbackRate > 0 ? playbackRate : 1,
      canSeek: typeof player?.seekTo === 'function',
    })}));
  });
  document.addEventListener('ytmal:seek-player', event => {
    if (typeof event.detail !== 'string' || event.detail.length > 200) return;
    try {
      const {videoId, seconds} = JSON.parse(event.detail);
      const player = document.querySelector('#movie_player');
      if (!/^[\w-]{11}$/.test(videoId) || videoId !== read(player, 'getVideoData')?.video_id ||
          !Number.isFinite(seconds) || seconds < 0 || typeof player?.seekTo !== 'function') return;
      player.seekTo(seconds, true);
    } catch { /* Ignore malformed requests or an unready player. */ }
  });
  document.addEventListener('ytmal:request-player-metadata', () => {
    const player = document.querySelector('#movie_player');
    const data = read(player, 'getVideoData') || {};
    const details = read(player, 'getPlayerResponse')?.videoDetails || {};
    const videoId = text(data.video_id || details.videoId);
    if (!/^[\w-]{11}$/.test(videoId)) return;
    // Never merge details belonging to a different video during navigation.
    const matchingDetails = details.videoId === videoId ? details : {};
    const duration = Number(matchingDetails.lengthSeconds) || Number(read(player, 'getDuration')) || 0;
    document.dispatchEvent(new CustomEvent('ytmal:player-metadata', {detail: JSON.stringify({
      videoId,
      title: text(data.title || matchingDetails.title),
      artist: text(data.author || matchingDetails.author),
      duration: Number.isFinite(duration) && duration > 0 ? duration : 0,
    })}));
  });
})();
