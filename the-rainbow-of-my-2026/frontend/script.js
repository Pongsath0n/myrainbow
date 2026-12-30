function countdown(target, now) {
  const remaining = Math.ceil((target - now) / 1000);
  if (remaining <= 0) return "Happy New Year!";
  const days = Math.floor(remaining / 86400);
  const hours = Math.floor(remaining / 3600) % 24;
  const minutes = Math.floor(remaining / 60) % 60;
  const pad = value => String(value).padStart(2, "0");
  return `${days}d  ${pad(hours)}h  ${pad(minutes)}m  ${pad(remaining % 60)}s`;
}

function addLights(section) {
  const dust = document.createElement("div");
  dust.className = "dust";
  dust.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 26; i++) {
    const dot = document.createElement("i");
    dot.style.left = Math.random() * 100 + "%";
    dot.style.top = Math.random() * 100 + "%";
    dot.style.animationDelay = -6 * Math.random() + "s";
    dust.append(dot);
  }
  section.append(dust);
}

function addFireworks(sky) {
  for (const [x, y, delay] of [[16, 26, 0], [82, 15, 2], [90, 61, 3.6]]) {
    for (let i = 0; i < 42; i++) {
      const dot = document.createElement("i");
      const angle = 2 * Math.PI * i / 42;
      const radius = 9 + Math.random() * 10;
      dot.style.left = x + "%";
      dot.style.top = y + "%";
      dot.style.setProperty("--dx", Math.cos(angle) * radius + "vmin");
      dot.style.setProperty("--dy", Math.sin(angle) * radius + 3 + "vmin");
      dot.style.animationDelay = delay - 5 + "s";
      sky.append(dot);
    }
  }
}

function setupAudio(root, signal) {
  const control = root.querySelector(".music");
  const song = root.querySelector("audio");
  song.volume = 0.4;
  function update() {
    control.setAttribute("aria-pressed", String(!song.paused));
    control.setAttribute("aria-label", song.paused ? "เปิดเพลง" : "หยุดเพลง");
  }
  song.addEventListener("play", update, { signal });
  song.addEventListener("pause", update, { signal });
  song.addEventListener("error", () => { control.hidden = true; }, { signal });
  async function start() {
    if (!song.paused) return true;
    try {
      await song.play();
      return true;
    } catch {
      // Mobile browsers may reject audible autoplay until the first gesture.
      update();
      return false;
    }
  }
  function startFromGesture(event) {
    if (event.target.closest(".music")) return;
    void start();
  }
  root.addEventListener("pointerdown", startFromGesture, { signal, capture: true });
  root.addEventListener("keydown", startFromGesture, { signal, capture: true });
  control.addEventListener("click", async () => {
    if (!song.paused) {
      song.pause();
      return;
    }
    await start();
  }, { signal });
  void start();
}

export default function render({ parentElement }) {
  const root = parentElement.querySelector("#rainbow-story");
  const main = root.querySelector("main");
  const progress = root.querySelector(".progress i");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const { signal } = events;
  const envelope = main.querySelector("details");
  const clock = main.querySelector("time");
  const target = Date.parse(clock.dateTime);
  let timer;
  function tick() {
    const now = Date.now();
    clock.textContent = countdown(target, now);
    if (now < target) timer = setTimeout(tick, 1000 - now % 1000);
  }
  tick();

  function visit(destination, smooth = true) {
    const top = destination.getBoundingClientRect().top - main.getBoundingClientRect().top;
    destination.focus({ preventScroll: true });
    main.scrollBy({
      top: top - (destination.tagName === "ARTICLE" ? 40 : 0),
      behavior: smooth && !motion.matches ? "smooth" : "auto",
    });
  }

  main.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
      visit(button.closest("section").nextElementSibling);
    }, { signal });
  });
  envelope.addEventListener("toggle", () => {
    if (envelope.open) visit(envelope.querySelector("article"));
  }, { signal });
  main.querySelector(".replay").addEventListener("click", () => {
    envelope.open = false;
    main.querySelectorAll(".arrived").forEach(scene => scene.classList.remove("arrived"));
    visit(main.firstElementChild, false);
  }, { signal });

  const opening = main.firstElementChild;
  const sky = opening.querySelector(".sky");
  let frame;
  function redraw() {
    frame = null;
    const limit = Math.max(1, main.scrollHeight - main.clientHeight);
    const ratio = Math.max(0, Math.min(1, main.scrollTop / limit));
    progress.style.transform = `scaleX(${ratio})`;
    if (main.scrollTop <= opening.offsetHeight) {
      const shift = motion.matches ? 0 : main.scrollTop * 0.12;
      sky.style.setProperty("--drift", shift + "px");
    }
  }
  function queueRedraw() {
    if (!frame) frame = requestAnimationFrame(redraw);
  }
  main.addEventListener("scroll", queueRedraw, { passive: true, signal });
  window.addEventListener("resize", queueRedraw, { signal });
  envelope.addEventListener("toggle", queueRedraw, { signal });
  redraw();
  setupAudio(root, signal);

  let observer;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const visible = entry.isIntersecting;
        entry.target.classList.toggle("in-view", visible);
        if (visible) entry.target.classList.add("arrived");
      }
    }, { root: main, rootMargin: "-10% 0px" });
    main.querySelectorAll("section").forEach(section => observer.observe(section));
  }
  if (!motion.matches && !main.querySelector(".dust")) {
    main.querySelectorAll(".cover, .caps, .mail").forEach(addLights);
    addFireworks(main.querySelector(".fireworks"));
  }
  return () => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    events.abort();
    observer?.disconnect();
  };
}
