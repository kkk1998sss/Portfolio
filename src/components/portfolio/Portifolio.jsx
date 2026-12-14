import React, { useEffect, useState } from 'react';
import './portifolio.css';

const GITHUB_USERNAME = 'kkk1998sss';

const PROJECT_EXCLUSIONS = new Set([
  'kkk1998sss',
  'git-workshop-vit',
  'Myfirstgithub',
  'ObjectGraphVisualization',
  'demo-practice',
  'Portfolio',
]);

const VERCEL_PROJECTS = {
  portfolio: 'https://portfolio-sigma-eight-20.vercel.app',
  webinar: 'https://webinar-pearl.vercel.app',
  fitVilla: 'https://fit-villa.vercel.app',
  nyfio: 'https://nyfio.vercel.app',
  Firrki: 'https://firrki.vercel.app',
  mello: 'https://mello-two.vercel.app',
  'Interactive-map-with-population-based-coloring': 'https://interactive-map-with-population-based-coloring.vercel.app',
  Finance: 'https://finance-six-pi.vercel.app',
  'cricket-management': 'https://cricket-management-delta.vercel.app',
  'Coin-serin': 'https://coin-serin.vercel.app',
  'bg-remover': 'https://brbg-remover.vercel.app',
  'social-media-app': 'https://social-media-app-theta-seven.vercel.app',
  'Different-Components-Project-': 'https://different-components-project.vercel.app',
  'react-string-calculator': 'https://react-string-calculator.vercel.app',
  MusicStreaming: 'https://music-streaming-three.vercel.app',
};

const getCategory = (repository) => {
  const name = repository.name.toLowerCase();
  const language = (repository.language || '').toLowerCase();
  if (/ai|assistant|map|analytics|video|face|iot|finance|blockchain/.test(name)) return 'AI & Data';
  if (/python|data|karnataka|attendance/.test(name) || language === 'python') return 'AI & Data';
  if (/next|react|node|booking|social|music|coin|firrki|fitvilla|fitness|gym|webinar|cricket|finance/.test(name)) return 'Web';
  return 'Experiments';
};

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('All');
  const [projectStatus, setProjectStatus] = useState('Loading GitHub projects');
  const [previewProject, setPreviewProject] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadProjects = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, {
          headers: { Accept: 'application/vnd.github+json' },
        });

        if (!response.ok) throw new Error('GitHub project feed is unavailable');

        const repositories = await response.json();
        const visibleRepositories = repositories
          .filter((repository) => !repository.fork && !PROJECT_EXCLUSIONS.has(repository.name))
          .sort((first, second) => new Date(second.pushed_at) - new Date(first.pushed_at));

        const mappedProjects = visibleRepositories.map((repository) => {
          const demo = VERCEL_PROJECTS[repository.name] || repository.homepage || null;
          return {
            id: repository.id,
            name: repository.name,
            title: repository.name.replace(/[-_]/g, ' '),
            description: repository.description || 'Public project by Kundan Sharma.',
            github: repository.html_url,
            demo,
            tech: [repository.language || 'Repository', ...(repository.topics || [])].slice(0, 5),
            pushedAt: repository.pushed_at,
            category: getCategory(repository),
            image: `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${repository.name}`,
          };
        });

        if (!isMounted) return;
        setProjects(mappedProjects);
        setProjectStatus(mappedProjects.length ? '' : 'No public projects found');
      } catch (error) {
        if (!isMounted) return;
        setProjectStatus(error.message);
      }
    };

    loadProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProjects = projects.filter((project) =>
    activeFilter === 'All' || project.category === activeFilter,
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [activeFilter]);

  const activeProject = filteredProjects[activeIndex] || filteredProjects[0] || null;

  const moveProject = (direction) => {
    if (!filteredProjects.length) return;
    setActiveIndex((current) => (
      (current + direction + filteredProjects.length) % filteredProjects.length
    ));
  };

  const handleStageMove = (event) => {
    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty('--tilt-x', `${y * -7}deg`);
    stage.style.setProperty('--tilt-y', `${x * 9}deg`);
  };

  const resetStage = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  if (!activeProject) {
    return (
      <section id="portfolio">
        <h5>Selected Work</h5>
        <h2>Projects</h2>
        <p className="portfolio__status" role="status">{projectStatus}</p>
      </section>
    );
  }

  return (
    <section id="portfolio" className="portfolio-cinema">
      <h5>Selected Work</h5>
      <h2>Projects</h2>

      <div className="container portfolio-cinema__shell">
        <div className="portfolio-cinema__toolbar">
          {['All', 'Web', 'AI & Data', 'Experiments'].map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? 'is-active' : ''}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div
          className="portfolio-cinema__stage"
          onMouseMove={handleStageMove}
          onMouseLeave={resetStage}
        >
          <div className="portfolio-cinema__glow" />
          <div className="portfolio-cinema__screen">
            <img
              src={activeProject.image}
              alt={`${activeProject.title} project preview`}
              onError={(event) => {
                event.currentTarget.src = `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${activeProject.name}`;
              }}
            />
            <div className="portfolio-cinema__scanline" />
            <div className="portfolio-cinema__overlay">
              <span>{activeProject.category}</span>
              <h3>{activeProject.title}</h3>
              <p>{activeProject.description}</p>
              <div className="portfolio-cinema__details">
                <span>{activeProject.tech[0] || 'Repository'}</span>
                <span>Updated {new Date(activeProject.pushedAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                {activeProject.demo && <span>Live deployment</span>}
              </div>
              <div className="portfolio-cinema__actions">
                {activeProject.demo && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setPreviewProject(activeProject)}
                  >
                    Live Preview
                  </button>
                )}
                <a className="btn" href={activeProject.github} target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="portfolio-cinema__arrow portfolio-cinema__arrow--left"
            onClick={() => moveProject(-1)}
            aria-label="Previous project"
          >←</button>
          <button
            type="button"
            className="portfolio-cinema__arrow portfolio-cinema__arrow--right"
            onClick={() => moveProject(1)}
            aria-label="Next project"
          >→</button>
        </div>

        <div className="portfolio-cinema__rail" aria-label="Project list">
          {filteredProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className={index === activeIndex ? 'is-active' : ''}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              aria-label={`Show ${project.title}`}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{project.title}</strong>
              <small>{project.category}</small>
            </button>
          ))}
        </div>
      </div>

      {previewProject && (
        <div className="portfolio-preview" role="dialog" aria-modal="true" aria-label={`${previewProject.title} live preview`}>
          <button
            type="button"
            className="portfolio-preview__backdrop"
            onClick={() => setPreviewProject(null)}
            aria-label="Close preview"
          />
          <div className="portfolio-preview__window">
            <div className="portfolio-preview__bar">
              <div>
                <span>{previewProject.title}</span>
                <small>{previewProject.demo}</small>
              </div>
              <button type="button" onClick={() => setPreviewProject(null)} aria-label="Close preview">×</button>
            </div>
            <iframe
              title={`${previewProject.title} live preview`}
              src={previewProject.demo}
              loading="lazy"
            />
            <a className="btn btn-primary" href={previewProject.demo} target="_blank" rel="noreferrer">Open full screen</a>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;