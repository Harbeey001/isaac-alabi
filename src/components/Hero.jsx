export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow fade-up d1">Architectural designer / Nigeria</p>
          <h1 className="h-serif fade-up d2">
            Spaces that are <em>considered.</em>
            <br />Drawings that are clear.
          </h1>
          <p className="hero-sub fade-up d3">
            Architectural design, visualization and technical documentation for residential and commercial projects.
          </p>
          <div className="hero-cta fade-up d4">
            <a href="#work" className="btn">View selected work <span>↗</span></a>
            <a href="#contact" className="text-link">Start a conversation <span>↗</span></a>
          </div>
        </div>

        <div className="hero-visual fade-up d3">
          <div className="hero-frame">
            <img src="/images/image-1.jpg" alt="Contemporary residential architectural visualization" fetchPriority="high" />
          </div>
          <div className="hero-caption">
            <span>01</span>
            <div>
              <strong>Urban Villa</strong>
              <small>Residential study · Ibadan</small>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-footer container">
        <span>Selected work / 2025—2026</span>
        <a href="#work">Explore the portfolio <span>↓</span></a>
      </div>
    </section>
  );
}
