import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BlogPage from './components/BlogPage';
import ArticlePage from './components/ArticlePage';
import WhatsAppButton from './components/WhatsAppButton';
import LangDock from './components/LangDock';
import { getSeo, SITE_URL } from './seo';

const Home = () => (
  <>
    <Hero />
    <About />
    <Skills />
    <Experience />
    <Projects />
    <Certifications />
    <Testimonials />
    <Blog />
    <Contact />
  </>
);

// À chaque navigation : on va à la section demandée (#contact…), sinon en haut de page.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

// Navigation côté navigateur : titre, description et URL canonique suivent la page affichée
// (les pages prérendues les ont déjà dans leur HTML).
const SeoManager = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = getSeo(pathname.replace(/\/+$/, '') || '/');
    if (!seo) return;
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', seo.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + seo.path);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <>
      <ScrollManager />
      <SeoManager />
      <div className="bg-[#0A0A0A] text-white min-h-screen">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<ArticlePage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <LangDock />
      </div>
    </>
  );
}

export default App;
