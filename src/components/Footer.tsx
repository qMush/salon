import { instagramUrl, site } from "@/lib/site";

export function Footer() {
  return (
    <footer data-bg="#EFE5E9" className="relative overflow-hidden pb-10 pt-10">
      <div className="container-x">
        <span className="gold-line w-full" />
        <p aria-hidden data-reveal className="display select-none py-8 text-center text-[clamp(5rem,24vw,24rem)] italic leading-[0.8] text-lavender/40">
          {site.name}
        </p>
        <div className="flex flex-col gap-4 text-[0.75rem] text-plum-soft md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Салон красоты «{site.name}», {site.city}</span>
          <span className="flex gap-6">
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-plum">Instagram</a>
            <a href={site.phoneHref} className="hover:text-plum">{site.phone}</a>
          </span>
          <span>Фото: Unsplash</span>
        </div>
      </div>
    </footer>
  );
}
