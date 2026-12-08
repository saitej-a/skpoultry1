type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  tone?: "light" | "dark";
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Sai Krishna Poultry Equipments"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M32 11.5c-7.4 0-13.9 10.3-15.4 29.8-.1 1.9 1 3 2.7 3h25.4c1.7 0 2.8-1.1 2.7-3C45.9 21.8 39.4 11.5 32 11.5Z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M22.9 33.4c.5-2.8 3.1-4.8 6.1-4.9 1.2-2.1 3.3-3.4 5.6-3.4 2.1 0 3.9.9 5.1 2.3l4.5-1.4-2.8 3.6c.5.9.8 2 .8 3.1 0 2.7-1.6 4.7-3.8 5.6-1.3 1.7-3.6 2.7-6.2 2.7-2.3 0-4.3-.7-5.8-1.9l-6 1.3 2.2-4.5c-.1-.8 0-1.7.3-2.5Z"
        fill="#d03030"
      />
      <path
        d="M30.4 40.6v2.4M34.1 40.6v2.4"
        stroke="#d03030"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({
  className = "",
  showWordmark = true,
  tone = "dark",
}: LogoProps) {
  const muted = tone === "light" ? "text-paper/60" : "text-graphite";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="text-[1.05rem] font-semibold tracking-tight">
            SKPE
          </span>
          <span className={`label mt-1 text-[8.5px] ${muted}`}>
            Sai Krishna Poultry
          </span>
        </span>
      )}
    </span>
  );
}
