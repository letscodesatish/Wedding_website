export default function FloralCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M4 4 C 40 4, 4 40, 4 4" opacity="0" />
        <path d="M6 60 C 6 28, 28 6, 60 6" />
        <path d="M6 44 C 6 24, 24 6, 44 6" opacity="0.6" />
        <circle cx="16" cy="16" r="6" />
        <circle cx="34" cy="10" r="3" />
        <circle cx="10" cy="34" r="3" />
        <path d="M16 16 q 10 -14 24 -10" opacity="0.5" />
        <path d="M16 16 q -14 10 -10 24" opacity="0.5" />
      </g>
    </svg>
  );
}
