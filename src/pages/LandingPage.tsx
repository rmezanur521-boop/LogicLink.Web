import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CircuitIllustration from '../components/CircuitIllustration';
import Footer from '../components/Footer';
import AboutModal from '../components/AboutModal';
import PrivacyModal from '../components/PrivacyModal';
import { getUserName, setUserName } from '../utils/storage';

type ModalType = 'about' | 'privacy' | null;

export default function LandingPage() {
  const navigate = useNavigate();
  const [name, setName] = useState(() => getUserName() ?? '');
  const [error, setError] = useState('');
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Please enter your name to continue.');
      return;
    }

    setUserName(trimmedName);
    navigate('/dashboard');
  }

  return (
    <div className="min-h-screen bg-bg bg-[radial-gradient(#22322A_1.2px,transparent_1.2px)] bg-[length:28px_28px]">
      <header className="flex items-center justify-between border-b border-border px-12 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded border border-copper bg-panel2">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M2 4h5v5h5v5h4" stroke="#4FB8A6" strokeWidth="2" />
            </svg>
          </div>
          <div>
            <p className="font-mono text-lg font-bold tracking-wide text-ink">LOGICLINK</p>
            <p className="font-mono text-[10px] tracking-[0.2em] text-copper">
              COLLABORATIVE CIRCUIT BUILDER
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setActiveModal('about')}
          className="rounded-full border border-muted px-5 py-1.5 text-sm text-muted transition hover:border-ink hover:text-ink"
        >
          About
        </button>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-12 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-copper">
            REAL-TIME &middot; NO SIGN-UP REQUIRED
          </p>
          <h1 className="mt-6 text-4xl font-bold text-ink sm:text-5xl">
            Design logic circuits
            <br />
            <span className="text-copperBright">together, live.</span>
          </h1>
          <p className="mt-6 max-w-md text-base text-muted">
            Sketch gates, wire them up, and watch teammates&apos; cursors move in
            real time. No installs, no accounts, no waiting.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 max-w-lg rounded-lg border border-border bg-panel p-9"
          >
            <label htmlFor="name" className="font-mono text-xs tracking-[0.2em] text-muted">
              YOUR NAME
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Rahim"
              className="mt-2 block w-full rounded-md border border-borderLight bg-panel2 px-4 py-3 text-ink outline-none focus:border-teal"
            />
            {error && <p className="mt-2 text-sm text-copperBright">{error}</p>}

            <button
              type="submit"
              className="mt-6 w-full rounded-md bg-copper py-3 text-center font-semibold text-[#12201A] transition hover:bg-copperBright"
            >
              Join the board &rarr;
            </button>

            <p className="mt-4 text-xs text-muted">
              No password, no account. If your name&apos;s taken we&apos;ll add a
              number automatically — e.g. &quot;Rahim 2&quot;.
            </p>
          </form>
        </div>

        <CircuitIllustration />
      </main>

      <Footer onAboutClick={() => setActiveModal('about')} onPrivacyClick={() => setActiveModal('privacy')} />

      {activeModal === 'about' && <AboutModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'privacy' && <PrivacyModal onClose={() => setActiveModal(null)} />}
    </div>
  );
}