import ScrollHeadline from './ScrollHeadline.tsx';

const DARK = '#2D234A';
const CORAL = '#ff7f50';

export default function CTA() {
  return (
    <section
      className="relative overflow-hidden border-t-2 bg-[#3B5BFF]"
      style={{ borderColor: DARK }}
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="cta-orb cta-orb-twilight" />
        <span className="cta-orb cta-orb-teal" />
        <span className="cta-orb cta-orb-cyan" />
        <span className="cta-orb cta-orb-sunrise" />
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 flex flex-col gap-12">
        <div>
          <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-700 tracking-tight leading-[0.95] mb-12 text-[#FFFDF9]">
            <ScrollHeadline text={'Stop planning.'} />
            <br />
            <span className="text-[#FFFDF9]">
              <ScrollHeadline text={'Start doing.'} />
            </span>
          </h2>
          <p className="text-base font-400 leading-relaxed text-[#FFFDF9]/95 max-w-sm">
            Your list is waiting. No setup wizard, no onboarding email sequence, no getting-started
            tutorial. Just open it and write a task.
          </p>
        </div>
        <div className="flex flex-col gap-4 w-full">
          <button
            className="text-[#FFFDF9] bg=[#FFFDF9] font-outfit text-xs font-700 tracking-widest uppercase px-10 py-5 rounded-lg border-2 transition-colors w-full"
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = CORAL;
              (e.currentTarget as HTMLButtonElement).style.color = DARK;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
              (e.currentTarget as HTMLButtonElement).style.color = '#FFFDF9';
            }}
          >
            Open DONE. — It&apos;s Free →
          </button>
          <span className="font-mono text-[11px] text-[#FFFDF9]/95 tracking-wide">
            Web · iOS · Android · Desktop
          </span>
        </div>
      </div>
    </section>
  );
}
