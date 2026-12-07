// Builds the game grid from hub/games.js. The launcher (TEKTON GAMES.bat) serves each game on its own port,
// so a game can only open while the launcher window is running.
(function () {
  const config = window.TEKTON_GAMES;
  const grid = document.getElementById("grid");
  const notice = document.getElementById("notice");
  const dialog = document.getElementById("info");
  const cards = [];

  // Local = started by the TEKTON GAMES launcher (each game on its own port on this computer).
  // Online = the hub published on the web, where each game has its own web address.
  const LOCAL = location.protocol === "file:" ||
    (["127.0.0.1", "localhost"].includes(location.hostname) && Number(location.port) === config.hubPort);
  document.body.classList.add(LOCAL ? "local" : "online");

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  function showNotice(html) { notice.innerHTML = html; notice.hidden = false; }

  function launch(entry) {
    if (entry.online === false) {
      showNotice(`<strong>${entry.game.title} is not running.</strong> Start the games with <b>TEKTON GAMES.bat</b> ` +
        `(or the TEKTON GAMES shortcut on your desktop) and keep its window open while you play.`);
      if (dialog.open) dialog.close();
      window.scrollTo({ top: 0, behavior: "smooth" });
      check(entry); // maybe it was started in the meantime
      return;
    }
    window.open(entry.url, `tekton-${entry.game.id}`);
  }

  // ---------- Game cards ----------
  for (const game of config.games) {
    const entry = { game, url: LOCAL ? `http://127.0.0.1:${game.port}${game.entry}` : game.web, online: null };

    const card = el("article", "game");
    card.style.setProperty("--accent", game.accent);

    const open = el("button", "game-open");
    open.type = "button";
    open.setAttribute("aria-label", `Play ${game.title}`);
    const img = el("img"); img.src = game.icon; img.alt = "";
    open.append(img, el("span", "name", game.title), el("span", "tag", game.tagline));
    open.addEventListener("click", () => launch(entry));

    const actions = el("div", "actions");
    const play = el("button", "play", "PLAY");
    play.type = "button";
    play.setAttribute("aria-label", `Play ${game.title}`);
    play.addEventListener("click", () => launch(entry));
    const info = el("button", "info-btn", "i");
    info.type = "button";
    info.title = `About ${game.title}`;
    info.setAttribute("aria-label", `About ${game.title}`);
    info.addEventListener("click", () => openInfo(entry));
    actions.append(play, info);

    card.append(open, actions);
    grid.appendChild(card);
    entry.card = card;
    entry.play = play;
    cards.push(entry);
  }

  // ---------- Info window ----------
  function openInfo(entry) {
    const g = entry.game;
    dialog.style.setProperty("--accent", g.accent);
    dialog.innerHTML = "";

    const close = el("button", "info-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    close.addEventListener("click", () => dialog.close());

    // Header
    const head = el("header", "info-head");
    const icon = el("img", "info-icon"); icon.src = g.icon; icon.alt = "";
    const titles = el("div");
    titles.append(el("h2", null, g.title), el("p", "info-motto", g.motto));
    const meta = el("div", "info-meta");
    for (const m of [g.players, g.genre]) if (m) meta.append(el("span", "chip", m));
    titles.append(meta);
    head.append(icon, titles);

    // Screenshots: one large picture + thumbnails
    const gallery = el("section", "gallery");
    const main = el("figure", "shot-main");
    const mainImg = el("img");
    const caption = el("figcaption");
    main.append(mainImg, caption);
    const thumbs = el("div", "thumbs");
    const show = (i) => {
      mainImg.src = g.shots[i].src;
      mainImg.alt = g.shots[i].caption;
      caption.textContent = g.shots[i].caption;
      [...thumbs.children].forEach((t, j) => t.classList.toggle("active", i === j));
    };
    g.shots.forEach((s, i) => {
      const t = el("button", "thumb");
      t.type = "button";
      t.setAttribute("aria-label", s.caption);
      const ti = el("img"); ti.src = s.src; ti.alt = ""; ti.loading = "lazy";
      t.append(ti);
      t.addEventListener("click", () => show(i));
      thumbs.append(t);
    });
    mainImg.addEventListener("click", () => main.classList.toggle("zoom"));
    gallery.append(main, thumbs);
    if (g.shots.length) show(0);

    // Story, how to play, highlights
    const story = el("section", "story");
    story.append(el("h3", null, "The story"));
    for (const p of g.story) story.append(el("p", null, p));

    const about = el("section", "about");
    about.append(el("h3", null, "How it plays"), el("p", null, g.about));
    const list = el("ul", "highlights");
    for (const h of g.highlights) list.append(el("li", null, h));
    about.append(list);

    const foot = el("footer", "info-foot");
    const playNow = el("button", "play big", "PLAY NOW");
    playNow.type = "button";
    playNow.addEventListener("click", () => { dialog.close(); launch(entry); });
    foot.append(playNow);

    const body = el("div", "info-body");
    body.append(gallery, el("div", "info-text"));
    body.lastChild.append(story, about);

    dialog.append(close, head, body, foot);
    dialog.showModal();
    playNow.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }

  // Click outside the window closes it.
  dialog.addEventListener("click", (e) => {
    const r = dialog.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) dialog.close();
  });

  // ---------- Is each game running? ----------
  async function check(entry) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2500);
    try {
      await fetch(entry.url, { mode: "no-cors", cache: "no-store", signal: ctrl.signal });
      entry.online = true;
    } catch {
      entry.online = false;
    } finally {
      clearTimeout(timer);
    }
    entry.card.classList.toggle("offline", !entry.online);
    entry.play.textContent = entry.online ? "PLAY" : "NOT RUNNING";
    return entry.online;
  }

  async function checkAll() {
    const results = await Promise.all(cards.map(check));
    if (results.every(Boolean)) notice.hidden = true;
    else if (results.every((ok) => !ok)) {
      showNotice("<strong>The games are not running.</strong> Double-click <b>TEKTON GAMES.bat</b> in the TEKTON GAMES folder " +
        "(or the TEKTON GAMES shortcut on your desktop). Keep its window open while you play; this page updates by itself.");
    }
  }

  if (LOCAL) {
    checkAll();
    setInterval(checkAll, 4000);
  }
})();
