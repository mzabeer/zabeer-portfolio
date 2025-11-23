import React from "react";
import { motion } from "framer-motion";

const experiences = [
    {
        role: "Full Stack Developer Intern",
        company: "Motion Cut",
        period: "May 2024 – Aug 2024",
        details: [
            "Developed responsive websites and web apps using React.js, HTML, CSS, and JavaScript.",
            "Built registration forms, e-commerce pages, and to-do list apps.",
            "Collaborated with designers and backend developers to deliver seamless user experiences.",
        ],
    },
    {
        role: "MERN Stack Developer Intern",
        company: "Codelab Systems",
        period: "Feb 2025 – May 2025",
        details: [
            "Built and deployed Ebazzar, an e-commerce platform with user authentication, product listings, and order management.",
            "Collaborated on REST API integration and optimized application responsiveness.",
        ],
    },
];

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

function Experience() {
    return (
        <section
            id="experience"
            className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 text-amber-900 px-6 md:px-20 py-16 flex items-center"
        >
            <div className="w-full">
                <motion.h2
                    className="text-4xl md:text-5xl font-extrabold text-center mb-12"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-amber-900">Exper</span>
                    <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">ience</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={idx}
                            className="bg-white/80 rounded-xl p-7 shadow-lg border border-amber-200 transition-all duration-300 hover:scale-105 hover:border-amber-400"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={itemVariants}
                            transition={{ duration: 0.8, delay: idx * 0.2 }}
                        >
                            <h3 className="text-xl font-bold mb-1">
                                <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">
                                    {exp.role}
                                </span>
                            </h3>
                            <p className="text-amber-900 font-semibold mb-2">{exp.company}</p>
                            <p className="text-sm text-amber-700 mb-4">{exp.period}</p>
                            <ul className="list-disc list-inside text-amber-800 space-y-1">
                                {exp.details.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;