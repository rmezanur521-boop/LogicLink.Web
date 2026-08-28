import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg text-center">
      <p className="font-mono text-6xl font-bold text-copper">404</p>
      <p className="text-ink">This page doesn&apos;t exist.</p>
      <Link to="/dashboard" className="text-sm text-teal hover:underline">
        &larr; Back to Dashboard
      </Link>
    </div>
  );
}