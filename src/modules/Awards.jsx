import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function Awards() {
    return (
        <div className="min-h-screen w-full overflow-x-hidden">
            {/* Awards Header */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex items-center justify-center space-x-4 mb-4">
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                        <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Recognition</span>
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Awards & Achievements</h1>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Recognition for excellence and outstanding contributions
                    </p>
                </div>
            </section>

            {/* Employee of the Year - Coming from Left */}
            <AwardStage
                direction="left"
                year="2025"
                title="Wizz Developer"
                organization="Infosys Limited"
                category="Excellence Award"
                image="https://images.unsplash.com/photo-1531537571171-a707bf2683da?w=800"
                description="Awarded Employee of the Year for exceptional performance, leadership, and significant contributions to critical projects. Recognized for leading a team that successfully delivered a complex cloud migration project ahead of schedule, resulting in 40% cost savings for the client."
                achievements={[
                    'Led successful cloud migration project saving 40% costs',
                    'Mentored 5 junior developers to improve team productivity',
                    'Implemented automation reducing deployment time by 60%'
                ]}
            />

            {/* Best Innovation Award - Coming from Right */}
            <AwardStage
                direction="right"
                year="2023"
                title="Best Innovation Award"
                organization="Infosys Limited"
                category="Technical Excellence"
                image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800"
                description="Recognized for developing an innovative automation framework that revolutionized the deployment process across multiple projects. The framework reduced manual intervention by 80% and became a standard tool used by over 100 engineers across the organization."
                achievements={[
                    'Developed automation framework used by 100+ engineers',
                    'Reduced manual intervention by 80%',
                    'Saved 200+ hours of engineering time monthly'
                ]}
            />

            {/* Outstanding Performer - Coming from Left */}
            <AwardStage
                direction="left"
                year="2022"
                title="Outstanding Performer Award"
                organization="Infosys Limited"
                category="Performance Recognition"
                image="https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800"
                description="Received Outstanding Performer Award in the first year of professional career for consistently exceeding expectations and demonstrating exceptional technical skills. Successfully resolved critical production issues and contributed to improving system reliability to 99.9% uptime."
                achievements={[
                    'Achieved 99.9% system uptime for critical applications',
                    'Resolved 50+ high-priority incidents with zero recurrence',
                    'Consistently exceeded performance targets by 25%'
                ]}
            />
        </div>
    )
}

// Award Stage Component with alternating layout
function AwardStage({ direction, year, title, organization, category, image, description, achievements }) {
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
                            <div className="absolute top-4 right-4">
                                <div className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-bold flex items-center">
                                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    {year}
                                </div>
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
                            <div className="flex items-center gap-3 mb-3">
                                <svg className="w-8 h-8 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                                </svg>
                                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                                    {category}
                                </span>
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
                            <p className="text-xl text-blue-600 font-semibold mb-3">{organization}</p>
                        </div>

                        <p className="text-gray-700 text-lg leading-relaxed">
                            {description}
                        </p>

                        {/* Key Achievements */}
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-gray-900">Key Achievements:</h3>
                            <ul className="space-y-2">
                                {achievements.map((achievement, index) => (
                                    <li key={index} className="flex items-start">
                                        <svg className="w-6 h-6 text-green-600 mr-3 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-gray-700">{achievement}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Award Badge */}
                        <div className="pt-4">
                            <div className="inline-flex items-center bg-linear-to-r from-yellow-400 to-yellow-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg">
                                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Award Winner - {year}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Awards
