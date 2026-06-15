import Image from "next/image";
import Link from "next/link";

type Props = {
  eyebrow?: string;
  title: string;
  body: string;
  cta?: { href: string; label: string };
  image: { src: string; alt: string; priority?: boolean };
  reverse?: boolean;        // image on the right by default; set true to put image left
  theme?: string;           // e.g., "theme-azure", "theme-indigo", or gradient classes
  glow?: boolean;           // adds subtle AI glow on the image frame
};

export default function Showcase({
  eyebrow, title, body, cta, image, reverse = false, theme = "", glow = false
}: Props) {
  return (
    <section className={`section ${theme}`}>
      <div className="container">
        <div className={`grid items-center gap-10 md:gap-14 md:grid-cols-2 ${reverse ? "md:[&>div:first-child]:order-2" : ""}`}>
          {/* Text */}
          <div>
            {eyebrow && <div className="pill mb-3">{eyebrow}</div>}
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--brand-ink)]">{title}</h2>
            <p className="mt-3 text-[var(--brand-mute)] max-w-prose">{body}</p>
            {cta && (
              <div className="mt-6">
                <Link href={cta.href} className="btn-glow">{cta.label}</Link>
              </div>
            )}
          </div>

          {/* Image */}
          <div className={`img-frame ${glow ? "img-glow" : ""} img-shadow`}>
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority={image.priority}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
