import gear from "../../assets/images/tepat-gear.png";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
  href?: string;
}

/** The shop's own gear mark with its name set beside it. */
export function Logo({ tone = "light", className = "", href = "/" }: LogoProps) {
  const dark = tone === "dark";

  return (
    <a
      href={href}
      className={`inline-flex shrink-0 items-center gap-3 ${className}`}
      aria-label="Tepat Supplier Tools, kembali ke beranda"
    >
      <span className={`flex size-11 shrink-0 items-center justify-center ${dark ? "bg-white p-1" : ""}`}>
        <img src={gear} alt="" width={44} height={44} className="size-full object-contain" />
      </span>
      <span className={`flex flex-col ${dark ? "text-white" : "text-graphite"}`}>
        <span className="font-display text-xl font-extrabold leading-none tracking-[0.06em]">TEPAT</span>
        <span
          className={`mt-1 whitespace-nowrap text-[9px] font-bold leading-none tracking-[0.22em] ${
            dark ? "text-white/60" : "text-graphite/65"
          }`}
        >
          SUPPLIER TOOLS
        </span>
      </span>
    </a>
  );
}
