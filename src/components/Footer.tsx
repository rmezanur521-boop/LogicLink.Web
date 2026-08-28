interface FooterProps {
  onAboutClick: () => void;
  onPrivacyClick: () => void;
}

export default function Footer({ onAboutClick, onPrivacyClick }: FooterProps) {
  return (
    <footer className="flex flex-col items-center gap-3 border-t border-border px-12 py-6 text-xs text-muted sm:flex-row sm:justify-between">
      <p>&copy; 2026 LogicLink &mdash; built as a student project</p>

      <div className="flex items-center gap-4">
        <a
          href="https://github.com/rmezanur521-boop"
          target="_blank"
          rel="noreferrer"
          className="hover:text-ink"
        >
          GitHub
        </a>
        <button type="button" onClick={onAboutClick} className="hover:text-ink">
          About
        </button>
        <button type="button" onClick={onPrivacyClick} className="hover:text-ink">
          Privacy
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-teal" />
        <span>All systems normal</span>
      </div>
    </footer>
  );
}