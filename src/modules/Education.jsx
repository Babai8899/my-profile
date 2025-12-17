import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function Education() {
    return (
        <div className="min-h-screen w-full overflow-x-hidden">
            {/* Education Header */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex items-center justify-center space-x-4 mb-4">
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                        <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Education</span>
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">My Academic Journey</h1>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        A journey of continuous learning and growth through different stages of education
                    </p>
                </div>
            </section>

            {/* 10th Standard - Coming from Left */}
            <EducationStage
                direction="left"
                year="2009 - 2015"
                title="Secondary School Certificate (10th Grade)"
                institution="Tamluk Hamilton High School, West Bengal, under WBBSE"
                grade="83.29%"
                image="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800"
                description="Completed my secondary education with distinction, excelling in Mathematics and Science. This foundational stage ignited my passion for logical thinking and problem-solving. I participated in various science exhibitions and won the district-level mathematics olympiad."
                achievements={['Mathematics Olympiad - District Winner', 'Science Exhibition - Gold Medal', 'Perfect Score in Mathematics']}
            />

            {/* 12th Standard - Coming from Right */}
            <EducationStage
                direction="right"
                year="2015 - 2017"
                title="Higher Secondary Certificate (12th Grade)"
                institution="Tamluk Hamilton High School, West Bengal, under WBCHSE"
                grade="68.6%"
                image="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800"
                description="Pursued the Science stream with Computer Science as my core subject. This phase deepened my understanding of programming fundamentals and computational thinking. I led the school's coding club and organized inter-school programming competitions."
                achievements={['Computer Science Topper', 'Led School Coding Club', 'State Level Coding Competition - Runner Up']}
            />

            {/* Graduation - Coming from Left */}
            <EducationStage
                direction="left"
                year="2017 - 2020"
                title="Bachelor of Science in Mathematics"
                institution="Panskura Banamali College, West Bengal, under Vidyasagar University"
                grade="CGPA: 6.01/10"
                image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800"
                description="Graduated with honors in Computer Science and Engineering. Specialized in Software Engineering, Data Structures, and Algorithms. Completed my final year project on Machine Learning applications in healthcare, which was published in an international conference."
                achievements={['Dean\'s List - 6 Semesters', 'Research Paper Published', 'Best Final Year Project Award']}
            />
        </div>
    )
}

// Education Stage Component with alternating layout
function EducationStage({ direction, year, title, institution, grade, image, description, achievements }) {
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
                            <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
                                {year}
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
                            <p className="text-xl text-blue-600 font-semibold mb-1">{institution}</p>
                            <div className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full font-semibold">
                                {grade}
                            </div>
                        </div>

                        <p className="text-gray-700 text-lg leading-relaxed">
                            {description}
                        </p>

                        {/* Achievements */}
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-gray-900">Key Achievements:</h3>
                            <ul className="space-y-2">
                                {achievements.map((achievement, index) => (
                                    <li key={index} className="flex items-start">
                                        <svg className="w-6 h-6 text-blue-600 mr-3 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-gray-700">{achievement}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Education
