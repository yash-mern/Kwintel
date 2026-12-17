import { MouseEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CALENDLY_URL, calendlyLink, loadCalendly } from '../lib/calendly';

type Props = {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Where the button goes while Calendly isn't set up: a route or an #anchor on the same page. */
  fallback?: string;
  /** Runs on click, e.g. to close the mobile menu. */
  onClick?: () => void;
};

/**
 * "Book a consultation" button. Opens the Calendly scheduler in a popup when CALENDLY_URL is set;
 * otherwise it links to `fallback` (the contact page by default). If the popup can't load, Calendly opens in a new tab.
 */
export default function BookingButton({ children, className, style, fallback = '/contact', onClick }: Props) {
  if (!CALENDLY_URL) {
    return fallback.startsWith('#')
      ? <a href={fallback} onClick={onClick} className={className} style={style}>{children}</a>
      : <Link to={fallback} onClick={onClick} className={className} style={style}>{children}</Link>;
  }

  async function open(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.();
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let people open it in a new tab
    e.preventDefault();
    try {
      await loadCalendly();
      window.Calendly!.initPopupWidget({ url: calendlyLink });
    } catch {
      window.open(calendlyLink, '_blank', 'noopener');
    }
  }

  return (
    <a href={calendlyLink} target="_blank" rel="noopener noreferrer" onClick={open} className={className} style={style}>
      {children}
    </a>
  );
}
