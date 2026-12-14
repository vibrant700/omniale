for (const tablist of document.querySelectorAll("[data-tabs]")) {
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

  function select(activeTab) {
    for (const tab of tabs) {
      const selected = tab === activeTab;
      const panel = document.getElementById(tab.getAttribute("aria-controls"));

      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panel.hidden = !selected;

      if (!selected) {
        for (const video of panel.querySelectorAll("video")) {
          video.pause();
        }
      }
    }
  }

  tablist.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) {
      select(tab);
    }
  });

  tablist.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(event.target);
    if (index < 0) {
      return;
    }

    let next;
    switch (event.key) {
      case "ArrowLeft":
        next = (index - 1 + tabs.length) % tabs.length;
        break;
      case "ArrowRight":
        next = (index + 1) % tabs.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    select(tabs[next]);
    tabs[next].focus();
  });
}

for (const bar of document.querySelectorAll("[data-sync-pair]")) {
  const ids = (bar.getAttribute("data-sync-pair") || "").split(",").map((s) => s.trim()).filter(Boolean);
  const videos = ids.map((id) => document.getElementById(id)).filter(Boolean);
  if (videos.length < 2) continue;

  const toggleBtn = bar.querySelector("[data-sync-toggle]");
  const restartBtn = bar.querySelector("[data-sync-restart]");
  const audioBtns = Array.from(bar.querySelectorAll("[data-sync-audio]"));
  let audioIndex = 0;
  let syncing = false;

  function applyAudio() {
    videos.forEach((v, i) => {
      v.muted = i !== audioIndex;
    });
    audioBtns.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.getAttribute("data-sync-audio")) === audioIndex);
    });
  }

  function updateToggleLabel() {
    if (!toggleBtn) return;
    const playing = videos.some((v) => !v.paused && !v.ended);
    toggleBtn.textContent = playing ? "⏸ 同步暂停" : "▶ 同步播放";
  }

  function syncPlay(targetTime) {
    applyAudio();
    syncing = true;
    const t = typeof targetTime === "number" ? targetTime : videos[0].currentTime;
    for (const v of videos) {
      if (Math.abs(v.currentTime - t) > 0.04) v.currentTime = t;
    }
    Promise.all(videos.map((v) => v.play().catch(() => {}))).finally(() => {
      syncing = false;
      updateToggleLabel();
    });
  }

  function syncPause() {
    for (const v of videos) v.pause();
    updateToggleLabel();
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (videos.some((v) => !v.paused && !v.ended)) syncPause();
      else syncPlay();
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => syncPlay(0));
  }

  for (const jumpBtn of bar.querySelectorAll("[data-sync-jump]")) {
    jumpBtn.addEventListener("click", () => {
      const t = Number(jumpBtn.getAttribute("data-sync-jump"));
      if (Number.isFinite(t)) syncPlay(t);
    });
  }

  for (const btn of audioBtns) {
    btn.addEventListener("click", () => {
      audioIndex = Number(btn.getAttribute("data-sync-audio")) || 0;
      applyAudio();
    });
  }

  videos.forEach((v, idx) => {
    v.addEventListener("seeked", () => {
      if (syncing) return;
      syncing = true;
      const t = v.currentTime;
      videos.forEach((other, j) => {
        if (j !== idx && Math.abs(other.currentTime - t) > 0.08) other.currentTime = t;
      });
      setTimeout(() => { syncing = false; }, 60);
    });
    v.addEventListener("play", updateToggleLabel);
    v.addEventListener("pause", updateToggleLabel);
    v.addEventListener("ended", updateToggleLabel);
  });

  applyAudio();
}
