/* Movimento leve: entradas pontuais e poucos efeitos contínuos, todos sem GSAP. */

type MotionOptions = {
  finePointer: boolean;
  addScrollTask: (task: () => void) => void;
  requestScrollFrame: () => void;
};

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

function playReveal(el: HTMLElement, index = 0, axis: "x" | "y" = "y") {
  if (el.dataset.motionSeen === "true") return;
  el.dataset.motionSeen = "true";
  const distance = axis === "x" ? "translate3d(1.5rem, 0, 0)" : "translate3d(0, 1.5rem, 0)";
  el.animate(
    [
      { opacity: 0, transform: distance },
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
    ],
    { duration: 680, delay: Math.min(index * 55, 330), easing: EASE, fill: "none" },
  );
}

function initReveals() {
  const observed = new Set<Element>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const group = el.dataset.motionGroup === "true";
        if (group) {
          [...el.children]
            .filter((child) => !child.classList.contains("flow__line"))
            .forEach((child, index) => playReveal(child as HTMLElement, index));
        } else {
          playReveal(el, 0, el.dataset.motionAxis === "x" ? "x" : "y");
        }
        observer.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
  );

  const watch = (el: Element | null, group = false, axis?: "x") => {
    if (!el || observed.has(el)) return;
    observed.add(el);
    const node = el as HTMLElement;
    if (group) node.dataset.motionGroup = "true";
    if (axis) node.dataset.motionAxis = axis;
    observer.observe(node);
  };

  document
    .querySelectorAll("main :is(.page-head > .display, .case-head > .h1, .section-head > .h2, .work__title, .about .h1, .contact .h1), .footer__big")
    .forEach((el) => watch(el));

  document
    .querySelectorAll(":is(.jobs, .edu, .ct__list, .timeline, .flow__steps, .ab-marks, .decisions, .checks, .case-facts, .grow__facts, .footer__links)")
    .forEach((el) => watch(el, true));

  document.querySelectorAll<HTMLElement>("[data-case-card]").forEach((card) => {
    watch(card.querySelector(".case-card__body"), true);
    watch(card.querySelector(".case-card__media"), false, "x");
  });

  document
    .querySelectorAll("main :is(.page-head > .lede, .case-head > .lede, .case-cover, .about__photo, .ct__photo, .case-block > .prose)")
    .forEach((el) => watch(el));
}

function initPointerDepth() {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  const photo = hero?.querySelector<HTMLElement>("[data-hero-photo]");
  const title = hero?.querySelector<HTMLElement>(".hero__block");
  if (!hero || !photo || !title) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frame = 0;

  const render = () => {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    photo.style.setProperty("--hero-pointer-x", `${currentX * -18}px`);
    photo.style.setProperty("--hero-pointer-y", `${currentY * -10}px`);
    title.style.setProperty("--hero-pointer-x", `${currentX * 12}px`);
    if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) frame = requestAnimationFrame(render);
    else frame = 0;
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    targetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    targetY = (event.clientY - bounds.top) / bounds.height - 0.5;
    request();
  });
  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    request();
  });
}

function initCursorBadge() {
  const badge = document.querySelector<HTMLElement>(".cursor-badge");
  const label = badge?.querySelector<HTMLElement>("[data-cursor-text]");
  const targets = document.querySelectorAll<HTMLElement>("[data-cursor], [data-chip], .next-case");
  if (!badge || !label || !targets.length) return;

  const fallback = label.textContent ?? "";
  let targetX = -100;
  let targetY = -100;
  let currentX = -100;
  let currentY = -100;
  let frame = 0;
  const render = () => {
    currentX += (targetX - currentX) * 0.24;
    currentY += (targetY - currentY) * 0.24;
    badge.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) frame = requestAnimationFrame(render);
    else frame = 0;
  };
  addEventListener(
    "pointermove",
    (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!frame) frame = requestAnimationFrame(render);
    },
    { passive: true },
  );
  targets.forEach((target) => {
    target.addEventListener("pointerenter", () => {
      label.textContent = target.dataset.chip ?? fallback;
      badge.dataset.on = "true";
    });
    target.addEventListener("pointerleave", () => (badge.dataset.on = "false"));
  });
}

function initScrollMoments(addScrollTask: MotionOptions["addScrollTask"], requestScrollFrame: MotionOptions["requestScrollFrame"]) {
  const grow = document.querySelector<HTMLElement>("[data-grow-card]");
  const marquee = document.querySelector<HTMLElement>("[data-marquee]");
  const marqueeZoom = marquee?.querySelector<HTMLElement>("[data-marquee-zoom]");
  const flow = document.querySelector<HTMLElement>("[data-flow]");
  const flowFill = flow?.querySelector<HTMLElement>("[data-flow-fill]");
  const steps = flow ? [...flow.querySelectorAll<HTMLElement>(".flow__step")] : [];

  let growTop = 0;
  let growSpan = 1;
  let growScale = 1;
  let marqueeTop = 0;
  let marqueeSpan = 1;
  let flowTop = 0;
  let flowSpan = 1;

  const measure = () => {
    if (grow) {
      const r = grow.getBoundingClientRect();
      growTop = r.top + scrollY;
      growSpan = innerHeight * 0.82;
      growScale = Math.min(innerWidth / Math.max(grow.offsetWidth, 1), 1.12);
    }
    if (marquee && marqueeZoom) {
      const r = marquee.getBoundingClientRect();
      marqueeTop = r.top + scrollY - innerHeight;
      marqueeSpan = r.height + innerHeight;
    }
    if (flow && flowFill) {
      const r = flow.getBoundingClientRect();
      flowTop = r.top + scrollY - innerHeight * 0.6;
      flowSpan = Math.max(r.height, 1);
    }
    requestScrollFrame();
  };

  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  let previousGrow = -1;
  let previousMarquee = -1;
  let previousFlow = -1;
  addScrollTask(() => {
    if (grow) {
      const progress = clamp((scrollY + innerHeight - growTop) / growSpan);
      if (Math.abs(progress - previousGrow) > 0.002) {
        previousGrow = progress;
        const scale = 0.9 + (growScale - 0.9) * progress;
        grow.style.transform = `translate3d(0, 0, 0) scale(${scale})`;
      }
    }
    if (marqueeZoom) {
      const progress = clamp((scrollY - marqueeTop) / marqueeSpan);
      if (Math.abs(progress - previousMarquee) > 0.002) {
        previousMarquee = progress;
        marqueeZoom.style.transform = `translate3d(0, 0, 0) scale(${0.84 + progress * 0.32})`;
      }
    }
    if (flow && flowFill) {
      const progress = clamp((scrollY - flowTop) / flowSpan);
      if (Math.abs(progress - previousFlow) > 0.002) {
        previousFlow = progress;
        flow.style.setProperty("--fill", String(progress));
      }
    }
  });

  if (steps.length) {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => ((entry.target as HTMLElement).dataset.active = String(entry.isIntersecting))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.forEach((step) => observer.observe(step));
  }

  addEventListener("resize", measure, { passive: true });
  document.fonts.ready.then(measure);
  measure();
}

export function startLightMotion({ finePointer, addScrollTask, requestScrollFrame }: MotionOptions) {
  initReveals();
  if (!finePointer) return;
  initPointerDepth();
  initCursorBadge();
  initScrollMoments(addScrollTask, requestScrollFrame);
}
