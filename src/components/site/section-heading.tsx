import { Reveal } from "@/components/site/reveal";

/** Consistent section header used across pages: eyebrow, title, copy. */
export function SectionHeading({
  eyebrow,
  title,
  accentTitle,
  copy,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  copy?: string;
  align?: "left" | "between";
}) {
  return (
    <Reveal
      className={
        align === "between"
          ? "flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          : undefined
      }
    >
      <div className={align === "between" ? undefined : "max-w-2xl"}>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">{eyebrow}</p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
          {accentTitle && (
            <>
              {" "}
              <span className="font-display italic tracking-normal text-mint">{accentTitle}</span>
            </>
          )}
        </h2>
        {align === "between" && copy && (
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">{copy}</p>
        )}
      </div>
      {align === "left" && copy && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {copy}
        </p>
      )}
    </Reveal>
  );
}
