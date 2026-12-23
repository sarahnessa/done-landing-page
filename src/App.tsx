import { Helmet } from 'react-helmet-async';
import { lazy, Suspense } from 'react';
import HeroCheckPattern from './components/HeroCheckPattern.tsx';
import SubscribeForm from './components/SubscribeForm.tsx';

const TodoDemo = lazy(() => import('./components/TodoDemo.tsx'));
const Stats = lazy(() => import('./components/Stats.tsx'));
const Features = lazy(() => import('./components/Features.tsx'));
const Testimonials = lazy(() => import('./components/Testimonials.tsx'));
const Pricing = lazy(() => import('./components/Pricing.tsx'));
const CTA = lazy(() => import('./components/CTA.tsx'));
const Footer = lazy(() => import('./components/Footer.tsx'));

const loadFeatures = () => import('./components/Features.tsx');
const loadTestimonials = () => import('./components/Testimonials.tsx');
const loadPricing = () => import('./components/Pricing.tsx');

const DARK = '#130f40';
const CORAL = '#ff7f50';

function SectionFallback({
  id,
  minHeightClass,
  bgClass = 'bg-white',
}: {
  id: string;
  minHeightClass: string;
  bgClass?: string;
}) {
  return (
    <div
      id={id}
      aria-hidden="true"
      className={`w-full scroll-mt-16 ${minHeightClass} ${bgClass}`}
    />
  );
}

function Nav() {
  return (
    <nav className="border-b-2 sticky top-0 bg-white z-50" style={{ borderColor: DARK }}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-14">
        <a href="#top" className="flex items-center gap-2" aria-label="DONE home">
          <div
            className="w-6 h-6 bg-[#3B5BFF] border-2 rounded flex items-center justify-center"
            style={{ borderColor: DARK }}
          >
            <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="white" strokeWidth="2">
              <polyline points="1,6 4,9 11,2" />
            </svg>
          </div>
          <span className="font-700 text-sm tracking-tight">DONE.</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            onMouseEnter={loadFeatures}
            onFocus={loadFeatures}
            className="font-roboto text-xs font-500 tracking-widest uppercase hover:text-neutral-500 transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            onMouseEnter={loadPricing}
            onFocus={loadPricing}
            className="font-roboto text-xs font-500 tracking-widest uppercase hover:text-neutral-500 transition-colors"
          >
            Pricing
          </a>
          <a
            href="#testimonials"
            onMouseEnter={loadTestimonials}
            onFocus={loadTestimonials}
            className="font-roboto text-xs font-500 tracking-widest uppercase hover:text-neutral-500 transition-colors"
          >
            Reviews
          </a>
        </div>
        <button
          className="text-ink font-roboto text-xs font-700 tracking-widest uppercase px-4 py-2 rounded-lg border-2 hover:!bg-[#ff9867] transition-colors"
          style={{ backgroundColor: CORAL, borderColor: CORAL, color: DARK }}
        >
          Get Started Free
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="text-white/95 w-full hero-background" aria-labelledby="hero-title">
      <HeroCheckPattern />
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 flex flex-col gap-12">
        <div>
          <div
            className="inline-flex items-center gap-2 border-2 rounded-full px-3 py-1.5 mb-8"
            style={{ borderColor: 'white' }}
          >
            <div className="w-2 h-2 bg-[#3B5BFF] border border-[#FFFFFF] rounded-full" />
            <span className="font-roboto text-[11px] font-700 tracking-widest uppercase">
              Now in Public Beta
            </span>
          </div>
          <h1
            id="hero-title"
            className="text-[clamp(3rem,8vw,5.5rem)] font-700 leading-[0.92] tracking-tight mb-8"
          >
            The only
            <br />
            todo app
            <br />
            that says
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">no.</span>
              <span className="absolute inset-0 bg-[#3B5BFF] -skew-x-2 translate-y-1" />
            </span>
          </h1>
          <p className="text-white/95 text-lg font-400 leading-relaxed max-w-md mb-10">
            Most productivity apps let you add infinite tasks and feel busy. DONE. limits your day
            to what you can actually finish. It&apos;s uncomfortable at first. Then it changes
            everything.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              className="text-ink font-roboto text-xs font-700 tracking-widest uppercase px-8 py-4 rounded-lg border-2 hover:!bg-[#ff9867] transition-colors"
              style={{ backgroundColor: CORAL, borderColor: CORAL, color: DARK }}
            >
              Start for Free →
            </button>
            <button
              type="button"
              className="border-2 font-roboto text-xs font-700 tracking-widest uppercase px-8 py-4 rounded-lg transition-colors"
              style={{ borderColor: 'white', color: 'white' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = CORAL;
                (e.currentTarget as HTMLButtonElement).style.color = DARK;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
                (e.currentTarget as HTMLButtonElement).style.color = 'white';
              }}
            >
              Watch Demo
            </button>
          </div>
          <p className="text-white/95 font-mono text-[11px] mt-4 tracking-wide">
            No credit card. No dark patterns. Cancel by closing the tab.
          </p>
          <SubscribeForm />
        </div>

        <div className="w-full">
          <Suspense
            fallback={
              <div
                className="border-2 rounded-xl bg-white min-h-[360px]"
                style={{ borderColor: DARK }}
                aria-hidden="true"
              />
            }
          >
            <TodoDemo />
          </Suspense>
          <div className="mt-4 flex items-center justify-between">
            <span className="font-mono text-[11px] text-white/95 tracking-wide">
              ← Live demo. Click to check off.
            </span>
            <span className="font-mono text-[11px] text-white/95 tracking-wide">v2.4.1</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Helmet>
        <title>Done. Todo App</title>
        <meta
          name="description"
          content="Done. Todo App - Aligning daily expectations with realistic output."
        />
        <meta property="og:title" content="Done. Todo App" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div id="top" className="bg-white text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main-content">
          <Hero />
          <Stats />
          <Suspense
            fallback={
              <SectionFallback
                id="features"
                minHeightClass="min-h-[420px]"
                bgClass="bg-[#3B5BFF]"
              />
            }
          >
            <Features />
          </Suspense>
          <Suspense
            fallback={
              <SectionFallback
                id="testimonials"
                minHeightClass="min-h-[420px]"
                bgClass="bg-[#3B5BFF]"
              />
            }
          >
            <Testimonials />
          </Suspense>
          <Suspense fallback={<SectionFallback id="pricing" minHeightClass="min-h-[680px]" />}>
            <Pricing />
          </Suspense>
          <Suspense
            fallback={
              <SectionFallback id="cta" minHeightClass="min-h-[420px]" bgClass="bg-[#3B5BFF]" />
            }
          >
            <CTA />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}
