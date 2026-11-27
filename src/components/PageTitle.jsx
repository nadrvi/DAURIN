export default function PageTitle({ eyebrow, title, subtitle, aside }) {
  return (
    <section className="page-title-row">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {aside}
    </section>
  );
}
