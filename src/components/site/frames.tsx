import { cn } from "@/lib/utils";

export function BrowserFrame({
  src,
  alt,
  url,
  className,
  priority,
}: {
  src: string;
  alt: string;
  url: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={cn("overflow-hidden rounded-3xl border border-white/10 bg-[#0a1511]", className)}>
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/4 px-4 py-2.5">
        <div className="flex gap-1.5">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div className="ml-1 flex-1 truncate rounded-md bg-white/8 px-3 py-1 font-mono text-[10px] text-white/45">
          {url}
        </div>
      </div>
      <img
        src={src}
        alt={alt}
        width={1280}
        height={800}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="aspect-[1280/800] w-full object-cover object-top"
      />
    </figure>
  );
}

export function PhoneFrame({
  src,
  alt,
  className,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-[32px] border border-white/15 bg-[#050c08] p-1.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        width={780}
        height={1688}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="aspect-[780/1688] w-full rounded-[24px] object-cover object-top"
      />
    </figure>
  );
}
