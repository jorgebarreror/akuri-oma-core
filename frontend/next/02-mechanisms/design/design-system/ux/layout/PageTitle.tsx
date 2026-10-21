export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="ux-page-title">
      <h1 className="ux-page-title__title">{title}</h1>
      {subtitle ? <p className="ux-page-title__subtitle">{subtitle}</p> : null}
    </header>
  );
}
