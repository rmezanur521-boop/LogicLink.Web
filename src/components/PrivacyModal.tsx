interface PrivacyModalProps {
  onClose: () => void;
}

const PRIVACY_ITEMS: Array<{ title: string; body: string; tone: 'good' | 'info' | 'neutral' }> = [
  {
    title: 'No accounts, no passwords',
    body: 'We only ask for a display name — nothing else is collected at sign-in.',
    tone: 'good',
  },
  {
    title: 'No tracking, no ads',
    body: "LogicLink doesn't use third-party analytics, ad networks, or behavioral tracking scripts.",
    tone: 'good',
  },
  {
    title: 'Circuit data is temporary',
    body: 'Circuits live on our server so your team can collaborate in real time. Boards inactive for 30+ days move to Trash and are cleared after that.',
    tone: 'info',
  },
  {
    title: 'Your display name is visible to others',
    body: 'Anyone connected to the same circuit can see the name you entered and your live cursor position.',
    tone: 'info',
  },
  {
    title: 'Local storage',
    body: "Your name is remembered on this device using browser local storage, so you don't retype it every visit. Clearing your browser data removes it.",
    tone: 'neutral',
  },
];

function ItemIcon({ tone }: { tone: 'good' | 'info' | 'neutral' }) {
  if (tone === 'good') {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/20 text-teal">
        ✓
      </span>
    );
  }
  if (tone === 'info') {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-copper/20 text-copper">
        i
      </span>
    );
  }
  return <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-muted" />;
}

export default function PrivacyModal({ onClose }: PrivacyModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-lg border border-border bg-panel">
        <div className="flex items-start justify-between border-b border-border px-7 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-teal text-teal">
              !
            </div>
            <div>
              <h2 className="text-lg font-semibold text-ink">Privacy &amp; data</h2>
              <p className="text-sm text-muted">What LogicLink stores, and what it doesn&apos;t</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-borderLight text-muted hover:text-ink"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-6">
          <div className="flex flex-col gap-5">
            {PRIVACY_ITEMS.map((item) => (
              <div key={item.title} className="flex gap-3">
                <ItemIcon tone={item.tone} />
                <div>
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border px-7 py-4">
          <p className="text-xs text-muted">Questions? Reach out via the GitHub repository linked in About.</p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-copper px-5 py-2 text-sm font-semibold text-[#12201A] hover:bg-copperBright"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}