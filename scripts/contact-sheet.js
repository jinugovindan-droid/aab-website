// Where this visitor came from, captured once per browser tab session at the
// first page they landed on (this file runs on load, before any in-app
// navigation). Sent with every lead as one "leadSource" column so the sheet
// says which campaign, ad click or referring site brought each enquiry.
(function captureLeadSource() {
  try {
    if (sessionStorage.getItem('aa-lead-source')) return;
    const q = new URLSearchParams(window.location.search);
    const parts = [];
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) => {
      const v = q.get(k); if (v) parts.push(k.replace('utm_', '') + '=' + v.slice(0, 80));
    });
    ['gclid', 'gbraid', 'wbraid', 'fbclid', 'li_fat_id'].forEach((k) => {
      const v = q.get(k); if (v) parts.push(k + '=' + v.slice(0, 120));
    });
    let ref = '';
    try {
      if (document.referrer) {
        const r = new URL(document.referrer);
        if (r.hostname !== window.location.hostname) ref = r.hostname;
      }
    } catch (e) {}
    parts.push('referrer=' + (ref || 'direct'));
    parts.push('landing=' + window.location.pathname);
    sessionStorage.setItem('aa-lead-source', parts.join(' | '));
  } catch (e) {}
})();

const aaLeadSource = () => {
  try { return sessionStorage.getItem('aa-lead-source') || ''; } catch (e) { return ''; }
};

// Paste your deployed Apps Script web app URL here (see setup in project chat / docs).
window.AAContactSheet = {
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbz9xSNF4vPW5aqZl-IIERZqqwhDQY4BCKPUwhm_Ot9T8mfBIdGf12HfbDEj_Z3qSoE2/exec',
  SEGMENT_LABELS: {
    gov: 'Government',
    ent: 'Enterprise',
    sme: 'SME / family',
    fin: 'Financial services',
  },

  TIMELINE_LABELS: {
    urgent: 'Within 2 weeks',
    '6-weeks': '6 weeks',
    quarter: 'This quarter',
    flex: 'Flexible',
  },

  async submit(form) {
    const url = window.AAContactSheet.SCRIPT_URL;
    if (!url) {
      throw new Error('Contact sheet URL is not configured.');
    }

    const payload = {
      // The wizard collects an array (multi-select); the sheet + notification
      // email keep a single "service" column, so join here.
      service: Array.isArray(form.services) ? form.services.join(', ') : (form.service || ''),
      segment: window.AAContactSheet.SEGMENT_LABELS[form.segment] || form.segment,
      context: form.context,
      timeline: window.AAContactSheet.TIMELINE_LABELS[form.timeline] || form.timeline,
      entity: form.entity,
      name: form.name || '',
      email: form.email,
      phone: form.phone || '',
      consent: form.consent ? 'Yes' : 'No',
      marketingOptIn: form.marketing ? 'Yes' : 'No',
      consentAt: new Date().toISOString(),
      leadSource: aaLeadSource(),
    };

    // Default (cors) mode + text/plain keeps this a simple request (no preflight);
    // the Apps Script web app returns a readable CORS response, so we can detect
    // failures instead of silently assuming success.
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Submission failed (' + res.status + ')');
  },

  // Post an arbitrary payload (e.g. the e-invoicing readiness assessment) to the
  // same endpoint. The Apps Script writes a row to the sheet and emails the firm.
  async submitRaw(payload) {
    const url = window.AAContactSheet.SCRIPT_URL;
    if (!url) {
      throw new Error('Contact sheet URL is not configured.');
    }
    // Default (cors) mode + text/plain keeps this a simple request (no preflight);
    // the Apps Script web app returns a readable CORS response, so we can detect
    // failures instead of silently assuming success.
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ leadSource: aaLeadSource() }, payload)),
    });
    if (!res.ok) throw new Error('Submission failed (' + res.status + ')');
  },
};
