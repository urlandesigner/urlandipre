/* Google Analytics 4 com consentimento (Consent Mode v2).
   Começa tudo negado; a medição só liga quando a pessoa aceita no aviso.
   A escolha fica no localStorage ("ud-consent"). Não roda em localhost. */

type Choice = "granted" | "denied";
const KEY = "ud-consent";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function saved(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function applyConsent(choice: Choice) {
  window.gtag("consent", "update", { analytics_storage: choice });
}

export function startAnalytics(id: string) {
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const banner = document.querySelector<HTMLElement>("[data-consent]");
  if (local || !id) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  const before = saved();
  window.gtag("consent", "default", {
    analytics_storage: before ?? "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(tag);

  if (banner && !before) {
    banner.hidden = false;
    banner.querySelectorAll<HTMLButtonElement>("[data-consent-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const choice = btn.dataset.consentChoice === "granted" ? "granted" : "denied";
        try {
          localStorage.setItem(KEY, choice);
        } catch {}
        applyConsent(choice);
        banner.hidden = true;
      });
    });
  }

  // eventos que interessam a quem contrata (as visitas de página já vêm sozinhas)
  const send = (name: string, params: Record<string, string>) => window.gtag("event", name, params);
  document.addEventListener("click", (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>("a[href], button[data-copy]");
    if (!el) return;
    if (el instanceof HTMLButtonElement) return send("email_copiado", { local: location.pathname });
    const href = el.getAttribute("href") ?? "";
    if (href.startsWith("mailto:")) return send("contato_email", { local: location.pathname });
    if (href.includes("wa.me")) return send("contato_whatsapp", { local: location.pathname });
    if (/^\/(en\/)?(compropay|xbox-all-access)$/.test(href)) return send("case_aberto", { case: href.replace(/^\/en/, "").slice(1), local: location.pathname });
    if (el.classList.contains("lang-switch")) return send("idioma_trocado", { para: href.startsWith("/en") ? "en" : "pt" });
  });
}
