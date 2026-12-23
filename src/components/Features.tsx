import ScrollHeadline from './ScrollHeadline.tsx';

const DARK = '#130f40';

const FEATURES = [
  {
    number: '01',
    title: 'Ruthless Prioritization',
    body: 'Flag what actually matters today. Everything else waits in line. No guilt, no noise.',
  },
  {
    number: '02',
    title: 'Capture in Seconds',
    body: "Type a thought and it's logged. No categories to pick, no project to assign. Just done.",
  },
  {
    number: '03',
    title: 'Daily Focus View',
    body: "Every morning, a blank slate of only your top 3. The rest exists — you just don't see it.",
  },
  {
    number: '04',
    title: 'Recurring Tasks',
    body: 'Set it once. It comes back. Walk the dog, send the report, call your mom — automated.',
  },
  {
    number: '05',
    title: 'Offline First',
    body: 'Your list works on a plane, in the subway, in a dead zone. Sync happens when you reconnect.',
  },
  {
    number: '06',
    title: 'Zero Bloat',
    body: 'No integrations page. No AI summaries. No plugin marketplace. Just the list.',
  },
];

export default function Features() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-24">
      <div
        className="flex items-end justify-between mb-16 border-b-2 pb-8"
        style={{ borderColor: DARK }}
      >
        <h2 className="text-5xl md:text-6xl font-700 tracking-tight leading-none mb-6">
          <ScrollHeadline text={'What it does.'} />
          <br />
          <span className="text-neutral-600">
            <ScrollHeadline text={'What it doesn&apos;t.'} />
          </span>
        </h2>
        <span className="font-roboto text-xs tracking-widest uppercase text-neutral-600 hidden md:block">
          06 Features
        </span>
      </div>
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l-2 border-t-2"
        style={{ borderColor: DARK }}
      >
        {FEATURES.map((f) => (
          <div
            key={f.number}
            className="border-r-2 border-b-2 p-8 group hover:bg-[#3B5BFF] hover:text-white transition-colors duration-150"
            style={{ borderColor: DARK }}
          >
            <div className="font-roboto text-xs font-700 text-neutral-500 group-hover:text-white/95 mb-6 transition-colors">
              {f.number}
            </div>
            <h3 className="font-700 text-xl tracking-tight mb-3">{f.title}</h3>
            <p className="text-sm font-400 leading-relaxed text-neutral-600 group-hover:text-white/95 transition-colors">
              {f.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
