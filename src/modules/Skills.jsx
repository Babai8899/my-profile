import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function Skills() {
    return (
        <div className="min-h-screen w-full overflow-x-hidden">
            {/* Skills Header */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex items-center justify-center space-x-4 mb-4">
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                        <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Expertise</span>
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Skills & Certifications</h1>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Technical expertise and professional certifications
                    </p>
                </div>
            </section>

            {/* Skills Section - Coming from Left */}
            <SkillsSection />

            {/* Certifications Section - Coming from Right */}
            <CertificationsSection />
        </div>
    )
}

// Skills Section Component
function SkillsSection() {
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

    const skillCategories = [
        {
            category: "Frontend Development",
            skills: ["React", "Angular", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]
        },
        {
            category: "Backend Development",
            skills: ["Node.js", "Express.js", "Spring Boot", "Java", "RESTful APIs", "GraphQL"]
        },
        {
            category: "Database",
            skills: ["MongoDB", "MySQL", "PostgreSQL", "Redis"]
        },
        {
            category: "DevOps & Tools",
            skills: ["Docker", "Kubernetes", "Jenkins", "Git", "GitHub Actions", "Linux", "AWS", "Terraform"]
        },
        {
            category: "Other Technologies",
            skills: ["Microservices", "System Design", "Agile/Scrum", "CI/CD", "Shell Scripting"]
        }
    ]

    return (
        <section className="py-12 px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full space-y-6 text-left bg-white rounded-lg shadow-lg p-8 border border-gray-200"
                >
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Technical Skills</h2>
                        <p className="text-gray-700 text-lg leading-relaxed mb-6">
                            Proficient in modern full-stack development with expertise across frontend, backend, databases, and cloud technologies. Experienced in building scalable applications and implementing DevOps best practices.
                        </p>
                    </div>

                    {/* Skills by Category */}
                    <div className="space-y-6">
                        {skillCategories.map((category, index) => (
                            <div key={index} className="space-y-3">
                                <h3 className="text-lg font-bold text-gray-900">{category.category}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, skillIndex) => (
                                        <span key={skillIndex} className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg text-sm font-semibold">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

// Certifications Section Component
function CertificationsSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, amount: 0.3 })

    const certifications = [
        {
            name: "AWS Certified Solutions Architect - Associate",
            issuer: "Amazon Web Services",
            date: "2024",
            credentialId: "AWS-SA-12345"
        },
        {
            name: "Oracle Certified Professional: Java SE Developer",
            issuer: "Oracle",
            date: "2023",
            credentialId: "OCP-JAVA-67890"
        },
        {
            name: "Certified Kubernetes Administrator (CKA)",
            issuer: "Cloud Native Computing Foundation",
            date: "2024",
            credentialId: "CKA-54321"
        },
        {
            name: "Microsoft Azure Fundamentals (AZ-900)",
            issuer: "Microsoft",
            date: "2023",
            credentialId: "AZURE-98765"
        },
        {
            name: "Docker Certified Associate",
            issuer: "Docker Inc.",
            date: "2024",
            credentialId: "DCA-11223"
        }
    ]

    return (
        <section className="py-12 px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full space-y-6 text-left bg-white rounded-lg shadow-lg p-8 border border-gray-200"
                >
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Professional Certifications</h2>
                        <p className="text-gray-700 text-lg leading-relaxed mb-6">
                            Validated expertise through industry-recognized certifications from leading technology providers, demonstrating commitment to continuous learning and professional development.
                        </p>
                    </div>

                    {/* Certifications List */}
                    <div className="space-y-4">
                            {certifications.map((cert, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                                    className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow duration-300"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-gray-900 mb-1">{cert.name}</h3>
                                            <p className="text-blue-600 font-semibold mb-2">{cert.issuer}</p>
                                            <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                                                <span className="flex items-center">
                                                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                                                    </svg>
                                                    {cert.date}
                                                </span>
                                                <span className="flex items-center">
                                                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                                                    </svg>
                                                    ID: {cert.credentialId}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="ml-4">
                                            <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Skills
