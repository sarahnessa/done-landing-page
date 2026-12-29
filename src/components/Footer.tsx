const DARK = '#2D234A';

export default function Footer() {
  return (
    <footer className="border-t-2 bg-[#FFFDF9]" style={{ borderColor: DARK }}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-6 py-8">
        {['Privacy', 'Terms', 'Status', 'Blog', 'GitHub'].map((link) =>
          link === 'GitHub' ? (
            <a
              key={link}
              href="https://github.com/sarahnessa/done-landing-page/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-outfit text-[11px] tracking-widest uppercase text-neutral-600 hover:text-neutral-900"
            >
              {link}
            </a>
          ) : (
            <span
              key={link}
              className="font-outfit text-[11px] tracking-widest uppercase text-neutral-600"
            >
              {link}
            </span>
          ),
        )}
      </div>
    </footer>
  );
}
