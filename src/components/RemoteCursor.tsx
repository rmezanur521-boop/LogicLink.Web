import type { CursorPosition } from '../types/signalr.types';

export default function RemoteCursor({ cursor }: { cursor: CursorPosition }) {
  return (
    <g transform={`translate(${cursor.x}, ${cursor.y})`} className="pointer-events-none">
      <path d="M0,0 L0,16 L4,12 L8,20 L11,18 L7,10 L13,10 Z" fill="#4FB8A6" />
      <rect x={14} y={-2} width={Math.max(50, cursor.displayName.length * 7)} height={18} rx={4} fill="#4FB8A6" />
      <text
        x={14 + Math.max(50, cursor.displayName.length * 7) / 2}
        y={11}
        textAnchor="middle"
        fill="#0D1512"
        fontFamily="IBM Plex Mono, monospace"
        fontSize={10}
        fontWeight={700}
      >
        {cursor.displayName}
      </text>
    </g>
  );
}