import React, { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
    const updateShift = () => {
      document.documentElement.style.setProperty(
        '--scroll-shift',
        String(Math.min(window.scrollY * 0.12, 90)),
      );
    };

    updateShift();
    window.addEventListener('scroll', updateShift, { passive: true });
    return () => window.removeEventListener('scroll', updateShift);
  }, []);

  return (
    <section className="hero cover-hero section-full" id="hero" aria-label="Portfolio cover">
      <div className="cover-bg" aria-hidden="true" />

      <div className="cover-frame page-frame">
        <div className="cover-top">
          <div>
            <span>2020-2026</span>
            <strong>作品集展示</strong>
          </div>
          <strong>B端设计 / G端设计 / 数据大屏 / AIGC</strong>
        </div>

        <div className="cover-title" aria-label="Design Portfolio">
          <span className="cover-outline">DESIGN</span>
          <span className="cover-script">Portfolio</span>
        </div>

        <div className="cover-bottom">
          <span>Tel:18371163506</span>
          <span>Mail:Z18371163506@163.com</span>
          <span>求职方向:UI/UX设计师</span>
        </div>
      </div>
    </section>
  );
}
