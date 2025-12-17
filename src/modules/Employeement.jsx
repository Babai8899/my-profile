import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function Employeement() {
    return (
        <div className="min-h-screen w-full overflow-x-hidden">
            {/* Employment Header */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex items-center justify-center space-x-4 mb-4">
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                        <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Employment</span>
                        <div className="w-12 h-0.5 bg-blue-400"></div>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">My Professional Journey</h1>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Growing and evolving through different roles at Infosys
                    </p>
                </div>
            </section>

            {/* System Engineer - Current Role */}
            <EmploymentStage
                period="Apr 2025 - Present"
                title="System Engineer"
                company="Infosys Limited"
                status="Current Role"
                description="Continued as Educator in ETA department. Created full stack applications using MERN stack for managing online skill-up training data. Developed innovative tools to enhance the learning experience for educators and trainees."
                responsibilities={[
                    'Created full stack application using MERN for managing online skill-up training data for bench people',
                    'Created chat tool (using MERN) for trainees to ask allocated educators doubts in classroom',
                    'Developing Application using Agentic AI (Github Copilot)',
                    'Building modern web applications for the organization'
                ]}
                skills={['MERN Stack', 'Tailwind CSS', 'MongoDB', 'Express.js', 'React', 'Node.js', 'Agentic AI', 'GitHub Copilot']}
            />

            {/* Senior Systems Associate */}
            <EmploymentStage
                period="Jan 2024 - Mar 2025"
                title="Senior Systems Associate"
                company="Infosys Limited"
                status="Previous Role"
                description="Member of Education, Training and Assessment - Mainframe Modernization - Foundation Program. Advanced role focusing on mainframe modernization initiatives and JCL development."
                responsibilities={[
                    'Worked on Mainframe Modernization projects',
                    'Developed and maintained Job Control Language (JCL) scripts',
                    'Contributed to the Foundation Program training initiatives',
                    'Supported team in ETA department activities'
                ]}
                skills={['Mainframe Modernization', 'Job Control Language (JCL)']}
            />

            {/* System Associate */}
            <EmploymentStage
                period="Mar 2023 - Dec 2023"
                title="System Associate"
                company="Infosys Limited"
                status="Previous Role"
                description="Member of ETA (Education, Training & Assessment) - MFM (Mainframe Modernization). Developed innovative tools for offline training and assessment automation."
                responsibilities={[
                    'Supporting in developing automation tool for evaluating assessment of COBOL & CICS',
                    'Developed Annotify Tool (Annotation tool to draw or highlight text, useful for offline training)',
                    'Used Java Swing and Java AWT for tool development',
                    'Contributed to mainframe modernization and legacy modernization initiatives'
                ]}
                skills={['Mainframe Modernization', 'Legacy Modernization', 'Java Swing', 'Java AWT']}
            />

            {/* Operation Executive */}
            <EmploymentStage
                period="Oct 2022 - Feb 2023"
                title="Operation Executive"
                company="Infosys Limited"
                status="Previous Role"
                description="Member of ETA (Education, Training & Assessment) - MFM (Mainframe Modernization). Supported in developing automation tools for evaluating assessments of COBOL and CICS."
                responsibilities={[
                    'Supported in developing automation tool for evaluating assessment of COBOL',
                    'Worked with REXX and Job Control Language (JCL)',
                    'Contributed to mainframe modernization initiatives',
                    'Assisted in assessment evaluation processes'
                ]}
                skills={['REXX', 'Job Control Language (JCL)']}
            />

            {/* Operation Executive Trainee */}
            <EmploymentStage
                period="May 2022 - Sep 2022"
                title="Operation Executive Trainee"
                company="Infosys Limited"
                status="Previous Role"
                description="Trained in Mainframe Technologies as part of the Education, Training & Assessment (ETA) department. Gained foundational knowledge in mainframe systems and enterprise technologies during the comprehensive training program."
                responsibilities={[
                    'Completed intensive training in Mainframe Technologies',
                    'Learned Job Control Language (JCL) and COBOL programming',
                    'Participated in hands-on labs and practical exercises',
                    'Collaborated with trainers and peers for knowledge sharing'
                ]}
                skills={['Job Control Language (JCL)', 'COBOL']}
            />
        </div>
    )
}

// Employment Stage Component without images
function EmploymentStage({ period, title, company, status, description, responsibilities, skills }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, amount: 0.3 })

    const contentVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <section className="py-8 px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    ref={ref}
                    variants={contentVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full space-y-6 text-left bg-white rounded-lg shadow-lg p-8 border border-gray-200 hover:shadow-xl transition-shadow duration-300"
                >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
                            <div className="flex items-center gap-3 mb-2">
                                <p className="text-xl text-blue-600 font-semibold">{company}</p>
                                <span className="text-gray-400">•</span>
                                <span className="text-gray-600 font-medium">{period}</span>
                            </div>
                        </div>
                        <div className={`inline-block ${status === 'Current Role' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'} px-4 py-2 rounded-full font-semibold text-sm mt-2 sm:mt-0`}>
                            {status}
                        </div>
                    </div>

                    <p className="text-gray-700 text-lg leading-relaxed">
                        {description}
                    </p>

                    {/* Key Responsibilities */}
                    <div className="space-y-3">
                        <h3 className="text-xl font-bold text-gray-900">Key Responsibilities:</h3>
                        <ul className="space-y-2">
                            {responsibilities.map((responsibility, index) => (
                                <li key={index} className="flex items-start">
                                    <svg className="w-6 h-6 text-blue-600 mr-3 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-gray-700">{responsibility}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Key Skills */}
                    <div className="space-y-3">
                        <h3 className="text-xl font-bold text-gray-900">Key Skills:</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill, index) => (
                                <span key={index} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Employeement