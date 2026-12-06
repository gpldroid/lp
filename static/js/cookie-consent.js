/* Lixus Products — privacy preference controls */
(() => {
  const KEY = 'lixus_cookie_consent_v1';
  const panel = document.getElementById('cookie-consent');
  const trigger = document.getElementById('cookie-settings-trigger');
  if (!panel || !trigger) return;

  const details = document.getElementById('cookie-details');
  const analytics = document.getElementById('cookie-analytics');
  const marketing = document.getElementById('cookie-marketing');
  const accept = panel.querySelector('[data-cookie-accept]');
  const reject = panel.querySelector('[data-cookie-reject]');
  const customize = panel.querySelector('[data-cookie-customize]');
  const save = panel.querySelector('[data-cookie-save]');
  const close = panel.querySelector('[data-cookie-close]');

  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || 'null');
      return value && value.version === 1 ? value : null;
    } catch (_) { return null; }
  };
  const write = (choices) => {
    const record = {
      version: 1,
      necessary: true,
      analytics: Boolean(choices.analytics),
      marketing: Boolean(choices.marketing),
      updatedAt: new Date().toISOString()
    };
    try { localStorage.setItem(KEY, JSON.stringify(record)); } catch (_) {}
    document.dispatchEvent(new CustomEvent('lixus:consent-updated', { detail: record }));
    panel.hidden = true;
    trigger.hidden = false;
  };
  const open = () => {
    const current = read();
    analytics.checked = Boolean(current && current.analytics);
    marketing.checked = Boolean(current && current.marketing);
    details.hidden = true;
    accept.hidden = false;
    reject.hidden = false;
    customize.hidden = false;
    save.hidden = true;
    panel.hidden = false;
    trigger.hidden = true;
  };

  accept.addEventListener('click', () => write({ analytics: true, marketing: true }));
  reject.addEventListener('click', () => write({ analytics: false, marketing: false }));
  customize.addEventListener('click', () => {
    details.hidden = false;
    accept.hidden = true;
    reject.hidden = true;
    customize.hidden = true;
    save.hidden = false;
  });
  save.addEventListener('click', () => write({
    analytics: analytics.checked,
    marketing: marketing.checked
  }));
  close.addEventListener('click', () => {
    if (read()) {
      panel.hidden = true;
      trigger.hidden = false;
    }
  });
  trigger.addEventListener('click', open);

  if (read()) trigger.hidden = false;
  else panel.hidden = false;
})();
