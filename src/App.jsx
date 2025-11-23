import './App.css';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from './components/Contact';
import About from './components/about';
function App() {
  return (
    <div className="App">
      <Navbar />  {/* Added Navbar */}
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
}

export default App;
