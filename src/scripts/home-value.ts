import { initContactForms } from './contact-form';
import type { DeliveryCategory } from '../lib/contact-form';

type EventName = 'phone_click' | 'visit_request_open' | 'visit_request_submit' | 'visit_request_error';
export function measure(enabled: boolean, event: EventName, category?: DeliveryCategory): void {
  if (!enabled) return;
  // Local, allowlisted payload only. No external tracker, form data or query string.
  window.dispatchEvent(new CustomEvent('buysell:measurement', {
    detail: { event, lp: 'home-value', ...(category ? { category } : {}) },
  }));
}

function initHomeValue(): void {
  const configNode = document.querySelector('[data-hv-config]');
  const enabled = configNode?.textContent ? (JSON.parse(configNode.textContent) as { measurementEnabled: boolean }).measurementEnabled : false;

  document.querySelectorAll<HTMLAnchorElement>('[data-visit-open]').forEach((link) => {
    link.addEventListener('click', () => {
      measure(enabled, 'visit_request_open');
      document.querySelector<HTMLElement>('#visit-title')?.focus({ preventScroll: true });
    });
  });
  document.querySelectorAll('[data-phone-call]').forEach((link) => {
    link.addEventListener('click', () => measure(enabled, 'phone_click'));
  });

  // The shared contact form announces what happened; only an acknowledged request counts as a submit.
  document.addEventListener('cf:event', (event) => {
    const { name, category } = (event as CustomEvent<{ name: string; category?: DeliveryCategory }>).detail;
    if (name === 'submit') measure(enabled, 'visit_request_submit');
    if (name === 'error') measure(enabled, 'visit_request_error', category ?? 'network');
  });

  initStickyBar();
  initFaqMotion();
  initContactForms();
}

// The FAQ items open and close with a short height animation. Without it (reduced motion, or no Web Animations)
// the <details> elements work as plain HTML. While an item closes it stays [open] with data-closing="true",
// so the CSS turns the plus sign back at once.
function initFaqMotion(): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll<HTMLDetailsElement>('.hv-faq details').forEach((d) => {
    const summary = d.querySelector('summary');
    const body = d.querySelector<HTMLElement>('summary + *');
    if (!summary) return;
    let anim: Animation | null = null;
    const closedHeight = () => {
      const cs = getComputedStyle(d);
      return summary.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) +
        parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
    };
    summary.addEventListener('click', (e) => {
      if (reduce.matches || typeof d.animate !== 'function') return;
      e.preventDefault();
      const start = d.offsetHeight;
      const opening = !d.open || d.dataset.closing === 'true';
      anim?.cancel();
      d.style.overflow = 'hidden';
      if (opening) {
        d.dataset.closing = 'false';
        d.open = true;
        d.classList.add('is-open');
        const end = d.offsetHeight;
        anim = d.animate({ height: [`${start}px`, `${end}px`] }, { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' });
        body?.animate({ opacity: [0, 1], transform: ['translateY(-4px)', 'none'] }, { duration: 320, easing: 'ease' });
      } else {
        d.dataset.closing = 'true';
        d.classList.remove('is-open');
        anim = d.animate({ height: [`${start}px`, `${closedHeight()}px`] }, { duration: 260, easing: 'ease' });
        body?.animate({ opacity: [1, 0] }, { duration: 200, easing: 'ease', fill: 'forwards' });
      }
      anim.onfinish = () => {
        if (d.dataset.closing === 'true') { d.open = false; d.dataset.closing = 'false'; }
        d.style.height = ''; d.style.overflow = ''; anim = null;
        body?.getAnimations().forEach((a) => a.cancel());
      };
    });
    if (d.open) d.classList.add('is-open');
  });
}

// The phone bar shows once the hero has scrolled away and hides while the request form section is on screen.
function initStickyBar(): void {
  const bar = document.querySelector<HTMLElement>('[data-hv-sticky]');
  const hero = document.querySelector('#top');
  const end = document.querySelector('#get-started');
  if (!bar || !hero || !end || !('IntersectionObserver' in window)) return;
  let heroInView = true;
  let endInView = false;
  const update = () => { bar.dataset.visible = String(!heroInView && !endInView); };
  new IntersectionObserver((entries) => { heroInView = entries[entries.length - 1].isIntersecting; update(); }).observe(hero);
  new IntersectionObserver((entries) => { endInView = entries[entries.length - 1].isIntersecting; update(); }).observe(end);
}
initHomeValue();
