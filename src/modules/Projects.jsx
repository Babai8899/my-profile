import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function Projects() {
    return (
        <div className="min-h-screen w-full overflow-x-hidden">
            {/* Projects Header */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex items-center justify-center space-x-4 mb-4">
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                        <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Portfolio</span>
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">My Projects</h1>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Showcasing innovative applications built with modern technologies
                    </p>
                </div>
            </section>

            {/* To-Dos Application - Coming from Left */}
            <ProjectStage
                direction="left"
                title="To-Dos Application"
                subtitle="Full Stack Task Management System"
                image="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800"
                description="A comprehensive task management application that helps users organize their daily activities efficiently. Features include user authentication, task categorization, priority management, deadline tracking, and real-time updates. The application offers a clean and intuitive interface for seamless task management."
                techStack={['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT Authentication', 'Tailwind CSS']}
                liveLink="https://todos-app-demo.netlify.app"
                githubLink="https://github.com/yourusername/todos-mern"
            />

            {/* Ek Cup Chai - Coming from Right */}
            <ProjectStage
                direction="right"
                title="Ek Cup Chai"
                subtitle="Online Tea Ordering Platform"
                image="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800"
                description="An elegant e-commerce platform for ordering premium tea varieties online. The application features a rich catalog of tea products, shopping cart functionality, order management, payment integration, and an admin dashboard for inventory management. Built with enterprise-grade architecture ensuring scalability and performance."
                techStack={['Spring Boot', 'Angular', 'MySQL', 'Spring Security', 'TypeScript', 'Tailwind CSS']}
                liveLink="https://ek-cup-chai.vercel.app"
                githubLink="https://github.com/yourusername/ek-cup-chai"
            />

            {/* Sankhanil Lense - Coming from Left */}
            <ProjectStage
                direction="left"
                title="Sankhanil Lense"
                subtitle="Professional Photography Portfolio"
                image="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800"
                description="A stunning photography portfolio website showcasing the artistic work of Sankhanil. Features include an elegant image gallery with lightbox functionality, categorized portfolio sections, smooth animations, contact form integration, and a fully responsive design. The site demonstrates modern web development practices with optimized performance and beautiful UI/UX."
                techStack={['Vite', 'React', 'Framer Motion', 'Tailwind CSS', 'React Router', 'Responsive Design']}
                liveLink="https://sankhanil-lense.netlify.app"
                githubLink="https://github.com/yourusername/sankhanil-lense"
            />
        </div>
    )
}

// Project Stage Component with alternating layout
function ProjectStage({ direction, title, subtitle, image, description, techStack, liveLink, githubLink }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, amount: 0.3 })

    const leftImageVariants = {
        hidden: { opacity: 0, x: -100 },
        visible: { opacity: 1, x: 0 }
    }

    const rightImageVariants = {
        hidden: { opacity: 0, x: 100 },
        visible: { opacity: 1, x: 0 }
    }

    const leftTextVariants = {
        hidden: { opacity: 0, x: -100 },
        visible: { opacity: 1, x: 0 }
    }

    const rightTextVariants = {
        hidden: { opacity: 0, x: 100 },
        visible: { opacity: 1, x: 0 }
    }

    const isLeftDirection = direction === 'left'

    return (
        <section className="py-12 px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-7xl mx-auto">
                <div ref={ref} className={`flex flex-col ${isLeftDirection ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}>
                    {/* Image Section */}
                    <motion.div
                        variants={isLeftDirection ? leftImageVariants : rightImageVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="lg:w-2/5 w-full"
                    >
                        <div className="relative group overflow-hidden rounded-lg shadow-2xl w-full aspect-4/3">
                            <img
                                src={image}
                                alt={title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <h4 className="text-lg font-semibold">{title}</h4>
                                <p className="text-sm text-gray-300">{subtitle}</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Text Content Section */}
                    <motion.div
                        variants={isLeftDirection ? rightTextVariants : leftTextVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="lg:w-3/5 w-full space-y-6 text-left"
                    >
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
                            <p className="text-xl text-blue-600 font-semibold mb-3">{subtitle}</p>
                        </div>

                        <p className="text-gray-700 text-lg leading-relaxed">
                            {description}
                        </p>

                        {/* Technology Stack */}
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-gray-900">Technology Stack:</h3>
                            <div className="flex flex-wrap gap-2">
                                {techStack.map((tech, index) => (
                                    <span key={index} className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Links Section */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <motion.a
                                href={liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 group"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                </svg>
                                Live Application
                                <svg className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </motion.a>

                            <motion.a
                                href={githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center justify-center bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 group"
                            >
                                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                </svg>
                                GitHub Repository
                                <svg className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Projects
