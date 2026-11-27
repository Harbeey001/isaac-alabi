const focus = [
  'Residential architecture',
  'Commercial design',
  '3D visualization',
  'Technical documentation',
];

export default function About() {
  return (
    <section className="pad about" id="about">
      <div className="container">
        <div className="section-intro section-intro--about">
          <p className="eyebrow reveal">Profile</p>
          <span className="section-index reveal">01 / 07</span>
        </div>

        <div className="about-grid">
          <figure className="about-img reveal">
            <img src="/images/image-2.jpg" alt="Architectural interior study" loading="lazy" />
            <figcaption>Selected interior study</figcaption>
          </figure>

          <div className="about-copy">
            <h2 className="h-serif reveal">DESIGN WITH CLARITY. DRAW WITH PURPOSE.</h2>
            <p className="lead reveal">
              Architectural design is approached as both a creative and technical discipline — from the first idea through to the drawings and visuals that communicate it.
            </p>
            <p className="reveal">
              The work focuses on clear planning, proportion, material decisions and strong presentation. Each project is developed around its site, brief and intended use rather than a fixed visual formula.
            </p>
            <div className="about-meta reveal">
              <div>
                <span>Based in</span>
                <strong>Lagos, Nigeria</strong>
              </div>
              <div>
                <span>Available for</span>
                <strong>Remote &amp; freelance work</strong>
              </div>
            </div>
            <div className="focus-list reveal">
              {focus.map((item, index) => (
                <span key={item}><b>{String(index + 1).padStart(2, '0')}</b>{item}</span>
              ))}
            </div>
            <a className="link-arrow reveal" href="#contact">Discuss a project <span>↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
