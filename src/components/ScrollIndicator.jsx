import React from "react";
import { motion } from "framer-motion";

function ScrollIndicator() {
    const handleClick = () => {
        const projectsSection = document.getElementById("projects");
        if (projectsSection) {
            projectsSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div
            className="absolute bottom-10 w-full flex justify-center z-10 cursor-pointer"
            onClick={handleClick}
        >
            <motion.div
                className="w-5 h-12 border-2 border-amber-700 rounded-full flex items-start justify-center p-1 shadow-lg"
                animate={{ y: [0, 12, 0], boxShadow: ["0 0 10px #b45309", "0 0 20px #b45309", "0 0 10px #b45309"] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
                <motion.div
                    className="w-3 h-3 rounded-full shadow-md"
                    style={{
                        background: "linear-gradient(270deg, #d97706, #ea580c, #f59e0b, #d97706)",
                        backgroundSize: "600% 600%",
                    }}
                    animate={{ scale: [1, 1.5, 1], backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                />
            </motion.div>
        </div>
    );
}

export default ScrollIndicator;