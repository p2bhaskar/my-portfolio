import { useState, useEffect } from 'react';
import { Menu, X, Home, User, Briefcase, Mail, Github, Linkedin } from 'lucide-react';

// Navigation Component
const Navigation = ({ isOpen, setIsOpen, currentPath, setCurrentPath }) => {
  const navLinks = [
    { path: '', label: 'Home', icon: Home },
    { path: 'about', label: 'About', icon: User },
    { path: 'projects', label: 'Projects', icon: Briefcase },
    { path: 'contact', label: 'Contact', icon: Mail }
  ];

  const handleClick = (path) => {
    window.location.hash = path;
    setCurrentPath(path);
    setIsOpen(false);
  };

  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <button onClick={() => handleClick('')} className="text-2xl font-bold cursor-pointer">
            My Portfolio
          </button>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="hidden md:flex space-x-6">
            {navLinks.map(link => {
              const Icon = link.icon;
              return (
                <button
                  key={link.path}
                  onClick={() => handleClick(link.path)}
                  className="flex items-center gap-2 hover:text-blue-400 transition cursor-pointer"
                >
                  <Icon size={18} />
                  {link.label}
                </button>
              );
            })}
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            {navLinks.map(link => {
              const Icon = link.icon;
              return (
                <button
                  key={link.path}
                  onClick={() => handleClick(link.path)}
                  className="flex items-center gap-2 py-2 hover:text-blue-400 transition w-full text-left"
                >
                  <Icon size={18} />
                  {link.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
};

// Home Page
const HomePage = ({ setCurrentPath }) => {
  const navigate = (path) => {
    window.location.hash = path;
    setCurrentPath(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-slate-900 mb-4">
          Hello, I'm <span className="text-blue-600">John Doe</span>
        </h1>
        <p className="text-2xl text-slate-600 mb-8">Full Stack Developer</p>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-8">
          Passionate about creating beautiful and functional web applications
        </p>
        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => navigate('projects')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition cursor-pointer"
          >
            View Projects
          </button>
          <button 
            onClick={() => navigate('contact')}
            className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition cursor-pointer"
          >
            Contact Me
          </button>
        </div>
      </div>
    </div>
  );
};

// About Page
const AboutPage = () => (
  <div className="min-h-screen bg-gray-50 py-12 px-4">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-slate-900 mb-8">About Me</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-semibold mb-4">Background</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          I'm a passionate full-stack developer with 3+ years of experience building web applications. 
          I love turning complex problems into simple, beautiful, and intuitive solutions.
        </p>
        <p className="text-slate-600 leading-relaxed">
          When I'm not coding, you can find me exploring new technologies, contributing to open-source 
          projects, or enjoying a good cup of coffee.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold mb-4">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {['React', 'JavaScript', 'Node.js', 'Python', 'CSS/Tailwind', 'Git'].map(skill => (
            <div key={skill} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg text-center">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Projects Page
const ProjectsPage = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with cart, payment integration, and admin dashboard.',
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      title: 'Weather App',
      description: 'Real-time weather application with geolocation and 7-day forecast.',
      tech: ['React', 'API Integration', 'CSS']
    },
    {
      title: 'Task Manager',
      description: 'Productivity app with drag-and-drop functionality and cloud sync.',
      tech: ['React', 'Firebase', 'Tailwind']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">My Projects</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
              <p className="text-slate-600 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(tech => (
                  <span key={tech} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Contact Page
const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Get In Touch</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div>
            <div className="mb-4">
              <label className="block text-slate-700 mb-2">Name</label>
              <input 
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-slate-700 mb-2">Email</label>
              <input 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-slate-700 mb-2">Message</label>
              <textarea 
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
            
            <button 
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Send Message
            </button>
            
            {submitted && (
              <div className="mt-4 bg-green-100 text-green-700 p-3 rounded-lg">
                Message sent successfully!
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-4">Connect With Me</h2>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-600 hover:text-blue-600">
              <Github size={24} />
              <span>GitHub</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-600 hover:text-blue-600">
              <Linkedin size={24} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    // Get initial path from hash
    const hash = window.location.hash.slice(1);
    setCurrentPath(hash || '');

    // Listen for hash changes
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      setCurrentPath(hash || '');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation 
        isOpen={menuOpen} 
        setIsOpen={setMenuOpen}
        currentPath={currentPath}
        setCurrentPath={setCurrentPath}
      />
      
      {currentPath === '' && <HomePage setCurrentPath={setCurrentPath} />}
      {currentPath === 'about' && <AboutPage />}
      {currentPath === 'projects' && <ProjectsPage />}
      {currentPath === 'contact' && <ContactPage />}
    </div>
  );
}