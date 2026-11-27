import SectionLabel from "./SectionLabel";

function PageHeader({
  number,
  label,
  title,
  subtitle,
}) {
  return (
    <header className="page-header">

      <SectionLabel>
        {number} / {label}
      </SectionLabel>

      <div className="page-header-grid">

        <h1>
          {title}
        </h1>

        <p>
          {subtitle}
        </p>

      </div>

    </header>
  );
}

export default PageHeader;