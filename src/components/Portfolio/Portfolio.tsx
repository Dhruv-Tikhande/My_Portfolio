import React, { useState, useMemo, useEffect } from 'react';
import { Filter, X } from 'lucide-react';
import { projects, Project } from '../../data/projects';
import './Portfolio.css';

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleSkillFilterChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ filter: string }>;
      if (customEvent.detail && customEvent.detail.filter) {
        setActiveFilter(customEvent.detail.filter);
      }
    };

    window.addEventListener('skillFilterChange', handleSkillFilterChange as EventListener);
    return () => {
      window.removeEventListener('skillFilterChange', handleSkillFilterChange as EventListener);
    };
  }, []);

  const categories = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'web', label: 'Web Apps', count: projects.filter(p => p.categories.includes('web')).length },
    { id: 'ml', label: 'ML & AI', count: projects.filter(p => p.categories.includes('ml')).length },
    { id: 'software', label: 'Software', count: projects.filter(p => p.categories.includes('software')).length },
    { id: 'game', label: 'Games', count: projects.filter(p => p.categories.includes('game')).length },
    { id: 'demo', label: 'Live Demo', count: projects.filter(p => p.categories.includes('demo')).length }
  ];

  const filteredProjects = useMemo(() => {
    return activeFilter === 'all'
      ? projects
      : projects.filter(project => project.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <header className="portfolio__header">
          <h2 className="portfolio__title">My Projects</h2>
          <p className="portfolio__subtitle">
            Selected projects showcasing my skills in software development and machine learning.
          </p>
        </header>

        <div className="portfolio__filters">
          <div className="filters">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`filter-btn ${activeFilter === category.id ? 'filter-btn--active' : ''}`}
              >
                <Filter size={16} />
                <span>{category.label}</span>
                <span className="filter-count">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio__grid">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="project-card"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-card__image">
                {project.image && <img src={project.image} alt={project.title} />}
              </div>

              <div className="project-card__content">
                <div className="project-card__tags">
                  <span className="tag">{project.origin}</span>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>
                <div className="project-card__tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div className="project-modal">
          <div className="project-modal__overlay" onClick={() => setSelectedProject(null)} />
          <div className="project-modal__content">
            <button className="project-modal__close" onClick={() => setSelectedProject(null)}>
              <X size={22} />
            </button>

            <div className="project-modal__layout">
              <div className="project-modal__media">
                {selectedProject.video ? (
                  <video src={selectedProject.video} autoPlay muted loop controls />
                ) : (
                  selectedProject.image && <img src={selectedProject.image} alt={selectedProject.title} />
                )}
              </div>

              <div className="project-modal__info">
                <div className="project-modal__tags">
                  <span>{selectedProject.origin}</span>
                </div>
                <h3>{selectedProject.title}</h3>
                <p>{selectedProject.description}</p>

                <div className="project-modal__how-i-built">
                  <h4>How I Built It</h4>
                  <p>{selectedProject.howIBuilt}</p>
                </div>

                <div className="project-modal__tags">
                  {selectedProject.tags.map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {selectedProject.highlights && (
                  <ul className="project-modal__highlights">
                    {selectedProject.highlights.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                )}

                <div className="project-modal__actions">
                  {selectedProject.projectUrl && (
                    <a href={selectedProject.projectUrl} target="_blank" rel="noreferrer">
                      Live Project
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer">
                      GitHub Repo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
