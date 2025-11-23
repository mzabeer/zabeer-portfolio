
import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
    {
        title: "Ebazzar E-Commerce Platform",
        description: "Built and deployed Ebazzar, an e-commerce platform with user authentication, product listings, and order management using MERN stack.",
        tech: ["React", "Node.js", "MongoDB", "Express", "JWT", "REST API"],
        github: "https://github.com/mzabeer",
        live: "#",
        image: "ebazzar-screenshot.png" // Your actual Ebazzar screenshot
    },
    {
        title: "Truck Driver Drowsiness Detection System",
        description: "Developed a real-time drowsiness detection system using eye movement tracking with computer vision to enhance driver safety.",
        tech: ["Python", "OpenCV", "TensorFlow", "Keras", "Pygame"],
        github: "https://github.com/mzabeer",
        live: "#",
        image: "Gemini_Generated_Image_m1gbeem1gbeem1gb.png" // Your drowsy driver image
    },
    {
        title: "Pix-Pic Image Restoration System",
        description: "Developed an instruction-based image restoration system using Python, PyTorch, and pre-trained models like NAFNet and BGE-micro-v2.",
        tech: ["Python", "PyTorch", "NAFNet", "BGE-micro-v2", "Computer Vision"],
        github: "https://github.com/mzabeer",
        live: "#",
        image: "restored.jpg"
    }
];

function Projects() {
    return (
        <section
            id="projects"
            className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 px-6 md:px-20 py-16"
        >
            <div className="w-full max-w-7xl mx-auto">
                <motion.h2
                    className="text-4xl md:text-5xl font-extrabold text-center mb-16"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-amber-900">My </span>
                    <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">Projects</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden hover:scale-105 transition-all duration-500 border border-amber-200/50"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: idx * 0.2 }}
                        >
                            {/* Project Image */}
                            <div className="h-48 overflow-hidden relative group">
                                {project.beforeImage && project.afterImage ? (
                                    // Special layout for image restoration project
                                    <div className="w-full h-full flex">
                                        <div className="w-1/2 h-full relative">
                                            <img
                                                src={project.beforeImage}
                                                alt="Before restoration - blurry face"
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute bottom-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                                                Before
                                            </div>
                                        </div>
                                        <div className="w-1/2 h-full relative">
                                            <img
                                                src={project.afterImage}
                                                alt="After restoration - enhanced face"
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute bottom-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                                                After
                                            </div>
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                        {/* Arrow between images */}
                                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                                            <div className="bg-white/90 rounded-full p-2 shadow-lg">
                                                <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    // Regular single image for other projects
                                    <>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </>
                                )}
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-3">
                                    <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">
                                        {project.title}
                                    </span>
                                </h3>

                                <p className="text-amber-800 mb-6 leading-relaxed">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech, i) => (
                                        <motion.span
                                            key={i}
                                            className="px-3 py-1 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 rounded-full text-sm font-medium border border-amber-200"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            {tech}
                                        </motion.span>
                                    ))}
                                </div>

                                <div className="flex">
                                    <motion.a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-medium w-full justify-center"
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <FaGithub className="text-lg" />
                                        Code
                                    </motion.a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
