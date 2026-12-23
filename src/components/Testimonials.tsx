const DARK = '#130f40';

const TESTIMONIALS = [
  {
    quote:
      "I've tried Notion, Things, Todoist, Linear — all of them. This is the first one I've kept open for more than a month.",
    name: 'Mara Osei',
    role: 'Product Designer at Vercel',
  },
  {
    quote:
      'The brutally simple interface made me realize I was hiding behind complexity. Now I just do the work.',
    name: 'James Caldwell',
    role: 'Founder, Fieldwork Studio',
  },
  {
    quote:
      'My therapist said I needed less decision fatigue. My todo app agreed and deleted half its features.',
    name: 'Priya Menon',
    role: 'Staff Engineer at Stripe',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="border-y-2 bg-[#3B5BFF]" style={{ borderColor: DARK }}>
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="font-mono text-xs font-700 tracking-widest uppercase mb-12 text-white">
          /// What people say
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-0 border-l-2 border-t-2"
          style={{ borderColor: DARK }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="border-r-2 border-b-2 p-8 bg-white hover:bg-[#3B5BFF] hover:text-white transition-colors group"
              style={{ borderColor: DARK }}
            >
              <p className="font-400 text-base leading-relaxed mb-8">&ldquo;{t.quote}&rdquo;</p>
              <div className="border-t-2 pt-4" style={{ borderColor: DARK }}>
                <div className="font-700 text-sm">{t.name}</div>
                <div className="font-mono text-[11px] text-neutral-600 group-hover:text-white/95 tracking-wide mt-0.5">
                  {t.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
