import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Footer = () => {
  const [brandRef, brandVisible] = useScrollAnimation(0.3);
  const [linksRef, linksVisible] = useScrollAnimation(0.3);
  const [socialRef, socialVisible] = useScrollAnimation(0.3);
  const [bottomRef, bottomVisible] = useScrollAnimation(0.3);
  return (
    <footer className="bg-linear-to-r from-gray-900 via-black to-gray-900 text-white py-12 relative overflow-hidden">
      {/* Wave Effect */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-12" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-current text-gray-900 opacity-50"></path>
        </svg>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-pink-500 rounded-full blur-2xl animate-bounce"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Brand Section */}
          <div ref={brandRef} className={`space-y-4 transition-all duration-1000 ${brandVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h3 className="text-2xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Godstime Eluro
            </h3>
            <p className="text-gray-300">
              Front-End Developer crafting exceptional digital experiences with modern technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div ref={linksRef} className={`space-y-4 transition-all duration-1000 delay-200 ${linksVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h4 className="text-xl font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">Home</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">About</a></li>
              <li><a href="#projects" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">Projects</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">Services</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div ref={socialRef} className={`space-y-4 transition-all duration-1000 delay-400 ${socialVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h4 className="text-xl font-semibold text-white">Connect With Me</h4>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="https://github.com/Elurogodstime" target="_blank" rel="noopener noreferrer"
                 className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25">
                <FaGithub size={20} />
              </a>
              <a href="
https://www.linkedin.com/in/godstime-eluro-328509353" target="_blank" rel="noopener noreferrer"
                 className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25">
                <FaLinkedin size={20} />
              </a>
              <a href="https://x.com/EluroGodst91538" target="_blank" rel="noopener noreferrer"
                 className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25">
                <FaTwitter size={20} />
              </a>
              <a href="elurogodstime18@gmail.com"
                 className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25">
                <FaEnvelope size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div ref={bottomRef} className={`border-t border-gray-700 mt-8 pt-8 text-center transition-all duration-1000 delay-600 ${bottomVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-gray-400">
            © {new Date().getFullYear()} Godstime Eluro. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Built with ❤️ using React & Tailwind CSS
          </p>
        </div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full opacity-60 animate-ping"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400 rounded-full opacity-40 animate-ping delay-500"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-pink-400 rounded-full opacity-50 animate-ping delay-1000"></div>
      </div>
    </footer>
  );
};

export default Footer;
