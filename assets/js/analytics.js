// Visit and click counts, collected with PostHog. What is collected is described at /privacy/.
// Skipped for anyone whose browser asks not to be tracked, and for local previews.
(() => {
  const optedOut = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  if (optedOut || location.hostname !== 'amans.life') return;
  const script = document.createElement('script');
  script.src = 'https://us-assets.i.posthog.com/static/1/array.js'; // latest 1.x release
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.onload = () => window.posthog.init('phc_Bn6TcmPgccbR4pnCUrxa2dmaPVofHzGdN5b9daeN9S8L', {
    api_host: 'https://us.i.posthog.com',
    defaults: '2026-08-30',
    persistence: 'localStorage', // no cookies
    person_profiles: 'identified_only', // visitors stay anonymous
    capture_heatmaps: true,
    disable_session_recording: true,
    disable_surveys: true,
  });
  document.head.append(script);
})();
