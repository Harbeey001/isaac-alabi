const services = [
  ['01', 'Architectural design', 'Concept studies, spatial planning and design development for new-build and renovation projects.'],
  ['02', 'Residential design', 'Plans and design development for homes shaped around site, lifestyle and practical use.'],
  ['03', 'Commercial design', 'Clear planning and presentation for offices, retail and other commercial environments.'],
  ['04', '3D visualization', 'Architectural models and rendered views that make a proposal easy to understand before construction.'],
  ['05', 'Technical documentation', 'Plans, elevations, sections and coordinated drawing packages for design communication.'],
  ['06', 'Interior architecture', 'Interior layouts, material direction and visual studies developed as part of the wider architectural idea.'],
];

export default function Services() {
  return (
    <section className="pad services" id="services">
      <div className="container">
        <div className="section-intro reveal">
          <div><p className="eyebrow">Services</p><h2 className="h-serif">WHAT I DO</h2></div>
          <span className="section-index">03 / 07</span>
        </div>
        <div className="services-list">
          {services.map(([number, title, text]) => (
            <article className="service-row reveal" key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="service-arrow">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
