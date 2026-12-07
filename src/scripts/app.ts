/* Interações do site. Sem framework: cada bloco cuida de um comportamento. */

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const KEY = "ud-system";

/* Um único ciclo por frame atende todos os comportamentos ligados ao scroll. */
const scrollTasks = new Set<() => void>();
let scrollFrame = 0;
function flushScrollTasks() {
  scrollFrame = 0;
  scrollTasks.forEach((task) => task());
}
function requestScrollFrame() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(flushScrollTasks);
}
function addScrollTask(task: () => void) {
  if (!scrollTasks.size) addEventListener("scroll", requestScrollFrame, { passive: true });
  scrollTasks.add(task);
  task();
}

type System = { theme: string; accent: string; density: string; font: string; radius: number };
const DEFAULTS: System = { theme: "dark", accent: "violeta", density: "regular", font: "serif", radius: 10 };

/* ---------- Sistema: estado, painel e leituras ao vivo ---------- */

function readSystem(): System {
  // painel desligado: ignora o que estiver salvo e usa o padrão do site
  if (!document.getElementById("sistema")) return { ...DEFAULTS };
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return { ...DEFAULTS };
  }
}

let system = readSystem();

function toHex(color: string): string {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return color;
  ctx.fillStyle = color;
  return ctx.fillStyle;
}

function applySystem(save = true) {
  root.dataset.theme = system.theme;
  root.dataset.accent = system.accent;
  root.dataset.density = system.density;
  root.dataset.font = system.font;
  root.style.setProperty("--radius", `${system.radius}px`);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", system.theme === "dark" ? "#0b0a0d" : "#f4f2f8");
  if (save) {
    try {
      localStorage.setItem(KEY, JSON.stringify(system));
    } catch {
      /* armazenamento indisponível: o painel continua funcionando na sessão */
    }
  }
  syncPanel();
  syncReadouts();
  document.dispatchEvent(new CustomEvent("system:change"));
}

function syncPanel() {
  const panel = document.getElementById("sistema");
  if (!panel) return;
  for (const name of ["theme", "accent", "density", "font", "radius"] as const) {
    const value = String(system[name]);
    panel.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`).forEach((i) => (i.checked = i.value === value));
  }
}

function syncReadouts() {
  const cs = getComputedStyle(root);
  document.querySelectorAll<HTMLElement>("[data-read-color]").forEach((el) => {
    el.textContent = toHex(cs.getPropertyValue(`--${el.dataset.readColor}`).trim());
  });
  const fontName = system.font === "sans" ? "Instrument Sans · 600" : "Instrument Serif · 400";
  document.querySelectorAll<HTMLElement>('[data-read="font"]').forEach((el) => (el.textContent = fontName));
  document.querySelectorAll<HTMLElement>('[data-read="radius"]').forEach((el) => (el.textContent = `${system.radius}px`));
  syncSpec();
}

/** Anotação de medidas sob o título do hero, sempre com os valores reais */
function syncSpec() {
  const spec = document.querySelector<HTMLElement>("[data-spec]");
  const target = document.querySelector<HTMLElement>("[data-spec-target]");
  if (!spec || !target) return;
  const cs = getComputedStyle(target);
  const size = parseFloat(cs.fontSize);
  const lh = parseFloat(cs.lineHeight) / size;
  spec.textContent = `display/hero  ${system.font === "sans" ? "Instrument Sans" : "Instrument Serif"}  ${Math.round(size)}px / ${lh.toFixed(2)}`;
}

function initPanel() {
  const panel = document.getElementById("sistema") as (HTMLElement & { hidePopover?: () => void }) | null;
  if (!panel) return;

  panel.addEventListener("input", (e) => {
    const input = e.target as HTMLInputElement;
    if (input.name === "inspect") return setInspect(input.checked);
    if (input.name === "radius") system = { ...system, radius: Number(input.value) };
    else if (input.name in system) system = { ...system, [input.name]: input.value };
    applySystem();
  });

  panel.querySelector("[data-reset]")?.addEventListener("click", () => {
    system = { ...DEFAULTS };
    applySystem();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.matches(":popover-open")) {
      panel.hidePopover?.();
      document.querySelector<HTMLElement>('[popovertarget="sistema"]')?.focus();
    }
  });

  panel.addEventListener("toggle", (e) => {
    if ((e as ToggleEvent).newState === "open") panel.querySelector<HTMLElement>("input:checked, input")?.focus({ preventScroll: true });
  });
}

/* ---------- Modo inspeção ---------- */

let inspecting = false;
function setInspect(on: boolean) {
  inspecting = on;
  root.dataset.inspect = String(on);
  if (!on) document.querySelector<HTMLElement>(".inspect-tag")?.setAttribute("data-on", "false");
}

function initInspect() {
  const tag = document.querySelector<HTMLElement>(".inspect-tag");
  if (!tag) return;
  document.addEventListener("pointermove", (e) => {
    if (!inspecting) return;
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-token]");
    if (!el) return tag.setAttribute("data-on", "false");
    const cs = getComputedStyle(el);
    const size = parseFloat(cs.fontSize);
    const lh = parseFloat(cs.lineHeight);
    const lines = [el.dataset.token ?? "", `${Math.round(size)}px / ${Number.isFinite(lh) ? (lh / size).toFixed(2) : "normal"}`];
    const r = parseFloat(cs.borderTopLeftRadius);
    if (r > 0) lines.push(`radius ${Math.round(r)}px`);
    tag.textContent = lines.join("\n");
    const x = Math.min(e.clientX + 14, innerWidth - tag.offsetWidth - 8);
    const y = Math.min(e.clientY + 18, innerHeight - tag.offsetHeight - 8);
    tag.style.transform = `translate(${x}px, ${y}px)`;
    tag.setAttribute("data-on", "true");
  });
}

/* ---------- Cabeçalho e menu ---------- */

function initHeader() {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return;
  // enquanto o header está sobre o hero preto, ele troca para as cores do escuro
  // e sobre o footer invertido, troca para as cores dele
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  const footer = document.querySelector<HTMLElement>("[data-footer]");
  let headerHeight = 0;
  let heroEnd = -1;
  let current = "";
  const measure = () => {
    headerHeight = header.offsetHeight;
    if (hero) {
      const r = hero.getBoundingClientRect();
      heroEnd = r.top + scrollY + r.height;
    }
    requestScrollFrame();
  };
  const update = () => {
    header.toggleAttribute("data-scrolled", scrollY > 48);
    // posição do footer lida a cada rolagem: o trilho fixo das telas e imagens
    // tardias mudam a altura da página depois da primeira medida
    const footerTop = footer && !("compact" in footer.dataset) ? footer.getBoundingClientRect().top : Infinity;
    const next = hero && scrollY + headerHeight < heroEnd
      ? "hero"
      : headerHeight / 2 > footerTop
          ? "footer"
          : "";
    if (next === current) return;
    current = next;
    if (next) header.dataset.over = next;
    else delete header.dataset.over;
  };
  addScrollTask(update);
  addEventListener("resize", measure, { passive: true });
  addEventListener("load", measure, { once: true });
  document.addEventListener("system:change", measure);
  measure();

  const btn = header.querySelector<HTMLButtonElement>("[data-menu]");
  const nav = header.querySelector<HTMLElement>(".nav");
  const pageContent = document.querySelectorAll<HTMLElement>("main, footer, [data-to-top]");
  let lockedScrollY = 0;

  const lockPage = (locked: boolean) => {
    if (locked) {
      lockedScrollY = scrollY;
      root.classList.add("menu-open");
      document.body.style.top = `-${lockedScrollY}px`;
      pageContent.forEach((el) => (el.inert = true));
      return;
    }
    root.classList.remove("menu-open");
    document.body.style.removeProperty("top");
    pageContent.forEach((el) => (el.inert = false));
    scrollTo(0, lockedScrollY);
  };

  const setOpen = (open: boolean) => {
    const wasOpen = header.dataset.open === "true";
    if (open === wasOpen) return;
    if (open) header.dataset.open = "true";
    else delete header.dataset.open;
    btn?.setAttribute("aria-expanded", String(open));
    lockPage(open);
    if (open) requestAnimationFrame(() => nav?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true }));
  };
  btn?.addEventListener("click", () => setOpen(header.dataset.open !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.dataset.open === "true") {
      setOpen(false);
      btn?.focus();
      return;
    }
    if (e.key === "Tab" && header.dataset.open === "true") {
      const focusable = Array.from(header.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(
        (el) => el.getClientRects().length > 0,
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  header.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  nav?.addEventListener("click", (e) => {
    if (e.target === nav) setOpen(false);
  });
  matchMedia("(min-width: 48rem)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}

/* ---------- Copiar e-mail ---------- */

function initCopy() {
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
    const label = btn.textContent ?? "";
    let timer = 0;
    btn.setAttribute("aria-live", "polite");
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy ?? "";
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = btn.dataset.copied ?? label;
      } catch {
        /* sem permissão de área de transferência: mostra o endereço para copiar à mão */
        btn.textContent = value;
      }
      clearTimeout(timer);
      timer = window.setTimeout(() => (btn.textContent = label), 2200);
    });
  });
}

/* ---------- Relógio de Vila Velha ---------- */

function initClock() {
  const els = document.querySelectorAll<HTMLElement>("[data-clock]");
  if (!els.length) return;
  const tick = () =>
    els.forEach((el) => {
      el.textContent = new Intl.DateTimeFormat(el.dataset.locale, { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date());
    });
  tick();
  setInterval(tick, 30_000);
}

/* ---------- Hero ---------- */

function initHero() {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;
  const typed = hero.querySelector<HTMLElement>("[data-typewriter]");
  const ready = () => requestAnimationFrame(() => (hero.dataset.ready = "true"));
  // espera a fonte do título para a entrada não "pular" de largura
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))]).then(() => {
    if (typed && !reduced.matches) {
      const word = typed.dataset.typewriter ?? typed.textContent ?? "";
      const wrap = typed.closest<HTMLElement>(".hero__typed") ?? typed;
      const finalWidth = wrap.getBoundingClientRect().width;
      wrap.style.display = "inline-block";
      wrap.style.minWidth = `${finalWidth}px`;
      typed.textContent = "";
      hero.dataset.typing = "true";

      window.setTimeout(() => {
        let index = 0;
        const typeNext = () => {
          index += 1;
          typed.textContent = word.slice(0, index);
          if (index < word.length) return window.setTimeout(typeNext, 82);

          delete hero.dataset.typing;
          hero.dataset.typed = "true";
          wrap.style.minWidth = "";
          syncSpec();
        };
        typeNext();
      }, 520);
    }
    ready();
    syncSpec();
  });
}

/* ---------- Camada de movimento ---------- */

function initDesktopHeroScroll() {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;
  const photo = hero.querySelector<HTMLElement>("[data-hero-photo]");
  const block = hero.querySelector<HTMLElement>("[data-hero-block]");
  let heroTop = 0;
  let heroHeight = 1;
  let previous = -1;
  const measure = () => {
    const r = hero.getBoundingClientRect();
    heroTop = r.top + scrollY;
    heroHeight = r.height;
    requestScrollFrame();
  };
  const update = () => {
    const progress = Math.min(1, Math.max(0, (scrollY - heroTop) / heroHeight));
    if (Math.abs(progress - previous) < 0.002) return;
    previous = progress;
    if (photo) photo.style.setProperty("--hero-scroll-y", `${progress * innerHeight * 0.06}px`);
    if (block) {
      block.style.setProperty("--hero-scroll-y", `${progress * innerHeight * -0.08}px`);
      block.style.opacity = String(1 - progress * 0.78);
    }
  };

  addScrollTask(update);
  addEventListener("resize", measure, { passive: true });
  measure();
}

async function initScroll() {
  if (reduced.matches) return;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const { startLightMotion } = await import("./light-motion");
  startLightMotion({ finePointer: fine, addScrollTask, requestScrollFrame });
  if (!fine) return; // toque recebe só entradas pontuais; sem animações ligadas ao frame

  const pinRail = !!document.querySelector("[data-rail]") && fine && innerWidth >= 960;
  initDesktopHeroScroll();
  if (pinRail) {
    const { startRailMotion } = await import("./rail");
    startRailMotion();
  }
}

/* ---------- Footer que inverte, botão de topo e setas desenhadas ---------- */

function initScrollUi() {
  const footer = document.querySelector<HTMLElement>("[data-footer]");
  const toTop = document.querySelector<HTMLElement>("[data-to-top]");
  let footerFlipped = false;
  let topVisible = false;
  const measure = () => {
    requestScrollFrame();
  };
  const update = () => {
    const footerTop = footer && !("compact" in footer.dataset) ? footer.getBoundingClientRect().top : Infinity;
    const nextFlip = innerHeight * 0.6 > footerTop;
    if (footer && nextFlip !== footerFlipped) {
      footerFlipped = nextFlip;
      footer.dataset.flip = String(nextFlip);
    }
    const nextTop = scrollY > innerHeight * 0.9;
    if (toTop && nextTop !== topVisible) {
      topVisible = nextTop;
      toTop.dataset.on = String(nextTop);
    }
  };
  addScrollTask(update);
  addEventListener("resize", measure, { passive: true });
  addEventListener("load", measure, { once: true });
  measure();

  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target as HTMLElement).dataset.drawn = "true";
        io.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -15% 0px" },
  );
  document.querySelectorAll(".scribble").forEach((el) => io.observe(el));

  const udlabsCard = document.querySelector<HTMLElement>("[data-udlabs-card]");
  if (udlabsCard) {
    const cardObserver = new IntersectionObserver(([entry]) => (udlabsCard.dataset.active = String(entry.isIntersecting)));
    cardObserver.observe(udlabsCard);
  }

  const marquee = document.querySelector<HTMLElement>("[data-marquee]");
  if (marquee) {
    const marqueeObserver = new IntersectionObserver(
      ([entry]) => (marquee.dataset.active = String(entry.isIntersecting)),
      { rootMargin: "20% 0px" },
    );
    marqueeObserver.observe(marquee);
  }
}

/* ---------- Início ---------- */

applySystem(false);
initPanel();
initInspect();
initHeader();
initCopy();
initClock();
initHero();
initScrollUi();
initScroll();
addEventListener("resize", syncSpec, { passive: true });
