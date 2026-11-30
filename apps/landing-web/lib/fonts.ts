import { Bricolage_Grotesque, Instrument_Serif, Manrope } from 'next/font/google';

// Self-hosted by next/font (the browser never contacts Google). All SIL OFL 1.1.
// Bricolage Grotesque and Manrope are the Krinly brand faces (see docs/frontend/design-system.md);
// the public site drives Bricolage's width and optical-size axes harder for display type.
// Instrument Serif is reserved for the light editorial chapters.

export const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-manrope',
  display: 'swap',
});

export const bricolage = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz', 'wdth'],
  variable: '--font-bricolage',
  display: 'swap',
});

export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

export const fontVariables = [manrope, bricolage, instrumentSerif]
  .map((font) => font.variable)
  .join(' ');
