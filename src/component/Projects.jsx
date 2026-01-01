import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import weather from "../image/weather.jpg"
import ecom from "../image/download.jpg"
import task from "../image/task.jpg"
import music from "../image/music.jpg"
import port from "../image/port.jpg"
import blog from "../image/blog.jpg"

function Projects() {
  const [filter, setFilter] = useState('all');
  const [titleRef, titleVisible] = useScrollAnimation(0.3);
  const [filterRef, filterVisible] = useScrollAnimation(0.3);
  const [gridRef, gridVisible] = useScrollAnimation(0.3);
  const [ctaRef, ctaVisible] = useScrollAnimation(0.3);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce website with React, Node.js, and MongoDB. Features include user authentication, payment integration, and admin dashboard.',
      image: ecom,
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/username/ecommerce',
      live: 'https://ecommerce-demo.netlify.app',
      category: 'fullstack'
    },
    {
      id: 2,
      title: 'Weather App',
      description: 'A responsive weather application using OpenWeatherMap API. Displays current weather and 5-day forecast with beautiful animations.',
      image: weather,
      technologies: ['React', 'CSS3', 'API'],
      github: 'https://github.com/username/weather-app',
      live: 'https://weather-app-demo.netlify.app',
      category: 'frontend'
    },
    {
      id: 3,
      title: 'Task Management Tool',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      image: task,
      technologies: ['React', 'Firebase', 'Tailwind CSS'],
      github: 'https://github.com/username/task-manager',
      live: 'https://taskmanager-demo.netlify.app',
      category: 'fullstack'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website showcasing projects with smooth animations and interactive elements.',
      image: port,
      technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
      github: 'https://github.com/username/portfolio',
      live: 'https://portfolio-demo.netlify.app',
      category: 'frontend'
    },
    {
      id: 5,
      title: 'Blog Platform',
      description: 'A full-featured blog platform with markdown support, comments, and user management system.',
      image: blog,
      technologies: ['Next.js', 'Prisma', 'PostgreSQL'],
      github: 'https://github.com/username/blog-platform',
      live: 'https://blog-demo.vercel.app',
      category: 'fullstack'
    },
    {
      id: 6,
      title: 'Music Player',
      description: 'A sleek music player with playlist management, audio visualization, and offline playback capabilities.',
      image: music,
      technologies: ['React', 'Web Audio API', 'IndexedDB'],
      github: 'https://github.com/username/music-player',
      live: 'https://music-player-demo.netlify.app',
      category: 'frontend'
    }
  ];

  const filteredProjects = filter === 'all' ? projects : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="pt-10 pb-20 text-white md:bg-linear-to-r from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4">
        <h2 ref={titleRef} className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>My Projects</h2>

        {/* Filter Buttons */}
        <div ref={filterRef} className={`flex justify-center mb-12 transition-all duration-1000 delay-200 ${filterVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                filter === 'all' 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              All Projects
            </button>
            <button
              onClick={() => setFilter('frontend')}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                filter === 'frontend' 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Frontend
            </button>
            <button
              onClick={() => setFilter('fullstack')}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                filter === 'fullstack' 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Full Stack
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div ref={gridRef} className={`grid md:grid-cols-2 lg:grid-cols-3 gap-4 transition-all duration-1000 delay-400 ${gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex gap-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-900 bg-opacity-80 p-3 rounded-full text-white hover:bg-gray-800 transition-colors duration-300"
                      aria-label="View on GitHub"
                    >
                      <FaGithub size={20} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 bg-opacity-80  p-3 rounded-full text-white hover:bg-blue-500 transition-colors duration-300"
                      aria-label="View Live Demo"
                    >
                      <FaExternalLinkAlt size={20} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4 ">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-blue-600 text-white button px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    <FaGithub size={16} />
                    <span className="text-sm">Code</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors duration-300"
                  >
                    <FaExternalLinkAlt size={16} />
                    <span className="text-sm">Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 fade-in delay-2">
          <p className="text-gray-300 mb-6">Want to see more of my work?</p>
          <a
            href="https://github.com/username"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-300"
          >
            <FaGithub size={20} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
