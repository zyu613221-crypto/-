import React from 'react';
import { profileIntro } from '../data/portfolio.js';

export default function Profile() {
  return (
    <section className="profile section-panel" id="profile">
      <div className="page-frame profile-who">
        <h2 className="profile-title">{profileIntro.eyebrow}</h2>

        <div className="profile-hero">
          <div className="profile-photo">
            <img src={profileIntro.image} alt="周钰个人照片" />
          </div>

          <div className="profile-right">
            <div className="profile-copy">
              <h3>{profileIntro.name}</h3>
              <p className="profile-role">{profileIntro.role}</p>
              <p className="profile-traits">{profileIntro.traits}</p>
            </div>

            <div className="profile-stats" aria-label="项目数据">
              {profileIntro.metrics.map((item) => (
                <div className="profile-stat" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="profile-intro">
              <h4>「{profileIntro.introTitle}」</h4>
              <p>
                {profileIntro.introParts.map((part, index) => (
                  <span className={part.highlight ? 'text-highlight' : undefined} key={`${part.text}-${index}`}>
                    {part.text}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        <div className="experience-block">
          <h3>「{profileIntro.experienceTitle}」</h3>
          <div className="experience-line" aria-hidden="true">
            {profileIntro.experiences.map((item) => (
              <span key={item.period} />
            ))}
          </div>
          <div className="experience-grid">
            {profileIntro.experiences.map((item) => (
              <article className="experience-item" key={item.period}>
                <time>{item.period}</time>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
