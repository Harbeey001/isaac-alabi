const tools = [
  ['CAD / BIM', 'AutoCAD', 'Drafting and documentation'],
  ['CAD / BIM', 'Revit', 'BIM and coordinated modelling'],
  ['Modelling', 'SketchUp', 'Concept and massing studies'],
  ['Visualization', 'Lumion', 'Architectural rendering'],
  ['Visualization', 'Enscape', 'Real-time visualisation'],
  ['Visualization', 'V-Ray', 'Photorealistic rendering'],
  ['Graphics', 'Photoshop', 'Post-production and presentation'],
  ['Graphics', 'Illustrator', 'Diagrams and layout graphics'],
];

export default function Tools() {
  return (
    <section className="pad tools" id="tools">
      <div className="container">
        <div className="section-intro reveal">
          <div><p className="eyebrow">Workflow</p><h2 className="h-serif">TOOLS &amp; OUTPUT</h2></div>
          <span className="section-index">05 / 07</span>
        </div>
        <div className="tools-heading reveal">
          <p>Software is part of the workflow, not the portfolio. The emphasis stays on the quality and clarity of the final work.</p>
        </div>
        <div className="tools-grid">
          {tools.map(([category, name, description]) => (
            <div className="tool reveal" key={name}>
              <span>{category}</span><strong>{name}</strong><small>{description}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
