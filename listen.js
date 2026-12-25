function fullSentence(s, repeat = true) {
  const info = sentences[s];
  if (!info) return jp(s);
  const [kana, fr, id, author, via] = info;
  const label =
    id === undefined
      ? ""
      : id === 0
        ? "Traduction automatique" + (author ? " via l’anglais" : "")
        : via
          ? "Traduction via l’anglais"
          : "Traduction Tatoeba";
  const link = (id, label) =>
    '<a target="_blank" rel="noopener noreferrer" href="https://tatoeba.org/fr/sentences/show/' +
    Number(id) +
    '">' +
    esc(label) +
    "</a>";
  return `<div class="trio">${repeat ? '<div class="origin">' + jp(esc(s)) + "</div>" : ""}<div lang="ja" class="kanaLine">${esc(kana)}</div><div class="french">${esc(fr)}</div>${label ? `<div class="credit">${label}${id ? " · " + link(id, author || "Tatoeba") : author ? " · " + link(author, "source") : ""}${via ? " · " + link(via, "EN") : ""}</div>` : ""}</div>`;
}
const audioCache = new Map();
let ctx,
  live = null,
  batch = 0;
function packFor(n) {
  if (audioCache.has(n)) return audioCache.get(n);
  let p = fetch("voix/" + n + ".mp3")
    .then((res) => {
      if (!res.ok) throw Error("audio");
      return res.arrayBuffer();
    })
    .catch((e) => {
      audioCache.delete(n);
      throw e;
    });
  audioCache.set(n, p);
  if (audioCache.size > 7) audioCache.delete(audioCache.keys().next().value);
  return p;
}
// Un bouton « data-quiet » garde son contenu : seul son style indique la lecture.
function setLabel(v, html) {
  if (v.button.dataset.quiet === undefined) v.button.innerHTML = html;
  else v.button.classList.toggle("playing", html !== v.label);
}
function silence() {
  batch++;
  if (!live) return;
  const v = live;
  live = null;
  if (v.source) {
    try {
      v.source.stop();
    } catch {}
  }
  if (v.tts) window.speechSynthesis?.cancel();
  setLabel(v, v.label);
  v.button.removeAttribute("aria-busy");
}
function fallback(s, v) {
  if (live !== v) return;
  const end = () => {
    if (v === live) silence();
  };
  const fail = () => {
    if (v !== live) return;
    end();
    if (v.button.dataset.quiet !== undefined) {
      v.button.classList.add("noSound");
      return;
    }
    let msg = document.createElement("div");
    msg.className = "playError";
    msg.setAttribute("role", "alert");
    msg.textContent =
      "Audio indisponible. Vérifie ta connexion, puis réessaie.";
    v.button.parentNode.after(msg);
  };
  try {
    const voices = speechSynthesis.getVoices(),
      voice = voices.find((x) => x.lang.startsWith("ja"));
    if (!voice && voices.length) return fail();
    const utter = new SpeechSynthesisUtterance(s);
    utter.lang = "ja-JP";
    utter.rate = 0.88;
    if (voice) utter.voice = voice;
    utter.onend = end;
    utter.onerror = fail;
    v.tts = utter;
    setLabel(v, icon(10) + " Arrêter");
    speechSynthesis.speak(utter);
  } catch {
    fail();
  }
}
async function speak(s, button) {
  button = button || document.activeElement;
  let stop = live?.button === button;
  silence();
  if (stop) return;
  document.querySelectorAll(".playError").forEach((el) => el.remove());
  const v = (live = { button, label: button.innerHTML, seq: batch });
  setLabel(v, icon(10) + " Chargement…");
  button.setAttribute("aria-busy", "true");
  try {
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback";
    } catch {}
    if (!ctx || ctx.state === "closed")
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    let resumed = ctx.resume();
    const [n, begin, len] = tracks[s];
    const load = async () => {
      let [buf] = await Promise.all([packFor(n), resumed]);
      return await ctx.decodeAudioData(buf.slice(begin, begin + len));
    };
    const clip = await Promise.race([
      load(),
      new Promise((_, reject) =>
        setTimeout(() => reject(Error("timeout")), 8500),
      ),
    ]);
    if (v !== live) return;
    if (ctx.state !== "running") throw Error("paused");
    let src = (v.source = ctx.createBufferSource());
    src.buffer = clip;
    src.connect(ctx.destination);
    src.onended = () => {
      if (v === live) silence();
    };
    setLabel(v, icon(10) + " Arrêter");
    button.removeAttribute("aria-busy");
    src.start();
  } catch {
    fallback(s, v);
  }
}
document.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest("button");
    if (b && !b.getAttribute("onclick")?.includes("speak(")) silence();
  },
  true,
);
window.addEventListener("pagehide", silence);
