/* Camada de movimento: só carrega quando a pessoa não pediu movimento reduzido. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const EASE = "power4.out";
const root = document.documentElement;

export function startMotion(opts: { pinRail: boolean; finePointer: boolean }) {
  ScrollTrigger.config({ ignoreMobileResize: true });

  heroScroll();

  /* Em telas de toque, o hero é a única animação ligada continuamente ao
     scroll. O restante permanece visível e funcional sem trabalho por frame. */
  if (opts.finePointer) {
    headings();
    staggers();
    fades();
    grow();
    sysGrow();
    marqueeZoom();
    parallax();
    flowLine();
    cursorBadge();
  }
  if (opts.pinRail) rail();

  root.dataset.motion = "ready";
  const refresh = () => ScrollTrigger.refresh();
  document.fonts.ready.then(refresh);
  addEventListener("load", refresh, { once: true });
  document.addEventListener("system:change", refresh);
}

/* Títulos: cada linha sobe de dentro de uma máscara */
function headings() {
  const els = document.querySelectorAll<HTMLElement>(
    "main :is(.display, .h1, .h2, .grow__statement, .work__title):not(.hero__title, .specimen__display), .footer :is(.h1, .footer__big)",
  );
  els.forEach((el) => {
    if (el.querySelector("a") || el.closest(".next-case")) {
      gsap.from(el, { y: 32, autoAlpha: 0, duration: 0.9, ease: EASE, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      return;
    }
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { autoAlpha: 1 });
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 1,
          ease: EASE,
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onComplete: () => self.revert(),
        });
      },
    });
  });
}

/* Listas e grades: os itens entram em sequência */
function staggers() {
  const groups = document.querySelectorAll<HTMLElement>(
    ":is(.jobs, .edu, .ct__list, .timeline, .flow__steps, .ab-marks, .edu2__list, .decisions, .tokens, .checks, .shots, .case-facts, .swatches, .spaces, .grow__facts, .worklist, .footer__links)",
  );
  groups.forEach((group) => {
    if (group.closest(".tokens") && !group.classList.contains("tokens")) return; // animados junto com .tokens
    gsap.from(group.children, {
      y: 28,
      autoAlpha: 0,
      duration: 0.8,
      ease: EASE,
      stagger: 0.07,
      clearProps: "transform,opacity,visibility",
      scrollTrigger: { trigger: group, start: "top 88%", once: true },
    });
  });

  // barras de espaço crescem a partir do zero
  const bars = document.querySelectorAll<HTMLElement>(".spaces i");
  if (bars.length) {
    gsap.from(bars, {
      scaleX: 0,
      transformOrigin: "0 50%",
      duration: 0.9,
      ease: EASE,
      stagger: 0.08,
      clearProps: "transform",
      scrollTrigger: { trigger: bars[0].closest(".tokens"), start: "top 80%", once: true },
    });
  }
}

/* Blocos de texto e mídia soltos */
function fades() {
  const els = document.querySelectorAll<HTMLElement>(
    "main :is(.page-head > .lede, .case-head > :is(.crumb, .lede), .section-head > p, .case-block > .prose, .case-block > div > .prose, .cut > p, .case-note, .case-card__body > :not(.h2), .sys__head > .prose, .about .prose > *, .about__photo, .ab-name, .ab-photo, .ct__text > .lede, .ct__photo, .ab-story__text p, .contact > *, .case-cover, .next-case > span:first-child)",
  );
  els.forEach((el) => {
    gsap.from(el, {
      y: 24,
      autoAlpha: 0,
      duration: 0.9,
      ease: EASE,
      clearProps: "transform,opacity,visibility",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  });
}

/* Hero em profundidade: estrelas, retrato, texto e presença colaborativa
   percorrem distâncias diferentes durante o mesmo trecho de scroll. */
function heroScroll() {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;
  const stars = hero.querySelector<HTMLElement>("[data-hero-stars]");
  const photoLayer = hero.querySelector<HTMLElement>("[data-hero-photo]");
  const block = hero.querySelector<HTMLElement>("[data-hero-block]");
  const title = hero.querySelector<HTMLElement>(".hero__title");
  const cursor = hero.querySelector<HTMLElement>(".hero__cursor");
  const depth = gsap.timeline({
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
  });
  if (stars) depth.to(stars, { yPercent: -3, ease: "none" }, 0);
  if (photoLayer) depth.to(photoLayer, { yPercent: 8, ease: "none" }, 0);
  if (block) depth.to(block, { yPercent: -15, opacity: 0.2, ease: "none" }, 0);

  if (!matchMedia("(hover: hover) and (pointer: fine)").matches || !photoLayer || !title) return;
  const px = gsap.quickTo(photoLayer, "x", { duration: 0.9, ease: "power3.out" });
  const py = gsap.quickTo(photoLayer, "y", { duration: 0.9, ease: "power3.out" });
  const tx = gsap.quickTo(title, "x", { duration: 0.9, ease: "power3.out" });
  const cx = cursor ? gsap.quickTo(cursor, "x", { duration: 0.75, ease: "power3.out" }) : null;
  const cy = cursor ? gsap.quickTo(cursor, "y", { duration: 0.75, ease: "power3.out" }) : null;

  hero.addEventListener("pointermove", (e) => {
    const bounds = hero.getBoundingClientRect();
    const nx = (e.clientX - bounds.left) / bounds.width - 0.5;
    const ny = (e.clientY - bounds.top) / bounds.height - 0.5;
    px(nx * -26);
    py(ny * -14);
    tx(nx * 18);
    cx?.(nx * 34);
    cy?.(ny * 24);
  });

  hero.addEventListener("pointerleave", () => {
    px(0);
    py(0);
    tx(0);
    cx?.(0);
    cy?.(0);
  });
}

/* Bloco "sobre": cresce com o scroll até encostar nas bordas da tela */
function grow() {
  const card = document.querySelector<HTMLElement>("[data-grow-card]");
  if (!card) return;
  const full = () => innerWidth / card.offsetWidth;
  gsap.fromTo(
    card,
    { scale: 0.86, borderRadius: () => getComputedStyle(card).borderTopLeftRadius },
    {
      scale: () => full(),
      borderRadius: 0,
      ease: "none",
      scrollTrigger: { trigger: card, start: "top bottom", end: "top 18%", scrub: true, invalidateOnRefresh: true },
    },
  );
}

/* Seção Sistema: o cartão cresce de leve ao entrar */
function sysGrow() {
  const sys = document.querySelector<HTMLElement>(".sys");
  if (!sys) return;
  gsap.fromTo(sys, { scale: 0.9 }, { scale: 1, ease: "none", scrollTrigger: { trigger: sys, start: "top bottom", end: "top 35%", scrub: true } });
}

/* Faixa "Vamos conversar": cresce de pequena a enorme com o scroll */
function marqueeZoom() {
  const zoom = document.querySelector<HTMLElement>("[data-marquee-zoom]");
  if (!zoom) return;
  gsap.fromTo(
    zoom,
    { scale: 0.6 },
    { scale: 1.6, ease: "none", scrollTrigger: { trigger: zoom.closest("[data-marquee]"), start: "top bottom", end: "bottom top", scrub: true } },
  );
}

/* Imagens grandes deslizam dentro da moldura */
function parallax() {
  document.querySelectorAll<HTMLElement>(".case-card__media img, .case-cover img").forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -2.5, scale: 1.06 },
      { yPercent: 2.5, scale: 1.06, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });
}

/* Trilho de telas: preso na vertical, anda na horizontal */
function rail() {
  document.querySelectorAll<HTMLElement>("[data-rail-section]").forEach((section) => {
    const railEl = section.querySelector<HTMLElement>("[data-rail]");
    if (!railEl) return;

    railEl.dataset.pinned = "true";
    railEl.removeAttribute("data-lenis-prevent");
    railEl.removeAttribute("tabindex");
    section.querySelector("[data-rail-hint]")?.setAttribute("hidden", "");
    const bar = section.querySelector<HTMLElement>("[data-rail-progress]");

    const distance = () => Math.max(0, railEl.scrollWidth - innerWidth);
    gsap.to(railEl, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: () => `top top+=${document.querySelector<HTMLElement>("[data-header]")?.offsetHeight ?? 96}`,
        end: () => `+=${distance()}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
      },
    });
  });
}

/* Como trabalho: a linha preenche com o scroll e cada passo acende ao ser alcançado */
function flowLine() {
  const list = document.querySelector<HTMLElement>("[data-flow]");
  const fill = list?.querySelector<HTMLElement>("[data-flow-fill]");
  if (!list || !fill) return;
  list.style.setProperty("--fill", "0");
  const steps = [...list.querySelectorAll<HTMLElement>(".flow__step")];
  ScrollTrigger.create({
    trigger: list,
    start: "top 60%",
    end: "bottom 60%",
    scrub: true,
    onUpdate: (self) => list.style.setProperty("--fill", String(self.progress)),
  });
  steps.forEach((step) =>
    ScrollTrigger.create({
      trigger: step,
      start: "top 60%",
      onEnter: () => (step.dataset.active = "true"),
      onLeaveBack: () => (step.dataset.active = "false"),
    }),
  );
}

/* Chip que segue o cursor sobre os cases e a faixa de contato */
function cursorBadge() {
  const badge = document.querySelector<HTMLElement>(".cursor-badge");
  const label = badge?.querySelector<HTMLElement>("[data-cursor-text]");
  const targets = document.querySelectorAll<HTMLElement>("[data-cursor], [data-chip], .next-case");
  if (!badge || !label || !targets.length) return;
  const fallback = label.textContent ?? "";
  const x = gsap.quickTo(badge, "x", { duration: 0.35, ease: "power3.out" });
  const y = gsap.quickTo(badge, "y", { duration: 0.35, ease: "power3.out" });
  addEventListener("pointermove", (e) => { x(e.clientX); y(e.clientY); }, { passive: true });
  targets.forEach((t) => {
    t.addEventListener("pointerenter", () => {
      label.textContent = t.dataset.chip ?? fallback;
      badge.dataset.on = "true";
    });
    t.addEventListener("pointerleave", () => (badge.dataset.on = "false"));
  });
}
