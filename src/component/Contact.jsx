import { useState, useEffect } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter, FaCheckCircle, FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });
  const [titleRef, titleVisible] = useScrollAnimation(0.3);
  const [formRef, formVisible] = useScrollAnimation(0.3);
  const [infoRef, infoVisible] = useScrollAnimation(0.3);

  useEffect(() => {
    if (notification.show) {
      const timer = setTimeout(() => {
        setNotification({ show: false, type: '', message: '' });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification.show]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch('https://formspree.io/f/xojqzeva', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitMessage('Thank you for your message! I\'ll get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
        setNotification({ show: true, type: 'success', message: 'Thank you for your message! I\'ll get back to you soon.' });
      } else {
        setSubmitMessage('Something went wrong. Please try again.');
        setNotification({ show: true, type: 'error', message: 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      setSubmitMessage('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 text-white md:bg-linear-to-r from-black via-gray-900 to-black">
      <div className="max-w-6xl mx-auto px-4">
        <h2 ref={titleRef} className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>Get In Touch</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div ref={formRef} className={`transition-all duration-1000 delay-200 ${formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h3 className="text-2xl font-semibold mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit}  className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-400 text-white placeholder-gray-400"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-400 text-white placeholder-gray-400"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="5"
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-400 text-white placeholder-gray-400 resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="button w-full h-12 bg-blue-600 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div ref={infoRef} className={`transition-all duration-1000 delay-400 ${infoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-center">
                <FaEnvelope className="text-blue-600 mr-4 text-xl" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-300">elurogodstime18@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center">
                <FaPhone className="text-blue-600 mr-4 text-xl" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-gray-300">+234 (906) 704-5731</p>
                </div>
              </div>
              <div className="flex items-center">
                <FaMapMarkerAlt className="text-blue-600 mr-4 text-xl" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-gray-300">Delta State, Nigeria</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="text-xl font-semibold mb-4">Follow Me</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-300">
                  <FaGithub size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-300">
                  <FaLinkedin size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-300">
                  <FaTwitter size={24} />
                </a>
              </div>
            </div>

            {/* Call to Action */}
            <div className="button h-30 mt-8 p-6 bg-linear-to-r from-blue-600 to-blue-800 rounded-lg">
              <h4 className="text-xl font-bold text-blue-100 mb-2">Let's Work Together!</h4>
              <p className="text-blue-100">
                I'm always open to discussing new opportunities and interesting projects.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Notification */}
      {notification.show && (
        <div className={`fixed top-4 right-4 z-50 max-w-sm animate-slide-in ${notification.type === 'success' ? 'bg-blue-600' : 'bg-red-500'} text-white p-4 rounded-lg shadow-lg`}>
          <div className="flex items-center">
            {notification.type === 'success' ? (
              <FaCheckCircle className="mr-2 text-xl" />
            ) : (
              <FaExclamationTriangle className="mr-2 text-xl" />
            )}
            <p className="flex-1">{notification.message}</p>
            <button
              onClick={() => setNotification({ show: false, type: '', message: '' })}
              className="ml-2 hover:bg-white hover:bg-opacity-20 rounded-full p-1"
            >
              <FaTimes className="text-sm" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Contact;
