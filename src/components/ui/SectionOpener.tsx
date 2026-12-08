import Reveal from "@/components/motion/Reveal";
import MaskText from "@/components/motion/MaskText";

type SectionOpenerProps = {
  eyebrow: string;
  title: string;
  deck?: string;
  tone?: "dark" | "light";
  className?: string;
  align?: "left" | "between";
  children?: React.ReactNode;
};

export default function SectionOpener({
  eyebrow,
  title,
  deck,
  tone = "dark",
  className = "",
  align = "left",
  children,
}: SectionOpenerProps) {
  const isLight = tone === "light";

  return (
    <div className={className}>
      <div
        className={
          align === "between"
            ? "flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
            : ""
        }
      >
        <div className="max-w-4xl">
          <Reveal>
            <p
              className={`label flex items-center gap-3 ${
                isLight ? "text-paper/55" : "text-graphite"
              }`}
            >
              <span className="inline-block h-[1px] w-8 bg-red" />
              {eyebrow}
            </p>
          </Reveal>
          <MaskText
            text={title}
            as="h2"
            className={`h2 mt-5 ${isLight ? "text-paper" : "text-ink"}`}
          />
          {deck && (
            <Reveal delay={0.08}>
              <p
                className={`deck mt-6 ${isLight ? "text-paper/65" : ""}`}
              >
                {deck}
              </p>
            </Reveal>
          )}
        </div>
        {children && <div className="shrink-0">{children}</div>}
      </div>
    </div>
  );
}
