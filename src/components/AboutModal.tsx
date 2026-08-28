interface AboutModalProps {
  onClose: () => void;
}

const BUILT_WITH = ['React', 'ASP.NET Core', 'SignalR', 'SQL Server'];

export default function AboutModal({ onClose }: AboutModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="relative w-full max-w-md rounded-lg border border-border bg-panel px-8 pb-6 pt-10">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-md border border-borderLight text-muted hover:text-ink"
        >
          ✕
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-copper bg-panel2">
            <svg width="24" height="24" viewBox="0 0 18 18" fill="none">
              <path d="M2 4h5v5h5v5h4" stroke="#4FB8A6" strokeWidth="2" />
            </svg>
          </div>

          <h2 className="mt-4 text-xl font-bold text-ink">LogicLink</h2>
          <p className="text-xs text-muted">VERSION 1.0.0</p>

          <div className="mt-4 w-full border-t border-border pt-4">
            <p className="text-sm text-ink">A real-time collaborative logic circuit builder.</p>
            <p className="mt-1 text-sm text-muted">
              No sign-up, no install — just a name and a shared board.
            </p>
          </div>
        </div>

        <p className="mt-6 font-mono text-xs tracking-[0.2em] text-muted">BUILT WITH</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {BUILT_WITH.map((tech) => (
            <span key={tech} className="rounded-full border border-borderLight px-3 py-1 text-xs text-ink">
              {tech}
            </span>
          ))}
        </div>

        <p className="mt-6 font-mono text-xs tracking-[0.2em] text-muted">CREATED BY</p>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-copper font-mono font-bold text-copper">
            M
          </div>
          <div>
            <p className="text-sm text-ink">Mezan</p>
            <p className="text-xs text-muted">Software Developer &middot; itransition internship project</p>
          </div>
        </div>
        <a
          href="https://github.com/rmezanur521-boop"
          target="_blank"
          rel="noreferrer"
          className="mt-2 flex items-center gap-2 text-sm text-muted hover:text-teal"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.34c-2.22.48-2.69-1.07-2.69-1.07-.36-.93-.89-1.17-.89-1.17-.72-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.14-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.55.82 1.27.82 2.14 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          github.com/mezan
        </a>

        <p className="mt-6 border-t border-border pt-4 text-center text-xs text-muted">
          &copy; 2026 LogicLink &middot; Built as a Diploma Engineering internship project
        </p>
      </div>
    </div>
  );
}