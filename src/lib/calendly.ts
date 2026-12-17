// Calendly scheduling. Paste the event link from Calendly (Event Types › Copy link) below.
// While it is empty, every "Book a consultation" button simply goes to /contact.
export const CALENDLY_URL: string = 'https://calendly.com/kwintelbusiness/30min';

// Match the scheduler colours to the Kwintel brand.
const params = 'hide_gdpr_banner=1&primary_color=c9a66b&text_color=0f2341';
export const calendlyLink = CALENDLY_URL ? `${CALENDLY_URL}${CALENDLY_URL.includes('?') ? '&' : '?'}${params}` : '';

// The embedded scheduler hides Calendly's own details panel (host, title, description), which our page
// already explains, so only the compact date and time picker shows.
export const calendlyInlineLink = calendlyLink ? `${calendlyLink}&hide_event_type_details=1&hide_landing_page_details=1` : '';

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget(opts: { url: string }): void;
      initInlineWidget(opts: { url: string; parentElement: HTMLElement }): void;
    };
  }
}

let loading: Promise<void> | null = null;

/** Loads Calendly's widget script and stylesheet once, only when someone needs them. */
export function loadCalendly(): Promise<void> {
  if (window.Calendly) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.appendChild(css);
    const js = document.createElement('script');
    js.src = 'https://assets.calendly.com/assets/external/widget.js';
    js.async = true;
    js.onload = () => resolve();
    js.onerror = () => { loading = null; reject(new Error('Calendly failed to load')); };
    document.head.appendChild(js);
  });
  return loading;
}
