import { motion } from "framer-motion";
import profilePic from "../assets/zabeer.jpg";
import FrameworkParticles from "./FrameworkParticles";
import ScrollIndicator from "./ScrollIndicator";

function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex flex-col md:flex-row items-center justify-center text-center md:text-left px-6 sm:px-12 md:px-20 
            bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 overflow-hidden"
        >
            {/* Floating framework logos */}
            <FrameworkParticles />

            {/* Text Content */}
            <motion.div
                className="relative z-10 w-full md:w-1/2"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-amber-900 drop-shadow-xl mb-2">
                    Hi, I'm{" "}
                    <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent animate-text">
                        Mohammed Zabeer
                    </span>
                </h1>

                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-amber-700 mb-4">
                    Welcome to my portfolio!
                </h2>

                <p className="text-base sm:text-lg md:text-xl text-amber-800 max-w-full sm:max-w-xl leading-relaxed mb-6">
                    I'm a passionate <span className="font-semibold text-amber-600">MERN Stack Developer</span> and AI/ML enthusiast, crafting modern & interactive web applications with creativity and performance.
                </p>

                <div className="mt-2 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center md:justify-start">
                    <a
                        href="#projects"
                        className="px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white shadow-lg hover:scale-105 hover:shadow-amber-400/50 transition-transform duration-300 text-sm sm:text-base"
                    >
                        🌟 View Projects
                    </a>
                    <a
                        href="#contact"
                        className="px-6 py-3 rounded-xl font-bold bg-amber-100 text-amber-800 shadow-lg hover:bg-amber-200 hover:scale-105 transition-transform duration-300 text-sm sm:text-base border border-amber-300"
                    >
                        ✉ Contact Me
                    </a>
                </div>
            </motion.div>

            {/* Profile Image */}
            <motion.div
                className="relative z-10 mt-8 md:mt-0 md:ml-8 flex justify-center items-center w-32 sm:w-40 md:w-56"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
            >
                <div className="absolute w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 blur-3xl opacity-30 animate-pulse"></div>
                <img
                    src={profilePic}
                    alt="Zabeer"
                    className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 rounded-full object-cover shadow-xl hover:scale-105 transition-transform duration-300 border-4 border-amber-400"
                />
            </motion.div>

            <ScrollIndicator />
        </section>
    );
}

export default Hero;