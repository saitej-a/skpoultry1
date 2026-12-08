import MaskText from "@/components/motion/MaskText";
import Reveal from "@/components/motion/Reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  deck?: string;
  meta?: { label: string; value: string }[];
};

export default function PageHeader({
  eyebrow,
  title,
  deck,
  meta,
}: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden bg-ink text-paper">
      <div className="shell pb-14 pt-32 md:pb-20 md:pt-44">
        <Reveal y={12}>
          <p className="label flex items-center gap-3 text-paper/50">
            <span className="inline-block h-[1px] w-8 bg-red" />
            {eyebrow}
          </p>
        </Reveal>

        <MaskText
          text={title}
          as="h1"
          mode="mount"
          delay={0.1}
          className="display mt-6 max-w-[16ch] text-paper"
        />

        {deck && (
          <Reveal delay={0.35} y={16}>
            <p className="deck mt-8 text-paper/60">{deck}</p>
          </Reveal>
        )}

        {meta && meta.length > 0 && (
          <Reveal delay={0.45} y={12}>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-paper/15 pt-6 sm:grid-cols-4">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="label text-paper/40">{item.label}</dt>
                  <dd className="mt-2 text-sm text-paper/85">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </header>
  );
}
