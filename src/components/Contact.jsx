import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {
    return (
        <section
            id="contact"
            className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 px-6 md:px-20 py-16 flex items-center"
        >
            <div className="w-full max-w-4xl mx-auto">
                <motion.h2
                    className="text-4xl md:text-5xl font-extrabold text-center mb-12"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-amber-900">Contact </span>
                    <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">Me</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-2xl font-bold">
                            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">
                                Let's Work Together!
                            </span>
                        </h3>
                        <p className="text-amber-800 text-lg">
                            I'm always open to discussing new opportunities and interesting projects.
                        </p>

                        <div className="flex gap-6">
                            <a
                                href="https://github.com/mzabeer"
                                className="text-amber-700 hover:text-amber-900 bg-amber-100 p-3 rounded-full transition hover:scale-110 border border-amber-300"
                            >
                                <FaGithub size={24} />
                            </a>
                            <a
                                href="https://linkedin.com/in/mohammed-zabeer-66353b36a"
                                className="text-amber-700 hover:text-amber-900 bg-amber-100 p-3 rounded-full transition hover:scale-110 border border-amber-300"
                            >
                                <FaLinkedin size={24} />
                            </a>
                            <a
                                href="mailto:mohammedzabeer76@gmail.com"
                                className="text-amber-700 hover:text-amber-900 bg-amber-100 p-3 rounded-full transition hover:scale-110 border border-amber-300"
                            >
                                <FaEnvelope size={24} />
                            </a>
                        </div>
                    </motion.div>

                    <motion.form
                        className="bg-white/80 rounded-xl p-8 shadow-lg border border-amber-200"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="space-y-6">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full p-3 border border-amber-200 rounded-lg focus:border-amber-400 outline-none"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full p-3 border border-amber-200 rounded-lg focus:border-amber-400 outline-none"
                            />
                            <textarea
                                placeholder="Your Message"
                                rows="5"
                                className="w-full p-3 border border-amber-200 rounded-lg focus:border-amber-400 outline-none"
                            ></textarea>
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white py-3 rounded-lg hover:scale-105 transition font-bold shadow-lg"
                            >
                                Send Message
                            </button>
                        </div>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}

export default Contact;