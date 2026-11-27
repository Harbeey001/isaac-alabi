const drawings = [
  ['/images/image-3.jpg', 'wide', 'Plans / dimensioned drawings'],
  ['/images/image-4.jpg', 'tall', 'Elevations / studies'],
  ['/images/image-5.jpg', 'half', '3D model / visualization'],
  ['/images/image-6.jpg', 'half', 'Sections / coordination'],
];

export default function Drawings() {
  return (
    <section className="pad drawings" id="drawings">
      <div className="container">
        <div className="section-intro reveal">
          <div><p className="eyebrow">Technical</p><h2 className="h-serif">DRAWINGS, MODELS &amp; VISUALS</h2></div>
          <span className="section-index">06 / 07</span>
        </div>
        <div className="drawings-intro reveal">
          <p>Different project stages call for different forms of communication. This is where plans, models, renders and diagrams work together.</p>
        </div>
        <div className="dw-grid">
          {drawings.map(([src, className, caption]) => (
            <figure className={`dw ${className} reveal`} key={caption}>
              <img src={src} alt={caption} loading="lazy" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
