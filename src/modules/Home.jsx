
import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function Home() {
    return (
        <div className="min-h-screen w-full overflow-x-hidden">
            {/* About Content Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-7xl mx-auto">
                    {/* Single About Section */}
                    <AboutSection />
                </div>
            </section>
        </div>
    )
}

// About Section Component with single layout
function AboutSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, amount: 0.3 })

    const imageVariants = {
        hidden: { opacity: 0, x: -100 },
        visible: { opacity: 1, x: 0 }
    }

    const textVariants = {
        hidden: { opacity: 0, x: 100 },
        visible: { opacity: 1, x: 0 }
    }

    return (
        <div ref={ref} className="flex flex-col lg:flex-row items-start gap-12">
            {/* Profile Image Section - Left side, vertical */}
            <motion.div
                variants={imageVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="lg:w-2/5 w-full"
            >
                <div className="relative group overflow-hidden rounded-lg shadow-2xl w-full aspect-3/4">
                    <img
                        src="/profile.jpg"
                        alt="Sankhanil - Photographer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <h4 className="text-lg font-semibold">Indranil</h4>
                        <p className="text-sm text-gray-300">System Engineer at Infosys</p>
                    </div>
                </div>
            </motion.div>

            {/* Combined Text Content Section - Right side */}
            <motion.div
                variants={textVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="lg:w-2/3 w-full space-y-8 text-left"
            >
                {/* Who Am I Section */}
                <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                        <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">About</span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 text-left">Who Am I?</h2>
                    <p className="text-blue-700 text-lg leading-relaxed text-left">
                        I am Indranil, a passionate System Engineer at Infosys Limited specializing in full-stack development and mainframe modernization. My journey began with a strong foundation in mathematics from Vidyasagar University, which developed my analytical thinking and problem-solving skills. I thrive on creating innovative solutions using modern technologies like the MERN stack while bridging legacy systems with contemporary applications.
                    </p>
                </div>

                {/* My Background Section */}
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-gray-900 text-left">My Background</h3>
                    <p className="text-blue-700 text-lg leading-relaxed text-left">
                        With nearly 3 years of experience at Infosys, I have evolved from an Operation Executive Trainee to System Engineer, continuously expanding my technical expertise. I graduated with a B.Sc in Mathematics from Panskura Banamali College under Vidyasagar University. My career spans mainframe modernization, legacy system transformation, and modern web development. I specialize in MERN stack applications, having built tools for training management and educational platforms. My philosophy: combining strong mathematical foundations with cutting-edge technology to create impactful solutions.
                    </p>
                </div>

                {/* Statistics and Call to Action Row */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-4">
                    <div className="flex items-center space-x-6">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-blue-400">3+</div>
                            <div className="text-sm text-gray-400">Years Experience</div>
                        </div>
                        <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-blue-400">5</div>
                            <div className="text-sm text-gray-400">Role Progressions</div>
                        </div>
                        <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-blue-400">10+</div>
                            <div className="text-sm text-gray-400">Technologies</div>
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 group"
                    >
                        View My Work
                        <svg className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </motion.button>
                </div>
            </motion.div>
        </div>
    )
}

export default Home

