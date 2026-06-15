// put this above your section (same file) or in components/ServiceCard.tsx
type ServiceCardProps = {
  title: string;
  desc: string;
  href: string;
  icon: string; // path to an svg/png in /public/icons
};


export default function ServiceCard({ title, desc, href, icon }: ServiceCardProps) {
  return (
    <a href={href} className="group block surface p-6 hover:shadow-lg transition-shadow duration-200">
      <div className="h-10 w-10 rounded-xl bg-slate-100 grid place-content-center">
        <img src={icon} alt="" className="h-5 w-5 opacity-70 group-hover:opacity-100 transition" />
      </div>

      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-slate-600">{desc}</p>

      <span className="mt-4 inline-flex items-center gap-1 text-brand-600">
        Learn more <span>→</span>
      </span>
    </a>
  );
}