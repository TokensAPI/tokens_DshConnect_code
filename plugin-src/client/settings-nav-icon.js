import * as React from 'react';

export const CONNECTION_CENTER_NAV_ATTRIBUTE = 'data-dsh-connect-nav';
/** The settings.section id the client entry registers its page under (`id: 'connect'` in index.js). */
export const CONNECTION_CENTER_SECTION_ID = 'connect';

const CONNECTION_CENTER_LABELS = new Set(['连接中心', 'Connection center']);

function navLabel(button) {
  const spans = button?.querySelectorAll?.('span');
  if (!spans) return '';
  return [...spans].map((span) => span.textContent?.trim() ?? '').find((label) =>
    CONNECTION_CENTER_LABELS.has(label)) ?? '';
}

/**
 * DSH 0.2.1 and earlier render a settings navigation glyph as the button's own
 * child, and offer no way to replace it. DSH 0.2.3 wraps it in a span and
 * takes a `settings.section.icon` registration instead; drawing over that
 * layout from CSS would add a second icon beside the host's glyph.
 */
function hasLegacyGlyph(button) {
  return [...(button?.children ?? [])].some((child) => child?.tagName?.toLowerCase() === 'svg');
}

export function markConnectionCenterNav(root = globalThis.document) {
  if (typeof root?.querySelectorAll !== 'function') return [];
  const marked = [];
  for (const button of root.querySelectorAll('nav button')) {
    if (navLabel(button) && hasLegacyGlyph(button)) {
      button.setAttribute(CONNECTION_CENTER_NAV_ATTRIBUTE, 'true');
      marked.push(button);
    } else {
      button.removeAttribute(CONNECTION_CENTER_NAV_ATTRIBUTE);
    }
  }
  return marked;
}

export function installConnectionCenterNavIcon(
  root = globalThis.document,
  Observer = globalThis.MutationObserver,
) {
  if (typeof root?.querySelectorAll !== 'function') return () => {};
  const update = () => markConnectionCenterNav(root);
  update();
  if (typeof Observer !== 'function') {
    return () => {
      for (const button of root.querySelectorAll(`[${CONNECTION_CENTER_NAV_ATTRIBUTE}]`)) {
        button.removeAttribute(CONNECTION_CENTER_NAV_ATTRIBUTE);
      }
    };
  }
  const observer = new Observer(update);
  const target = root.body ?? root.documentElement;
  if (target) observer.observe(target, { childList: true, subtree: true, characterData: true });
  return () => {
    observer.disconnect();
    for (const button of root.querySelectorAll(`[${CONNECTION_CENTER_NAV_ATTRIBUTE}]`)) {
      button.removeAttribute(CONNECTION_CENTER_NAV_ATTRIBUTE);
    }
  };
}

/** The connection-center network glyph, the same drawing the legacy CSS mask paints. */
export function ConnectionCenterNavIcon({ size = 16 } = {}) {
  const h = React.createElement;
  return h('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    focusable: 'false',
    'aria-hidden': 'true',
  },
  h('rect', { x: 16, y: 16, width: 6, height: 6, rx: 1 }),
  h('rect', { x: 2, y: 16, width: 6, height: 6, rx: 1 }),
  h('rect', { x: 9, y: 2, width: 6, height: 6, rx: 1 }),
  h('path', { d: 'M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3' }),
  h('path', { d: 'M12 12V8' }));
}

/**
 * Give the settings entry its icon through the host's own `settings.section.icon`
 * slot (DSH 0.2.3+). Hosts that do not declare the slot never run the
 * registration, and keep the legacy DOM marker above.
 */
export function registerConnectionCenterNavIcon(ctx) {
  return ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
    name: 'settings.section.icon',
    id: CONNECTION_CENTER_SECTION_ID,
  }, ConnectionCenterNavIcon));
}
