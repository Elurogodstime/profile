import { useState, useRef, useEffect } from 'react'
import '../App.css'
import logo from "../image/logo-1.png"
import logo2 from "../image/logo2.png"
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa"
import useScrollAnimation from '../hooks/useScrollAnimation'
import About from './About'
import Contact from './Contact'
import Projects from './Projects'
import Services from './Services'
import Footer from './Footer'


function Home() {
  const [open, setOpen] = useState(false)
  const sidebarRef = useRef(null)
  const firstLinkRef = useRef(null)

  // Scroll animation hooks for hero elements
  const [heroRef, heroVisible] = useScrollAnimation(0.3)
  const [titleRef, titleVisible] = useScrollAnimation(0.3)
  const [subtitleRef, subtitleVisible] = useScrollAnimation(0.3)
  const [descriptionRef, descriptionVisible] = useScrollAnimation(0.3)
  const [buttonsRef, buttonsVisible] = useScrollAnimation(0.3)

  // Toggle menu
  function toggleMenu() {
    setOpen(prev => !prev)
  }

  // Close helper
  function closeMenu() {
    setOpen(false)
  }

  // Close on Escape and trap focus to first link when opened
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') closeMenu()
    }
    if (open) {
      document.addEventListener('keydown', onKey)
      // prevent background scroll when sidebar is open
      document.body.style.overflow = 'hidden'
      // focus first link for accessibility
      firstLinkRef.current?.focus()
    } else {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  // Close if click outside sidebar (on overlay)
  function onOverlayClick(e) {
    // if clicking the overlay (not the sidebar)
    if (e.target === e.currentTarget) closeMenu()
  }

  return (
    <>
      {/* MENU-BAR SECTION */}
      <section className="menu-bar fixed top-0 left-0 right-0 z-50">
        <div className="menu flex justify-between items-center bg-black/90 backdrop-blur-md border-b border-gray-800 max-sm:bg-black/90 max-sm:backdrop-blur-md max-sm:border-b max-sm:border-gray-800 md:bg-linear-to-r from-black via-gray-900 to-black max-sm:rounded-4xl max-sm:mx-5 max-sm:shadow shadow-blue-500 max-sm:my-5 text-white p-5">
          {/* LOGO */}
          <div className="logo flex items-center">
            <img className='w-25 max-sm:hidden' src={logo} alt="myLogo" />
            <img src={logo2} className='w-25 hidden max-sm:block' alt="myLogo-small" style={{ filter: 'invert(1)' }} />
          </div>

          {/* DESKTOP NAV */}
          <div className="nav hidden md:block">
            <ul className='flex gap-8'>
              <li><a href="#home" className="text-white hover:text-blue-400 transition-colors duration-300 font-medium">Home</a></li>
              <li><a href="#about" className="text-white hover:text-blue-400 transition-colors duration-300 font-medium">About</a></li>
              <li><a href="#projects" className="text-white hover:text-blue-400 transition-colors duration-300 font-medium">Projects</a></li>
              <li><a href="#services" className="text-white hover:text-blue-400 transition-colors duration-300 font-medium">Services</a></li>
              <li><a href="#contact" className="text-white hover:text-blue-400 transition-colors duration-300 font-medium">Contact</a></li>
            </ul>
          </div>

          {/* HIRE BUTTON (desktop) */}
          <div className="hire hidden md:block">
           <a href="#contact">
             <button className='button my-5 px-5 text-white rounded-2xl '>Hire Me!</button>
           </a>
          </div>

          {/* HAMBURGER ICON (mobile) */}
          <div onClick={toggleMenu} className="hambuger px-5 py-2 w-20 text-white md:hidden cursor-pointer" aria-hidden="false">
            <FaBars size={28} />
          </div>
        </div>

        {/* SIDEBAR + OVERLAY (mobile only) */}
        <div
          aria-hidden={!open}
          onClick={onOverlayClick}
          className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        >
          {/* semi-transparent overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-70 backdrop-blur-sm" />

          {/* Sidebar panel */}
          <aside
            ref={sidebarRef}
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            className={`fixed top-0 left-0 h-full w-80 max-w-[85%] bg-linear-to-b from-gray-900 to-black dark:bg-linear-to-b dark:from-gray-900 dark:to-black text-white dark:text-white transform transition-transform duration-300 ease-in-out shadow-2xl
              ${open ? 'translate-x-0' : '-translate-x-full'}`}
          >
            {/* Header inside sidebar */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-700 dark:border-b dark:border-gray-700">
              <div className="flex items-center gap-3">
                <img src={logo2} alt="logo" className="h-10 w-auto" style={{ filter: 'invert(1)' }} />
              </div>
              <button
                onClick={closeMenu}
                aria-label="Close menu"
                className="p-2 rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors duration-300"
              >
                <FaTimes size={20} />
              </button>
            </div>

            {/* Links */}
            <nav className="px-6 py-8">
              <ul className="flex flex-col gap-2">
                <li>
                  <a
                    href="#home"
                    ref={firstLinkRef}
                    onClick={closeMenu}
                    className="block text-lg font-medium px-4 py-3 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700 transition-all duration-300 hover:translate-x-2"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" onClick={closeMenu} className="block text-lg font-medium px-4 py-3 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700 transition-all duration-300 hover:translate-x-2">About</a>
                </li>
                <li>
                  <a href="#projects" onClick={closeMenu} className="block text-lg font-medium px-4 py-3 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700 transition-all duration-300 hover:translate-x-2">Projects</a>
                </li>
                <li>
                  <a href="#services" onClick={closeMenu} className="block text-lg font-medium px-4 py-3 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700 transition-all duration-300 hover:translate-x-2">Services</a>
                </li>
                <li>
                  <a href="#contact" onClick={closeMenu} className="block text-lg font-medium px-4 py-3 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700 transition-all duration-300 hover:translate-x-2">Contact</a>
                </li>

                <li className="mt-6">
                    <a href="#contact">
                  <button onClick={closeMenu} className='w-full button px-6 py-3 text-white dark:text-white rounded-full font-semibold transition-all duration-300 hover:scale-105'>Hire Me!</button>
                    </a>
                </li>
              </ul>
            </nav>

            {/* Footer in sidebar */}
            <div className="mt-auto px-6 py-5 border-t border-gray-700 dark:border-t dark:border-gray-700">
              <p className="text-sm text-gray-400 dark:text-gray-400">© {new Date().getFullYear()} Godstime Eluro</p>
            </div>
          </aside>
        </div>
      </section>



      {/* HERO SECTION */}
      <section id="home" className="min-h-screen flex items-center justify-center bg-linear-to-br from-black via-gray-900 to-black dark:bg-linear-to-br dark:from-black dark:via-gray-900 dark:to-black relative overflow-hidden pt-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500 rounded-full blur-2xl animate-bounce"></div>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full opacity-60 animate-ping"></div>
          <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400 rounded-full opacity-40 animate-ping delay-500"></div>
          <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-pink-400 rounded-full opacity-50 animate-ping delay-1000"></div>
        </div>

        <div className="hero text-center max-w-5xl mx-auto px-6 relative z-10">
          <div className="mb-8">
            <span ref={heroRef} className={`inline-block mt-20 px-4 py-2 bg-blue-600 bg-opacity-20 text-blue-300 rounded-full text-sm font-medium mb-6 border border-blue-500 transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Welcome to my portfolio
            </span>
          </div>

          <h1 ref={titleRef} className={`text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-linear-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent transition-all duration-1000 delay-200 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Hi, I'm Godstime
          </h1>

          <h2 ref={subtitleRef} className={`text-2xl md:text-3xl lg:text-4xl font-semibold mb-8 text-blue-400 transition-all duration-1000 delay-400 ${subtitleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Front-End Developer
          </h2>

          <p className='text-lg md:text-xl lg:text-2xl mb-12 text-gray-300 leading-relaxed max-w-3xl mx-auto fade-in delay-2'>
            I build fast, accessible, and visually engaging web interfaces using modern frontend technologies,
            solving real problems through thoughtful UI and clean architecture.
          </p>

          <div ref={buttonsRef} className={`flex justify-center gap-6 flex-wrap mb-16 transition-all duration-1000 delay-800 ${buttonsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <a href="#contact">
              <button className='button px-4 py-2 text-white rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25'>
              Hire Me
            </button>
            </a>
           <a href="#projects">
             <button className='px-4 py-1 bg-transparent border-2 border-blue-400 text-blue-400 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-blue-400 hover:text-white hover:scale-105'>
              View Projects
            </button>
           </a>
          </div>

          {/* Scroll indicator */}
          
        </div>

        {/* Wave Effect at bottom */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg className="relative block w-full h-12" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-current text-gray-900 opacity-50" transform="scaleY(-1)"></path>
          </svg>
        </div>
      </section>



<About/>
<Projects/>
<Services/>
<Contact/>
<Footer/>

    </>
  )
}

export default Home
