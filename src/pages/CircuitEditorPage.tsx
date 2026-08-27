import { useParams } from 'react-router-dom';

export default function CircuitEditorPage() {
  const { circuitId } = useParams();

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg">
      <p className="font-mono text-ink">
        Circuit Editor ({circuitId}) — coming in Phase 5
      </p>
    </div>
  );
}