/* Movimento dedicado ao único efeito que precisa de pin e scrub: o trilho de
   telas dos cases. Nenhuma outra página carrega GSAP/ScrollTrigger. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function startRailMotion() {
  ScrollTrigger.config({ ignoreMobileResize: true });

  document.querySelectorAll<HTMLElement>("[data-rail-section]").forEach((section) => {
    const rail = section.querySelector<HTMLElement>("[data-rail]");
    if (!rail) return;

    rail.dataset.pinned = "true";
    rail.removeAttribute("data-lenis-prevent");
    rail.removeAttribute("tabindex");
    section.querySelector("[data-rail-hint]")?.setAttribute("hidden", "");
    const bar = section.querySelector<HTMLElement>("[data-rail-progress]");
    const distance = () => Math.max(0, rail.scrollWidth - document.documentElement.clientWidth);

    gsap.to(rail, {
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

  document.documentElement.dataset.motion = "ready";
  const refresh = () => ScrollTrigger.refresh();
  document.fonts.ready.then(refresh);
  addEventListener("load", refresh, { once: true });
}
