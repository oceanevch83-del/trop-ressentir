import { useEffect } from 'react';
import { AppProvider } from './state';
import { startDepth } from './hooks/depth';
import OceanCanvas from './components/OceanCanvas';
import Intro from './components/Intro';
import Chrome from './components/Chrome';
import Panels from './components/Panels';
import Prologue from './chapters/Prologue';
import Chapter1 from './chapters/Chapter1';
import Chapter2 from './chapters/Chapter2';
import Chapter3 from './chapters/Chapter3';
import Chapter4 from './chapters/Chapter4';
import Chapter5 from './chapters/Chapter5';
import Chapter6 from './chapters/Chapter6';
import Chapter7 from './chapters/Chapter7';
import Fin from './chapters/Fin';

function Documentary() {
  useEffect(() => {
    startDepth();
    // Ouverture directe d'un chapitre via l'URL (#chapitre-3)
    const id = window.location.hash.slice(1);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 300);
  }, []);

  return (
    <>
      <a className="skip-link" href="#prologue">Aller au contenu</a>
      <OceanCanvas />
      <Chrome />
      <main>
        <Intro />
        <Prologue />
        <Chapter1 />
        <Chapter2 />
        <Chapter3 />
        <Chapter4 />
        <Chapter5 />
        <Chapter6 />
        <Chapter7 />
        <Fin />
      </main>
      <Panels />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Documentary />
    </AppProvider>
  );
}
