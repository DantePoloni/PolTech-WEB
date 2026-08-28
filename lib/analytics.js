export function trackPageview(path) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('config', 'G-98SSF2ZCC1', {
    page_path: path,
  });
}