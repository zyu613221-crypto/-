import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { designer, footerChannels } from '../data/portfolio.js';

export default function ContactFooter() {
  return (
    <footer className="contact-footer section-full" id="contact">
      <div className="page-frame footer-inner">
        <div className="footer-statement">
          <span>Contact</span>
          <h2>Let's shape a quieter, smarter digital experience.</h2>
          <p>开放 AI 产品体验、品牌数字化、复杂后台与动效系统相关合作。</p>
        </div>

        <div className="footer-grid">
          {footerChannels.map(({ label, value, href, icon: Icon }) => (
            <a className="footer-channel" href={href} key={label}>
              <Icon size={21} strokeWidth={1.55} />
              <span>{label}</span>
              <strong>{value}</strong>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </div>

        <div className="footer-bottom">
          <span>{designer.name} Portfolio System</span>
          <div>
            {designer.social.map((item) => (
              <a href={item.href} key={item.label} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
