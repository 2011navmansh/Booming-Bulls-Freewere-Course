(function () {
  'use strict';

  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('dragstart', e => {
    if (e.target.tagName === 'IMG') e.preventDefault();
  });

  var DURATION = 18 * 60 + 33; // 18:33
  var current = 0, speed = 1, playing = false, timerMinutes = 30, timerLeft = 0;

  var stage = document.getElementById('stage');
  var video = document.getElementById('video');
  var loader = document.getElementById('loader');
  var playBtn = document.getElementById('playBtn');
  var muteBtn = document.getElementById('muteBtn');
  var timeEl = document.getElementById('time');
  var fill = document.getElementById('progressFill');
  var progress = document.getElementById('progress');
  var sheet = document.getElementById('settingsSheet');
  var speedLabel = document.getElementById('speedLabel');
  var timerValue = document.getElementById('timerValue');
  var timerState = document.getElementById('timerState');
  var idleOverlay = document.getElementById('idleOverlay');
  var idleOverlayBg = document.getElementById('idleOverlayBg');

  /* resume playback from the last position (cookie, valid 30 days) */
  var COOKIE = 'bb_video_' + (location.pathname.split('/').pop().replace(/\.html?$/, '') || 'video');
  var restored = false, lastSaved = 0;
  function readSavedTime() {
    var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + COOKIE + '=(\\d+(?:\\.\\d+)?)'));
    return m ? parseFloat(m[1]) : 0;
  }
  function saveTime(t) {
    if (!restored || !isFinite(t)) return;
    document.cookie = COOKIE + '=' + Math.floor(t) + '; path=/; max-age=' + (30 * 24 * 60 * 60) + '; SameSite=Lax';
  }

  function fmt(s) {
    s = Math.max(0, Math.floor(s));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = String(s % 60).padStart(2, '0');
    return h > 0 ? h + ':' + String(m).padStart(2, '0') + ':' + sec : m + ':' + sec;
  }
  var showEndsAt = false;
  function clockTime(d) {
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  function render() {
    var label = fmt(current) + ' / ' + fmt(DURATION);
    if (showEndsAt) {
      var ends = new Date(Date.now() + Math.max(0, DURATION - current) * 1000);
      label += ' \u2022 Ends at ' + clockTime(ends);
    }
    timeEl.textContent = label;
    fill.style.width = (current / DURATION * 100) + '%';
  }
  timeEl.addEventListener('click', function (e) {
    e.stopPropagation();
    showEndsAt = !showEndsAt;
    render();
  });

  /* loader stays until the video is actually ready (min 1.5s) */
  var minElapsed = false, canPlay = false, loaderDone = false;
  function maybeHideLoader() {
    if (minElapsed && canPlay && !loaderDone) {
      loaderDone = true;
      loader.classList.add('gone');
      stage.classList.add('ready');
    }
  }
  setTimeout(function () { minElapsed = true; maybeHideLoader(); }, 1500);
  function videoReady() { canPlay = true; maybeHideLoader(); }
  video.addEventListener('canplay', videoReady);
  video.addEventListener('loadeddata', videoReady);
  setTimeout(function () {
    if (!loaderDone) { loaderDone = true; loader.classList.add('gone'); stage.classList.add('ready'); }
  }, 10000);

  video.addEventListener('loadedmetadata', function () {
    if (isFinite(video.duration) && video.duration > 0) DURATION = Math.round(video.duration);
    var saved = readSavedTime();
    if (saved > 1 && saved < DURATION - 5) {
      try { video.currentTime = saved; current = saved; } catch (e) {}
    }
    lastSaved = saved;
    restored = true;
    render();
  });
  video.addEventListener('timeupdate', function () {
    if (!dragging) { current = video.currentTime; render(); }
    if (restored && video.currentTime - lastSaved >= 2) {
      lastSaved = video.currentTime;
      saveTime(video.currentTime);
    }
  });
  video.addEventListener('play', function () { playing = true; playBtn.classList.add('playing'); showUI(); });
  video.addEventListener('pause', function () { playing = false; playBtn.classList.remove('playing'); showUI(); saveTime(video.currentTime); });
  video.addEventListener('ended', function () { playing = false; playBtn.classList.remove('playing'); showUI(); saveTime(0); });
  window.addEventListener('pagehide', function () { saveTime(video.currentTime); });
  window.addEventListener('beforeunload', function () { saveTime(video.currentTime); });

  var ticker = setInterval(function () {
    if (timerLeft > 0 && playing) {
      timerLeft -= 1;
      if (timerLeft <= 0) { video.pause(); timerLeft = 0; timerState.textContent = 'Off'; }
    }
  }, 1000);

  var uiTimer = null, idleTimer = null;

  function armIdleOverlay() {
    idleOverlay.classList.remove('show');
    idleOverlayBg.classList.remove('show');
    clearTimeout(idleTimer);
    if (!playing) {
      idleTimer = setTimeout(function () {
        if (!playing && !dragging) {
          idleOverlay.classList.add('show');
          idleOverlayBg.classList.add('show');
        }
      }, 1500);
    }
  }

  function showUI() {
    document.body.classList.remove('ui-hidden');
    clearTimeout(uiTimer);
    if (playing) {
      uiTimer = setTimeout(function () {
        if (playing) document.body.classList.add('ui-hidden');
      }, 1500);
    }
    armIdleOverlay();
  }

  function setPlaying(on) {
    if (on) video.play().catch(function () {});
    else video.pause();
    showUI();
  }
  playBtn.addEventListener('click', function () { setPlaying(!playing); });

  /* click anywhere on the video surface acts as play / pause */
  stage.addEventListener('mousemove', showUI);
  stage.addEventListener('click', function (e) {
    if (dragging) return;
    if (e.target.closest('.player, .sheet, .title-block h1, .notes-btn, .back')) return;
    showUI();
    setPlaying(!playing);
  });
  document.getElementById('back10').addEventListener('click', function () { video.currentTime = Math.max(0, video.currentTime - 10); });
  document.getElementById('fwd10').addEventListener('click', function () { video.currentTime = Math.min(DURATION, video.currentTime + 10); });
  muteBtn.addEventListener('click', function () {
    video.muted = !video.muted;
    muteBtn.classList.toggle('muted', video.muted);
  });
  var tip = document.getElementById('progressTip');
  var dragging = false;

  function paintSeek(clientX) {
    var r = progress.getBoundingClientRect();
    var x = Math.max(0, Math.min(r.width, clientX - r.left));
    var t = (x / r.width) * DURATION;
    current = t;
    fill.style.width = (x / r.width * 100) + '%';
    tip.style.left = x + 'px';
    tip.textContent = fmt(t);
    return t;
  }
  progress.addEventListener('pointerdown', function (e) {
    e.stopPropagation();
    dragging = true;
    progress.classList.add('dragging');
    showUI();
    paintSeek(e.clientX);
    if (progress.setPointerCapture) { try { progress.setPointerCapture(e.pointerId); } catch (err) {} }
  });
  window.addEventListener('pointermove', function (e) {
    if (dragging) paintSeek(e.clientX);
    else {
      var r = progress.getBoundingClientRect();
      var x = Math.max(0, Math.min(r.width, e.clientX - r.left));
      tip.style.left = x + 'px';
      tip.textContent = fmt((x / r.width) * DURATION);
    }
  }, { passive: true });
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    progress.classList.remove('dragging');
    video.currentTime = current;
    render();
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  document.getElementById('fullBtn').addEventListener('click', function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else stage.requestFullscreen && stage.requestFullscreen();
  });

  /* liquid-glass episode selector */
  var epPanel = document.getElementById('epPanel');
  var epRow = document.getElementById('epRow');
  document.getElementById('queueBtn').addEventListener('click', function (e) {
    e.stopPropagation();
    showUI();
    sheet.classList.remove('open');
    epPanel.classList.toggle('open');
    if (checkEpRow) checkEpRow();
  });
  epPanel.addEventListener('click', function (e) { e.stopPropagation(); });
  var epPrev = document.getElementById('epPrev'), epNext = document.getElementById('epNext');
  function updateArrows() {
    epPrev.style.opacity = epRow.scrollLeft <= 2 ? '0.65' : '1';
    epNext.style.opacity = epRow.scrollLeft + epRow.clientWidth >= epRow.scrollWidth - 2 ? '0.65' : '1';
  }
  epRow.addEventListener('scroll', updateArrows, { passive: true });
  updateArrows();
  epPrev.addEventListener('click', function () { epRow.scrollBy({ left: -140, behavior: 'smooth' }); });
  epNext.addEventListener('click', function () { epRow.scrollBy({ left: 140, behavior: 'smooth' }); });
  document.addEventListener('click', function () { epPanel.classList.remove('open'); });

  /* settings pages */
  function page(name) {
    sheet.querySelectorAll('.sheet__page').forEach(function (p) { p.hidden = p.dataset.page !== name; });
  }
  document.getElementById('settingsBtn').addEventListener('click', function (e) {
    e.stopPropagation();
    sheet.classList.toggle('open');
    if (sheet.classList.contains('open')) page('main');
  });
  sheet.addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('click', function () { sheet.classList.remove('open'); });
  sheet.querySelectorAll('[data-back]').forEach(function (b) {
    b.addEventListener('click', function () { page('main'); });
  });

  if (!sheet.querySelector('.speed-opt[data-speed="0.25"]')) {
    var firstSpeedOpt = sheet.querySelector('.speed-opt[data-speed="0.5"]');
    if (firstSpeedOpt) {
      var slowOpt = document.createElement('button');
      slowOpt.className = 'speed-opt';
      slowOpt.dataset.speed = '0.25';
      slowOpt.textContent = '0.25x';
      firstSpeedOpt.parentNode.insertBefore(slowOpt, firstSpeedOpt);
    }
  }
  document.getElementById('speedRow').addEventListener('click', function () { page('speed'); });
  document.getElementById('sleepRow').addEventListener('click', function () { page('sleep'); });
  sheet.querySelectorAll('.speed-opt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      speed = parseFloat(btn.dataset.speed);
      video.playbackRate = speed;
      speedLabel.textContent = btn.dataset.speed + 'x';
      sheet.querySelectorAll('.speed-opt').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      page('main');
    });
  });

  function showTimer() {
    timerValue.textContent = timerMinutes;
    timerState.textContent = timerMinutes > 0 ? timerMinutes + ' min' : 'Off';
  }
  document.getElementById('minus').addEventListener('click', function () { timerMinutes = Math.max(0, timerMinutes - 5); showTimer(); });
  document.getElementById('plus').addEventListener('click', function () { timerMinutes = Math.min(240, timerMinutes + 5); showTimer(); });
  document.getElementById('endToggle').addEventListener('change', function () {
    timerMinutes = this.checked ? 0 : 30;
    showTimer();
  });
  /* start the timer when a value is chosen and player is used */
  document.getElementById('sleepRow').addEventListener('click', function () {
    timerLeft = timerMinutes * 60;
  });

  /* title → course details modal */
  var modal = document.getElementById('detailModal');
  function openModal() { document.body.classList.remove('ui-hidden'); modal.classList.add('open'); if (checkDetailRow) checkDetailRow(); }
  function closeModal() { modal.classList.remove('open'); }
  document.getElementById('titleBlock').addEventListener('click', function (e) { if (e.target.closest('h1')) openModal(); });
  document.getElementById('titleBlock').addEventListener('keydown', function (e) {
    if (e.target.closest('.notes-btn')) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
  });
  document.getElementById('detailClose').addEventListener('click', closeModal);
  document.querySelector('.resume').addEventListener('click', function () {
    closeModal();
    setPlaying(true);
  });
  document.querySelector('.detail-season input').addEventListener('input', function () {
    var q = this.value.trim().toLowerCase();
    document.querySelectorAll('.detail-ep').forEach(function (card) {
      card.style.display = card.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
    if (checkDetailRow) checkDetailRow();
  });
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  /* disable the browser's native video menu everywhere; keep only our glass menu */
  var ctxMenu = document.getElementById('ctxMenu');
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    if (stage.contains(e.target) && !e.target.closest('.sheet, .modal, .about-modal, .detail-modal')) {
      ctxMenu.style.left = Math.min(e.clientX, innerWidth - 200) + 'px';
      ctxMenu.style.top = Math.min(e.clientY, innerHeight - 80) + 'px';
      ctxMenu.classList.add('open');
    } else {
      ctxMenu.classList.remove('open');
    }
  }, true);
  video.addEventListener('dragstart', function (e) { e.preventDefault(); });
  ctxMenu.addEventListener('click', function (e) { e.stopPropagation(); });
  var aboutModal = document.getElementById('aboutModal');
  function closeAbout() { aboutModal.classList.remove('open'); }
  document.getElementById('ctxAbout').addEventListener('click', function () {
    ctxMenu.classList.remove('open');
    aboutModal.classList.add('open');
  });
  document.getElementById('aboutClose').addEventListener('click', closeAbout);
  aboutModal.addEventListener('click', function (e) { if (e.target === aboutModal) closeAbout(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAbout(); });
  document.addEventListener('click', function () { ctxMenu.classList.remove('open'); });

  /* keyboard: space = play/pause, arrows = 5s skip, F = fullscreen, Esc = exit fullscreen */
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && ((t.tagName || '').toLowerCase() === 'input' || (t.tagName || '').toLowerCase() === 'textarea' || t.isContentEditable)) return;
    if (e.key === 'Escape' && document.fullscreenElement) {
      document.exitFullscreen();
      return;
    }
    if (modal.classList.contains('open') || aboutModal.classList.contains('open')) return;
    if (e.code === 'Space' || e.key === ' ') {
      e.preventDefault();
      setPlaying(!playing);
    } else if (e.key && e.key.toLowerCase() === 'f') {
      e.preventDefault();
      if (document.fullscreenElement) document.exitFullscreen();
      else if (stage.requestFullscreen) stage.requestFullscreen();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      video.currentTime = Math.max(0, video.currentTime - 5);
      showUI();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      video.currentTime = Math.min(DURATION, video.currentTime + 5);
      showUI();
    }
  });

  function armReveal(row) {
    if (!row) return function () {};
    row.classList.add('reveal-armed');
    function check() {
      var r = row.getBoundingClientRect();
      Array.prototype.forEach.call(row.children, function (card) {
        if (card.classList.contains('in-view')) return;
        var c = card.getBoundingClientRect();
        if (c.right > r.left + 4 && c.left < r.right - 4) card.classList.add('in-view');
      });
    }
    row.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    return check;
  }
  var checkEpRow = armReveal(document.getElementById('epRow'));
  var checkDetailRow = armReveal(document.querySelector('.detail-eps'));
  checkEpRow();

  var prefetchUrls = [];
  var prefetchSeen = {};
  function addPrefetchUrl(url) {
    if (url && !prefetchSeen[url]) { prefetchSeen[url] = 1; prefetchUrls.push(url); }
  }
  document.querySelectorAll('.ep-card__thumb, .detail-ep__thumb').forEach(function (el) {
    var m = (el.style.backgroundImage || '').match(/url\(["']?([^"')]+)["']?\)/);
    if (m) addPrefetchUrl(m[1]);
  });
  document.querySelectorAll('.idle-overlay__title, .detail-modal__hero-title').forEach(function (img) {
    addPrefetchUrl(img.getAttribute('src'));
  });
  var prefetchHeld = [], prefetchQueue = prefetchUrls.slice(), prefetchActive = 0;
  function pumpPrefetch() {
    while (prefetchActive < 6 && prefetchQueue.length) {
      var url = prefetchQueue.shift();
      var img = new Image();
      img.decoding = 'async';
      prefetchHeld.push(img);
      prefetchActive++;
      img.onload = img.onerror = function () { prefetchActive--; pumpPrefetch(); };
      img.src = url;
    }
  }
  pumpPrefetch();

  render();
  armIdleOverlay();
})();
