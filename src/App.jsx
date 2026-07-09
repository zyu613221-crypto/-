import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Profile from './components/Profile.jsx';
import Projects from './components/Projects.jsx';
import Capabilities from './components/Capabilities.jsx';
import ContactFooter from './components/ContactFooter.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Profile />
        <Projects />
        <Capabilities />
        <ContactFooter />
      </main>
    </>
  );
}
