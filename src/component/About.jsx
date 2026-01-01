import useScrollAnimation from '../hooks/useScrollAnimation'

function About(){
    const [titleRef, titleVisible] = useScrollAnimation(0.3)
    const [leftRef, leftVisible] = useScrollAnimation(0.3)
    const [rightRef, rightVisible] = useScrollAnimation(0.3)

    return(
    <section id="about" className="pt-10 pb-20 md:bg-linear-to-r from-black via-gray-900 to-black text-white">
            <div className="max-w-6xl mx-auto px-4">
                <h2 ref={titleRef} className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>About Me</h2>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div ref={leftRef} className={`transition-all duration-1000 delay-200 ${leftVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <h3 className="text-2xl font-semibold mb-4">Passionate Front-End Developer</h3>
                        <p className="text-lg mb-6 leading-relaxed">
                            I'm Godstime, a dedicated front-end developer with a passion for creating beautiful,
                            responsive, and user-friendly websites. With expertise in modern web technologies,
                            I bring ideas to life through clean code and innovative design.
                        </p>
                        <p className="text-lg mb-6 leading-relaxed">
                            My journey in web development started with a curiosity for how things work on the internet,
                            and it has evolved into a career where I love solving problems and crafting digital experiences
                            that make a difference.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <span className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold button">React</span>
                            <span className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold button">JavaScript</span>
                            <span className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold button">Tailwind CSS</span>
                            <span className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold button">HTML5</span>
                        </div>
                    </div>
                    <div ref={rightRef} className={`transition-all duration-1000 delay-400 ${rightVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <div className="bg-linear-to-br from-gray-700 to-gray-800 p-8 rounded-2xl shadow-2xl">
                            <h4 className="text-2xl font-bold mb-4">What I Do</h4>
                            <ul className="space-y-3">
                                <li className="flex items-center text-blue-200">
                                    <span className="w-2 h-2 bg-blue-300 rounded-full mr-3"></span>
                                    Responsive Web Design
                                </li>
                                <li className="flex items-center text-blue-200">
                                    <span className="w-2 h-2 bg-blue-300 rounded-full mr-3"></span>
                                    Modern UI/UX Implementation
                                </li>
                                <li className="flex items-center text-blue-200">
                                    <span className="w-2 h-2 bg-blue-300 rounded-full mr-3"></span>
                                    Performance Optimization
                                </li>
                                <li className="flex items-center text-blue-200">
                                    <span className="w-2 h-2 bg-blue-300 rounded-full mr-3"></span>
                                    Cross-browser Compatibility
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default About
