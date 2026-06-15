
export default function Section({ title, subtitle, children }:{
  title: string; subtitle?: string; children?: React.ReactNode;
}) {
  return (
    <section className="container py-16">
      <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
      {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}
