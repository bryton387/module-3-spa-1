const SectionCard = ({ title, subtitle, children, className = '' }) => {
  return (
    <section className={`section-card ${className}`.trim()}>
      {(title || subtitle) && (
        <div className="section-heading">
          {title && <h2>{title}</h2>}
          {subtitle && <p>{subtitle}</p>}
        </div>
      )}
      {children}
    </section>
  );
};

export default SectionCard;
