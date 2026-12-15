// Chat with the ReadyPlayer agent (the membership manager) right on this page.
//
// The chat itself is app.readyplayer.network/chat.html in a panel. It runs on
// the app origin so the visitor's browser key and session are the same ones the
// member app uses: same site, shared storage, one identity. This file only
// opens and closes the panel; it never touches keys.
(() => {
  const IS_LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const APP = IS_LOCAL ? "http://localhost:5173" : "https://app.readyplayer.network";

  function dock() {
    let d = document.getElementById("rp-chat");
    if (d) return d;
    d = document.createElement("aside");
    d.id = "rp-chat";
    d.className = "chat-dock";
    d.hidden = true;
    d.setAttribute("aria-label", "ReadyPlayer agent chat");
    d.innerHTML =
      '<div class="chat-dock-head">' +
        '<span class="chat-dock-title"><img src="/assets/readyplayer-mark-96.png" width="24" height="24" alt="">' +
        '<span class="zh">ReadyPlayer 会员经理</span><span class="en">ReadyPlayer membership manager</span></span>' +
        '<button type="button" class="chat-dock-x" aria-label="Close">×</button>' +
      "</div>";
    d.querySelector(".chat-dock-x").addEventListener("click", () => { d.hidden = true; });
    document.body.appendChild(d);
    return d;
  }

  function open() {
    const d = dock();
    if (!d.querySelector("iframe")) {
      const root = document.documentElement;
      const lang = root.getAttribute("data-lang") === "en" ? "en" : "zh";
      const theme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const f = document.createElement("iframe");
      f.title = "ReadyPlayer agent chat";
      f.allow = "microphone; camera; autoplay; clipboard-read; clipboard-write; fullscreen";
      f.src = `${APP}/chat.html?lang=${lang}&theme=${theme}`;
      d.appendChild(f);
    }
    d.hidden = false;
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-open-agent-chat]");
    if (!b) return;
    e.preventDefault();
    open();
  });
  if (location.hash === "#chat") document.addEventListener("DOMContentLoaded", open);
})();
