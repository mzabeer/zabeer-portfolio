import React from "react";
import { motion } from "framer-motion";
import nodeLogo from "../assets/node.png";
import pythonLogo from "../assets/python.png";
import javaLogo from "../assets/java.png";
import reactLogo from "../assets/react.svg";
import mongoLogo from "../assets/mongo.png";

const logos = [reactLogo, nodeLogo, mongoLogo, pythonLogo, javaLogo];

function FrameworkParticles() {
    const particles = Array.from({ length: 10 });

    return (
        <div className="absolute inset-0 overflow-hidden z-0">
            {particles.map((_, i) => {
                const logo = logos[i % logos.length];
                const top = Math.random() * 100;
                const left = Math.random() * 100;
                const duration = 10 + Math.random() * 10;

                return (
                    <motion.img
                        key={i}
                        src={logo}
                        alt="framework-logo"
                        className="absolute w-8 h-8 md:w-12 md:h-12 transform animate-floating filter brightness-100 opacity-20"
                        style={{
                            top: `${top}%`,
                            left: `${left}%`,
                        }}
                        initial={{ opacity: 0, y: Math.random() * 20 - 10 }}
                        animate={{
                            opacity: 1,
                            y: [0, -10, 0, 10, 0],
                            transition: { repeat: Infinity, duration, ease: "easeInOut" },
                        }}
                        whileHover={{ scale: 1.25, rotate: 12, brightness: 100, opacity: 0.6 }}
                    />
                );
            })}
        </div>
    );
}

export default FrameworkParticles;
