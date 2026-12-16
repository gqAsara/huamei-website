(() => {
  const measurementId = document.currentScript?.dataset.gaId;
  const host = window.location.hostname;
  if (!measurementId || !['huamei.io', 'www.huamei.io'].includes(host)) return;

  const url = new URL(window.location.href);
  const trafficMode = url.searchParams.get('hm_traffic');
  if (trafficMode === 'team' || trafficMode === 'public') {
    const maxAge = trafficMode === 'team' ? 31536000 : 0;
    document.cookie = 'huamei_team=1; Domain=huamei.io; Path=/; Secure; SameSite=Lax; Max-Age=' + maxAge;
    url.searchParams.delete('hm_traffic');
    window.history.replaceState(window.history.state, '', url);
  }
  if (trafficMode === 'team' || document.cookie.split(';').some(cookie => cookie.trim() === 'huamei_team=1')) return;

  window.dataLayer = window.dataLayer || [];
  function tag() { window.dataLayer.push(arguments); }
  tag('js', new Date());
  tag('config', measurementId);

  window.huameiTrackInquiry = (event, entry, context = {}) => {
    tag('event', event, {
      ...context,
      send_to: measurementId,
      page_location: window.location.origin + window.location.pathname,
      form_name: entry,
    });
  };

  const googleTag = document.createElement('script');
  googleTag.async = true;
  googleTag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.append(googleTag);
})();
