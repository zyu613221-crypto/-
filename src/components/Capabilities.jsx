import React from 'react';
import { capabilities } from '../data/portfolio.js';

export default function Capabilities() {
  return (
    <section className="capabilities section-panel" id="capabilities">
      <div className="page-frame">
        <div className="section-heading wide-heading">
          <span>Capabilities</span>
          <h2>专业能力优势</h2>
        </div>

        <div className="capability-grid">
          {capabilities.map(({ title, description, icon: Icon }) => (
            <article className="capability-card" key={title}>
              <div className="capability-icon">
                <Icon size={24} strokeWidth={1.5} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
