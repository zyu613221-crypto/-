import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolio.js';

export default function Projects() {
  return (
    <section className="projects section-panel" id="projects">
      <div className="page-frame">
        <div className="section-heading wide-heading">
          <span>Selected Works</span>
          <h2>精选项目作品</h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <a href={project.href} aria-label={`Open ${project.title} detail`}>
                <img src={project.image} alt={`${project.title} project placeholder`} />
                <div className="project-meta">
                  <div>
                    <span>{project.category}</span>
                    <h3>{project.title}</h3>
                  </div>
                  <div className="project-action">
                    <span>{project.year}</span>
                    <ArrowUpRight size={22} />
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
