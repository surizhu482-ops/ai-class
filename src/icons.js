/**
 * Lucide-compatible 24×24 SVG icons.
 * 使用线性图标保持学术 / 克制的视觉一致性
 */

const wrap = (path, size = 18, stroke = 1.6) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="${stroke}"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;

export const icons = {
  arrowRight: (s = 14) => wrap(
    '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', s, 1.8
  ),
  arrowUpRight: (s = 14) => wrap(
    '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>', s, 1.8
  ),
  sparkle: (s = 16) => wrap(
    '<path d="M12 3v3"/><path d="M12 18v3"/><path d="M3 12h3"/><path d="M18 12h3"/><path d="m5.6 5.6 2.1 2.1"/><path d="m16.3 16.3 2.1 2.1"/><path d="m5.6 18.4 2.1-2.1"/><path d="m16.3 7.7 2.1-2.1"/>'
  ),
  bookOpen: (s = 16) => wrap(
    '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>'
  ),
  flask: (s = 16) => wrap(
    '<path d="M9 3h6"/><path d="M10 3v5.5L4.5 18a1.5 1.5 0 0 0 1.3 2.3h12.4a1.5 1.5 0 0 0 1.3-2.3L14 8.5V3"/><path d="M7 14h10"/>'
  ),
  palette: (s = 16) => wrap(
    '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2a10 10 0 1 0 0 20 2 2 0 0 1 0-4h1.5a4.5 4.5 0 1 0 0-9H12a10 10 0 0 0 0-7z"/>'
  ),
  user: (s = 16) => wrap(
    '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
  ),
  close: (s = 18) => wrap(
    '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  ),
  spark: (s = 14) => wrap(
    '<path d="M12 3v4"/><path d="M12 17v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="m16.24 16.24 2.83 2.83"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="m4.93 19.07 2.83-2.83"/><path d="m16.24 7.76 2.83-2.83"/>'
  ),
  check: (s = 14) => wrap(
    '<path d="M20 6 9 17l-5-5"/>', s, 2
  ),
  cpu: (s = 16) => wrap(
    '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 14h3"/><path d="M1 9h3"/><path d="M1 14h3"/>'
  ),
  messageCircle: (s = 16) => wrap(
    '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>'
  ),
  pen: (s = 16) => wrap(
    '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>'
  ),
  microscope: (s = 16) => wrap(
    '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>'
  ),
  chevronDown: (s = 16) => wrap(
    '<path d="m6 9 6 6 6-6"/>', s, 2
  ),
};
