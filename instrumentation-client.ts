/**
 * PostHog analytics: page views, clicks, page speed, errors and session replay. The project is
 * shared with ProdBeast, so filter by Host to see this site alone.
 *
 * Runs only on the real domain, so local and preview visits are never counted,
 * and loads once the page has, so it never slows the first view.
 */
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

const start = async () => {
  const { default: posthog } = await import("posthog-js");
  posthog.init(token as string, {
    api_host: host,
    defaults: "2026-08-30",
    // Screens are recorded, as on ProdBeast, but never what someone types into the contact form.
    session_recording: { maskAllInputs: true },
  });
};

if (!token || !host) {
  if (process.env.NODE_ENV === "development") {
    const name = token ? "NEXT_PUBLIC_POSTHOG_HOST" : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";
    console.error(
      `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`,
    );
  }
} else if (/(^|\.)yadavnarayan\.in$/.test(window.location.hostname)) {
  const load = () => start().catch(() => {});
  if (document.readyState === "complete") load();
  else window.addEventListener("load", load, { once: true });
}
