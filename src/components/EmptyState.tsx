export default function EmptyState({
  message = "No data for this selection",
}: {
  message?: string;
}) {
  return (
    <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-2 text-ink-400">
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 3v18h18M7 15l3-3 3 3 5-6"
          opacity="0.4"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 4l16 16"
          opacity="0.4"
        />
      </svg>
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
