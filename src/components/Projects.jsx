import { useState } from 'react';
import { categories, projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectDetail from './ProjectDetail';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const visible = filter === 'All' ? projects : projects.filter(project => project.category === filter);

  return (
    <>
      <section className="pad work-section" id="work">
        <div className="container">
          <div className="section-intro reveal">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2 className="h-serif">SELECTED WORK</h2>
            </div>
            <span className="section-index">02 / 07</span>
          </div>

          <div className="work-heading reveal">
            <p>Concepts, visualizations and documentation presented as a record of the design process.</p>
            <div className="filters" role="group" aria-label="Filter projects">
              {categories.map(category => (
                <button
                  type="button"
                  key={category}
                  className={filter === category ? 'active' : ''}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="work-grid">
            {visible.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} onOpen={setSelected} />
            ))}
          </div>
        </div>
      </section>
      <ProjectDetail project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
