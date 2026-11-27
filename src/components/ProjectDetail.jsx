import { useEffect } from 'react';

export default function ProjectDetail({ project, onClose }) {
  useEffect(() => {
    document.body.classList.toggle('no-scroll', Boolean(project));
    const handleKey = event => event.key === 'Escape' && onClose();
    if (project) window.addEventListener('keydown', handleKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="project-page open" role="dialog" aria-modal="true" aria-label={`${project.title} case study`}>
      <div className="pp-inner">
        <div className="pp-top">
          <span className="eyebrow">Case study</span>
          <button className="pp-close" type="button" onClick={onClose}>Close <span>×</span></button>
        </div>

        <div className="pp-title-row">
          <div>
            <p className="project-kicker">{project.category}</p>
            <h2 className="h-serif">{project.title}</h2>
          </div>
          <p>{project.location} · {project.year}</p>
        </div>

        <figure className="pp-hero">
          <img src={project.image} alt={project.title} />
        </figure>

        <div className="pp-layout">
          <article className="pp-body">
            <div className="case-intro">
              <span>Overview</span>
              <p>{project.description}</p>
            </div>

            <div className="case-sections">
              <section><span>01</span><div><h3>Design direction</h3><p>{project.concept}</p></div></section>
              <section><span>02</span><div><h3>Project considerations</h3><p>{project.challenges}</p></div></section>
              <section><span>03</span><div><h3>Response</h3><p>{project.solution}</p></div></section>
            </div>

            <div className="pp-gallery">
              {project.gallery.map((image, index) => (
                <figure key={`${image}-${index}`} className={index === 0 ? 'wide' : ''}>
                  <img src={image} alt={`${project.title} view ${index + 1}`} loading="lazy" />
                </figure>
              ))}
            </div>

            <div className="pp-plans">
              <div className="case-heading"><span>Documentation</span><h3>Drawings &amp; supporting material</h3></div>
              <div className="plan-grid">
                {project.plans.map((image, index) => (
                  <figure key={`${image}-${index}`}>
                    <img src={image} alt={`${project.title} drawing ${index + 1}`} loading="lazy" />
                    <figcaption>{index === 0 ? 'Plan / elevation' : 'Technical drawing'}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </article>

          <aside className="pp-panel">
            <p>Project information</p>
            <dl>
              <div><dt>Project</dt><dd>{project.title}</dd></div>
              <div><dt>Location</dt><dd>{project.location}</dd></div>
              <div><dt>Type</dt><dd>{project.category}</dd></div>
              <div><dt>Year</dt><dd>{project.year}</dd></div>
              <div><dt>Scope</dt><dd>{project.services}</dd></div>
            </dl>
            <a href="#contact" onClick={onClose} className="btn pp-contact">Discuss a similar project <span>↗</span></a>
          </aside>
        </div>

        <button className="pp-next" type="button" onClick={onClose}>
          <span>Return to portfolio</span>
          <strong>All selected work ↗</strong>
        </button>
      </div>
    </div>
  );
}
