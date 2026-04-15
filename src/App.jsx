import './App.css';
import Footer from './components/Footer';
import Header from "./components/Header";
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from "./sections/Hero";
import Projects from './sections/Projects';
import Skills from './sections/Skills';

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        {/* Add others later */}
      </main>

      <Footer/>
    </div>
  );
}

export default App;