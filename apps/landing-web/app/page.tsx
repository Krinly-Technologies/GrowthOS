import { Explorer } from '@/components/ecosystem/explorer';
import { Platform } from '@/components/ecosystem/platform';
import { SiteFooter } from '@/components/site/footer';
import { SiteHeader } from '@/components/site/header';
import { Editorial } from '@/components/story/editorial';
import { Story } from '@/components/story/story';
import { ProductTour } from '@/components/story/tour';

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-mint px-4 py-2 text-[14px] font-semibold text-midnight focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader home />
      <main id="main">
        {/* Exactly one of these is displayed (see `.tour` / `.story` in globals.css). */}
        <ProductTour />
        <Story />
        <Editorial />
        <Platform />
        <Explorer />
      </main>
      <SiteFooter home />
    </>
  );
}
