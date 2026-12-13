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
