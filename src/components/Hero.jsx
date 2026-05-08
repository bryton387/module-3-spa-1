const Hero = ({ totalProjects, visibleProjects }) => {
  return (
    <header className="hero">
      <div className="hero-copy">
        <p className="hero-kicker">Portfolio Platform</p>
        <h1>Showcase projects with a clean, interactive React SPA.</h1>
        <p className="hero-description">
          Add work, search instantly, and keep your portfolio organized with
          reusable components and responsive design.
        </p>
      </div>
      <div className="hero-highlight">
        <span className="hero-stat-number">{visibleProjects}</span>
        <span className="hero-stat-label">Projects currently visible</span>
        <span className="hero-stat-detail">{totalProjects} total saved</span>
      </div>
    </header>
  );
};

export default Hero;
