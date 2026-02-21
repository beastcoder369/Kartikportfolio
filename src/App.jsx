import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import UpcomingProjects from './pages/UpcomingProjects';
import Contact from './pages/Contact';
import AIChat from './components/AIChat';
import './App.css';

function App() {
  return (
    <div className="relative w-full overflow-x-hidden">
      <Navbar />
      <Home />
      <About />
      <Projects />
      <UpcomingProjects />
      <Contact />
      <AIChat />

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-indigo-900 border-t border-purple-500/30 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-300 mb-2">
            Built with ❤️ using React, Three.js, Tailwind CSS & Framer Motion
          </p>
          <p className="text-gray-400 text-sm">
            © 2026 Kartik. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
