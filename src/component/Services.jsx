import { FaCode, FaMobileAlt, FaPaintBrush, FaRocket, FaPlug, FaTools } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';

function Services() {
  const [titleRef, titleVisible] = useScrollAnimation(0.3);
  const [gridRef, gridVisible] = useScrollAnimation(0.3);
  const services = [
    {
      id: 1,
      icon: <FaCode size={40} className="text-blue-400 mb-4" />,
      title: 'Front-End Development',
      description: 'Building modern, interactive user interfaces using React, JavaScript, and cutting-edge web technologies to create engaging web experiences.'
    },
    {
      id: 2,
      icon: <FaMobileAlt size={40} className="text-blue-400 mb-4" />,
      title: 'Responsive Web Design',
      description: 'Creating websites that look and function perfectly on all devices, from mobile phones to desktop computers, ensuring optimal user experience.'
    },
    {
      id: 3,
      icon: <FaPaintBrush size={40} className="text-blue-400 mb-4" />,
      title: 'UI/UX Design',
      description: 'Designing intuitive and visually appealing user interfaces with a focus on user experience, accessibility, and modern design principles.'
    },
    {
      id: 4,
      icon: <FaRocket size={40} className="text-blue-400 mb-4" />,
      title: 'Performance Optimization',
      description: 'Optimizing web applications for speed, efficiency, and scalability to deliver fast-loading, high-performance websites.'
    },
    {
      id: 5,
      icon: <FaPlug size={40} className="text-blue-400 mb-4" />,
      title: 'API Integration',
      description: 'Seamlessly integrating third-party APIs and backend services to add dynamic functionality and data-driven features to your applications.'
    },
    {
      id: 6,
      icon: <FaTools size={40} className="text-blue-400 mb-4" />,
      title: 'Maintenance & Support',
      description: 'Providing ongoing maintenance, updates, and technical support to keep your web applications running smoothly and securely.'
    }
  ];

  return (
    <section id="services" className="pt-10 pb-20 md:bg-linear-to-r from-black via-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 ref={titleRef} className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>My Services</h2>

        <div ref={gridRef} className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-200 ${gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {services.map((service, index) => (
            <div
              key={service.id}
              className="bg-gray-800 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 fade-in text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-center">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
