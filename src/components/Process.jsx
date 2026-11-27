const steps = [
  ['01', 'Brief', 'Define the project, site conditions, requirements, priorities and expected deliverables.'],
  ['02', 'Concept', 'Test the planning and architectural direction through sketches, references and early studies.'],
  ['03', 'Development', 'Resolve layouts, materials, proportions and the level of detail required for the project.'],
  ['04', 'Presentation', 'Build the drawings and visual material needed to communicate the proposal clearly.'],
  ['05', 'Delivery', 'Organize the agreed drawing, model or visualization package for the next stage of the project.'],
];

export default function Process() {
  return (
    <section className="pad process" id="process">
      <div className="container">
        <div className="section-intro reveal">
          <div><p className="eyebrow">Process</p><h2 className="h-serif">A CLEARER WAY TO WORK</h2></div>
          <span className="section-index">04 / 07</span>
        </div>
        <p className="process-lead reveal">The workflow changes with the project, but the principle stays the same: understand the brief first, then develop only what the project needs.</p>
        <div className="process-list">
          {steps.map(([number, title, text]) => (
            <article className="process-row reveal" key={number}>
              <span className="process-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
