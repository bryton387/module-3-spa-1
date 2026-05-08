const PortfolioStats = ({ totalProjects, filteredProjects, categoriesCount }) => {
  const stats = [
    { label: 'Total Projects', value: totalProjects },
    { label: 'Visible Results', value: filteredProjects },
    { label: 'Categories', value: categoriesCount }
  ];

  return (
    <section className="stats-grid" aria-label="Portfolio statistics">
      {stats.map((stat) => (
        <article key={stat.label} className="stat-card">
          <span className="stat-value">{stat.value}</span>
          <span className="stat-label">{stat.label}</span>
        </article>
      ))}
    </section>
  );
};

export default PortfolioStats;
