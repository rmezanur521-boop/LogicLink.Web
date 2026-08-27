export default function CircuitIllustration() {
  return (
    <div className="relative hidden lg:block">
      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/20 blur-3xl" />

      <svg viewBox="0 0 480 420" className="relative w-full max-w-lg">
        {/* Input X */}
        <rect x="0" y="80" width="52" height="28" rx="4" fill="#1C2E27" stroke="#C1793F" strokeWidth="1.2" />
        <text x="26" y="99" textAnchor="middle" fill="#EDE9DD" fontFamily="IBM Plex Mono, monospace" fontSize="12">X</text>

        {/* Input Y */}
        <rect x="0" y="220" width="52" height="28" rx="4" fill="#1C2E27" stroke="#C1793F" strokeWidth="1.2" />
        <text x="26" y="239" textAnchor="middle" fill="#EDE9DD" fontFamily="IBM Plex Mono, monospace" fontSize="12">Y</text>

        <path d="M52 94 H120 V128 H150" fill="none" stroke="#C1793F" strokeWidth="2" />
        <path d="M52 234 H120 V190 H150" fill="none" stroke="#C1793F" strokeWidth="2" />
        <circle cx="120" cy="94" r="3" fill="#C1793F" />
        <circle cx="120" cy="234" r="3" fill="#C1793F" />

        {/* AND gate */}
        <path d="M150 118 H185 A41 41 0 0 1 185 200 H150 Z" fill="#1C2E27" stroke="#EDE9DD" strokeWidth="1.6" />
        <text x="168" y="164" textAnchor="middle" fill="#EDE9DD" fontFamily="IBM Plex Mono, monospace" fontSize="11">AND</text>

        {/* NOT gate */}
        <path d="M0 340 L60 365 L0 390 Z" fill="#1C2E27" stroke="#EDE9DD" strokeWidth="1.6" />
        <circle cx="66" cy="365" r="6" fill="#1C2E27" stroke="#EDE9DD" strokeWidth="1.6" />
        <text x="20" y="369" fill="#EDE9DD" fontFamily="IBM Plex Mono, monospace" fontSize="10">NOT</text>

        <path d="M226 159 H270" fill="none" stroke="#4FB8A6" strokeWidth="2.5" />
        <path d="M72 365 H120 V220 H270" fill="none" stroke="#C1793F" strokeWidth="2" />
        <circle cx="120" cy="365" r="3" fill="#C1793F" />

        {/* XOR gate */}
        <path d="M270 130 Q300 190 270 250 Q320 250 345 190 Q320 130 270 130 Z" fill="#1C2E27" stroke="#4FB8A6" strokeWidth="1.8" />
        <path d="M262 130 Q290 190 262 250" fill="none" stroke="#4FB8A6" strokeWidth="1.4" />
        <text x="305" y="195" textAnchor="middle" fill="#4FB8A6" fontFamily="IBM Plex Mono, monospace" fontSize="11">XOR</text>

        {/* Output */}
        <path d="M345 190 H400" fill="none" stroke="#4FB8A6" strokeWidth="2.5" />
        <circle cx="420" cy="190" r="18" fill="#4FB8A6" opacity="0.9" />
        <text x="420" y="195" textAnchor="middle" fill="#0D1512" fontFamily="IBM Plex Mono, monospace" fontSize="12" fontWeight="700">F</text>

        {/* Remote cursor */}
        <g transform="translate(300,60)">
          <path d="M0 0 L0 16 L4 12 L8 20 L11 18 L7 10 L13 10 Z" fill="#4FB8A6" />
          <rect x="14" y="-2" width="52" height="20" rx="4" fill="#4FB8A6" />
          <text x="40" y="12" textAnchor="middle" fill="#0D1512" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700">
            Sami
          </text>
        </g>
      </svg>
    </div>
  );
}