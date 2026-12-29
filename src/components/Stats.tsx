import ScrollCounter from './ScrollCounter.tsx';

const DARK = '#2D234A';

export default function Stats() {
  return (
    <section
      className="border-y-2 text-[#FFFDF9]"
      style={{ borderColor: DARK, backgroundColor: DARK }}
    >
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 min-[901px]:grid-cols-4 gap-0 divide-x-0 min-[901px]:divide-x-2 divide-white/20">
        <div className="px-8 py-4">
          <div className="flex font-700 text-4xl tracking-tight text-[#FFFDF9]">
            <ScrollCounter label="" targetNumber={140} duration={3500} />K
          </div>
          <div className="font-mono text-xs tracking-widest uppercase text-[#FFFDF9]/95 mt-1">
            Active Users
          </div>
        </div>
        <div className="px-8 py-4">
          <div className="flex font-700 text-4xl tracking-tight text-[#FFFDF9]">
            <ScrollCounter label="" targetNumber={18} duration={3500} />M
          </div>
          <div className="font-mono text-xs tracking-widest uppercase text-[#FFFDF9]/95 mt-1">
            Tasks Completed
          </div>
        </div>
        <div className="px-8 py-4">
          <div className="font-700 text-4xl tracking-tight text-[#FFFDF9]">
            4.8<span className="inline-block text-2xl">&nbsp;★</span>
          </div>
          <div className="font-mono text-xs tracking-widest uppercase text-[#FFFDF9]/95 mt-1">
            App Store Rating
          </div>
        </div>
        <div className="px-8 py-4">
          <div className="font-700 text-4xl tracking-tight text-[#FFFDF9]">&lt; 2s</div>
          <div className="font-mono text-xs tracking-widest uppercase text-[#FFFDF9]/95 mt-1">
            Load Time, Always
          </div>
        </div>
      </div>
    </section>
  );
}
