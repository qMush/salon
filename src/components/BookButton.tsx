import { waLink } from "@/lib/site";

type Props = {
  /** what to book, in accusative: «маникюр с покрытием» */
  service?: string;
  children?: React.ReactNode;
  variant?: "solid" | "line" | "text";
  className?: string;
};

/** «Записаться» → WhatsApp with «Здравствуйте, хочу записаться на …» */
export function BookButton({ service, children = "Записаться", variant = "solid", className = "" }: Props) {
  const label = service ? `Записаться на ${service} через WhatsApp` : "Записаться через WhatsApp";
  if (variant === "text") {
    return (
      <a href={waLink(service)} target="_blank" rel="noopener noreferrer" aria-label={label}
        className={`group inline-flex items-center gap-3 text-[0.72rem] uppercase tracking-widest2 text-plum ${className}`}>
        <span className="relative">
          {children}
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 ease-silk group-hover:scale-x-100" />
        </span>
        <span className="transition-transform duration-700 ease-silk group-hover:translate-x-1">→</span>
      </a>
    );
  }
  const solid = variant === "solid";
  return (
    <a
      href={waLink(service)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full border px-8 py-4 text-[0.7rem] uppercase tracking-widest2 transition-colors duration-700 ease-silk ${
        solid ? "border-plum bg-plum text-cream hover:text-plum" : "border-gold/70 text-plum hover:text-cream"
      } ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-full rounded-[50%] transition-[transform,border-radius] duration-700 ease-silk group-hover:translate-y-0 group-hover:rounded-none ${
          solid ? "bg-lavender-soft" : "bg-plum"
        }`}
      />
      <span className="relative">{children}</span>
    </a>
  );
}
