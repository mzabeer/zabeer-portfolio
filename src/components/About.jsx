// ...existing code...
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaReact, FaNodeJs, FaPython, FaHtml5, FaCss3Alt, FaDownload } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiJavascript, SiTensorflow, SiExpress, SiCplusplus } from "react-icons/si";

const About = React.memo(() => {
    const [isDark, setIsDark] = useState(false);

    return (
        <section
            id="about"
            className={`relative min-h-screen px-4 sm:px-6 md:px-20 py-20 ${isDark
                ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white'
                : 'bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 text-amber-900'
                } flex items-center transition-all duration-500`}
        >
            {/* Dark Mode Toggle */}
            <motion.button
                onClick={() => setIsDark(!isDark)}
                className="absolute top-6 right-6 p-3 bg-white/80 backdrop-blur-lg rounded-full shadow-lg border border-amber-200 hover:shadow-xl transition-all duration-300 z-20"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                {isDark ? (
                    <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                    </svg>
                ) : (
                    <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </svg>
                )}
            </motion.button>

            <div className="w-full max-w-6xl mx-auto">
                <motion.h2
                    className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-16 text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <span className={isDark ? "text-white" : "text-amber-900"}>About </span>
                    <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">Me</span>
                </motion.h2>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* About & Education Card */}
                    <motion.div
                        className={`${isDark ? 'bg-gray-800/90' : 'bg-white/90'
                            } backdrop-blur-lg rounded-2xl shadow-2xl p-8 border ${isDark ? 'border-gray-700/50' : 'border-amber-200/50'
                            } hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]`}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="space-y-6">
                            <motion.p
                                className="text-lg md:text-xl leading-relaxed"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <span className={isDark ? "text-white" : "text-amber-900"}>Hi! I'm </span>
                                <span className="font-bold text-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">Zabeer</span>
                                <span className={isDark ? "text-white" : "text-amber-900"}>, a passionate AI & ML student at SJEC with a flair for web development. I love building projects that combine creativity and technology.</span>
                            </motion.p>

                            <motion.p
                                className={`text-lg md:text-xl leading-relaxed ${isDark ? 'text-gray-300' : 'text-amber-800'}`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                            >
                                I have hands-on experience with full-stack development, especially using the
                                MERN stack, and I enjoy learning new technologies and implementing them in
                                innovative projects.
                            </motion.p>

                            <motion.p
                                className={`text-lg md:text-xl leading-relaxed ${isDark ? 'text-gray-300' : 'text-amber-800'}`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                When I'm not coding, you'll find me exploring tech trends, working on
                                personal projects, or enjoying some quality time with my pets.
                            </motion.p>

                            {/* Statistics Counter */}
                            <motion.div
                                className={`grid grid-cols-3 gap-4 p-6 ${isDark
                                    ? 'bg-gradient-to-r from-gray-700 to-gray-600'
                                    : 'bg-gradient-to-r from-amber-100 to-orange-100'
                                    } rounded-xl border ${isDark ? 'border-gray-600' : 'border-amber-200'
                                    } mb-6`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.45 }}
                            >
                                {[
                                    { number: "3+", label: "Projects" },
                                    { number: "2", label: "Internships" },
                                    { number: "1+", label: "Years Coding" }
                                ].map((stat, index) => (
                                    <motion.div
                                        key={stat.label}
                                        className="text-center"
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                                    >
                                        <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-amber-800'}`}>{stat.number}</div>
                                        <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-amber-700'}`}>{stat.label}</div>
                                    </motion.div>
                                ))}
                            </motion.div>

                            {/* Education Section */}
                            <motion.div
                                className={`mt-8 p-6 ${isDark
                                    ? 'bg-gradient-to-br from-gray-700 to-gray-600'
                                    : 'bg-gradient-to-br from-amber-50 to-orange-50'
                                    } rounded-xl border ${isDark ? 'border-gray-600' : 'border-amber-200'
                                    }`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                            >
                                <h3 className="text-2xl font-bold text-transparent bg-gradient-to-r from-amber-700 to-amber-800 bg-clip-text mb-4">Education</h3>
                                <div className="space-y-4">
                                    <motion.div
                                        className={`p-4 ${isDark ? 'bg-gray-600/70' : 'bg-white/70'
                                            } rounded-lg border ${isDark ? 'border-gray-500/50' : 'border-amber-200/50'
                                            }`}
                                        whileHover={{ scale: 1.02, backgroundColor: isDark ? "rgba(75, 85, 99, 0.9)" : "rgba(255, 255, 255, 0.9)" }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <p className={`font-semibold text-lg ${isDark ? 'text-white' : 'text-amber-900'}`}>St Joseph Engineering College, Mangalore</p>
                                        <p className={isDark ? 'text-gray-300' : 'text-amber-700'}>Bachelor of Engineering, Artificial Intelligence and Machine Learning</p>
                                    </motion.div>
                                    <motion.div
                                        className={`p-4 ${isDark ? 'bg-gray-600/70' : 'bg-white/70'
                                            } rounded-lg border ${isDark ? 'border-gray-500/50' : 'border-amber-200/50'
                                            }`}
                                        whileHover={{ scale: 1.02, backgroundColor: isDark ? "rgba(75, 85, 99, 0.9)" : "rgba(255, 255, 255, 0.9)" }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <p className={`font-semibold text-lg ${isDark ? 'text-white' : 'text-amber-900'}`}>Dr. T.M.A. Pai Polytechnic</p>
                                        <p className={isDark ? 'text-gray-300' : 'text-amber-700'}>Electronics and Communication Engineering</p>
                                    </motion.div>
                                </div>
                            </motion.div>

                            {/* Download Resume Button */}
                            <motion.div
                                className="flex justify-center pt-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                            >
                                <motion.a
                                    href="zabeer-resume.pdf"
                                    download="Mohammed_Zabeer_Resume.pdf"
                                    className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <FaDownload className="w-5 h-5" />
                                    Download Resume
                                </motion.a>
                            </motion.div>

                            {/* Social Icons */}
                            <motion.div
                                className="flex gap-6 justify-center pt-6"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                            >
                                <motion.a
                                    href="https://github.com/mzabeer"
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`group relative p-4 ${isDark
                                        ? 'bg-gradient-to-br from-gray-600 to-gray-700 border-gray-500'
                                        : 'bg-gradient-to-br from-amber-100 to-amber-200 border-amber-300'
                                        } rounded-full shadow-lg border hover:shadow-xl transition-all duration-300`}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <FaGithub className={`text-2xl transition-colors duration-300 ${isDark ? 'text-white group-hover:text-amber-400' : 'text-amber-700 group-hover:text-amber-800'}`} />
                                </motion.a>
                                <motion.a
                                    href="https://linkedin.com/in/mohammed-zabeer-66353b36a"
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`group relative p-4 ${isDark
                                        ? 'bg-gradient-to-br from-gray-600 to-gray-700 border-gray-500'
                                        : 'bg-gradient-to-br from-amber-100 to-amber-200 border-amber-300'
                                        } rounded-full shadow-lg border hover:shadow-xl transition-all duration-300`}
                                    whileHover={{ scale: 1.1, rotate: -5 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <FaLinkedin className={`text-2xl transition-colors duration-300 ${isDark ? 'text-white group-hover:text-amber-400' : 'text-amber-700 group-hover:text-amber-800'}`} />
                                </motion.a>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Technical Skills Card */}
                    <motion.div
                        className={`${isDark ? 'bg-gray-800/90' : 'bg-white/90'
                            } backdrop-blur-lg rounded-2xl shadow-2xl p-8 border ${isDark ? 'border-gray-700/50' : 'border-amber-200/50'
                            } hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]`}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <motion.h3
                            className="text-3xl font-bold text-center mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <span className={isDark ? "text-white" : "text-amber-900"}>Technical </span>
                            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">Skills</span>
                        </motion.h3>

                        <div className="space-y-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                <h4 className="text-xl font-semibold text-transparent bg-gradient-to-r from-amber-700 to-amber-800 bg-clip-text mb-4">Languages</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { icon: FaPython, name: "Python", color: "text-yellow-500" },
                                        { icon: SiJavascript, name: "JavaScript", color: "text-yellow-400" },
                                        { icon: SiCplusplus, name: "C++", color: "text-blue-400" },
                                        { icon: FaHtml5, name: "HTML", color: "text-orange-600" },
                                        { icon: FaCss3Alt, name: "CSS", color: "text-blue-500" }
                                    ].map((skill, index) => (
                                        <motion.div
                                            key={skill.name}
                                            className={`flex items-center gap-3 p-3 ${isDark
                                                ? 'bg-gradient-to-r from-gray-700 to-gray-600'
                                                : 'bg-gradient-to-r from-amber-50 to-orange-50'
                                                } rounded-lg border ${isDark ? 'border-gray-600/50' : 'border-amber-200/50'
                                                } hover:shadow-md transition-all duration-300`}
                                            whileHover={{ scale: 1.05, x: 5 }}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                                        >
                                            <skill.icon className={`${skill.color} text-2xl`} />
                                            <span className={`font-medium ${isDark ? 'text-white' : 'text-amber-800'}`}>{skill.name}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                            >
                                <h4 className="text-xl font-semibold text-transparent bg-gradient-to-r from-amber-700 to-amber-800 bg-clip-text mb-4">Frameworks / Libraries</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { icon: FaReact, name: "React.js", color: "text-cyan-400" },
                                        { icon: FaNodeJs, name: "Node.js", color: "text-green-500" },
                                        { icon: SiExpress, name: "Express.js", color: "text-gray-600" },
                                        { icon: SiMongodb, name: "MongoDB", color: "text-green-700" },
                                        { icon: SiTensorflow, name: "TensorFlow", color: "text-orange-500" },
                                        { icon: SiTailwindcss, name: "Tailwind CSS", color: "text-cyan-400" }
                                    ].map((skill, index) => (
                                        <motion.div
                                            key={skill.name}
                                            className={`flex items-center gap-3 p-3 ${isDark
                                                ? 'bg-gradient-to-r from-gray-700 to-gray-600'
                                                : 'bg-gradient-to-r from-amber-50 to-orange-50'
                                                } rounded-lg border ${isDark ? 'border-gray-600/50' : 'border-amber-200/50'
                                                } hover:shadow-md transition-all duration-300`}
                                            whileHover={{ scale: 1.05, x: 5 }}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                                        >
                                            <skill.icon className={`${skill.color} text-2xl`} />
                                            <span className={`font-medium ${isDark ? 'text-white' : 'text-amber-800'}`}>{skill.name}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Floating Action Buttons */}
            <motion.div
                className="fixed right-6 bottom-6 z-40 flex flex-col gap-3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
            >
                <motion.a
                    href="#contact"
                    className="p-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title="Contact Me"
                >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                </motion.a>
                <motion.button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="p-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title="Back to Top"
                >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                </motion.button>
            </motion.div>
        </section>
    );
});

export default About;
// ...existing code...