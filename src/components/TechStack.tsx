import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    SiReact, SiJavascript, SiHtml5, SiCss3, SiTailwindcss,
    SiNodedotjs, SiExpress, SiSpringboot, SiSocketdotio, SiPython, SiCplusplus,
    SiMongodb, SiMysql, SiPostgresql, SiDbeaver,
    SiIpfs, SiSolidity, SiEthereum,
    SiGit, SiDocker, SiIntellijidea, SiPostman, SiGithub
} from 'react-icons/si';
import { TbBrandNextjs } from "react-icons/tb";
import { FaDatabase, FaLayerGroup, FaTools, FaCube, FaJava } from 'react-icons/fa';
import { cn } from '../lib/utils'; // Assuming this exists based on previous code

// Fallback icons or specific ones not in SI
// Tanstack Query -> usually people use React Query logo or generic
import { SiReactquery } from 'react-icons/si';

// Defining the tech list
const techs = [
    // Frontend
    { name: 'ReactJS', category: 'Frontend', icon: SiReact, color: '#61DAFB' },
    { name: 'JavaScript', category: 'Frontend', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'Tanstack Query', category: 'Frontend', icon: SiReactquery, color: '#FF4154' },
    { name: 'HTML', category: 'Frontend', icon: SiHtml5, color: '#E34F26' },
    { name: 'CSS', category: 'Frontend', icon: SiCss3, color: '#1572B6' },
    { name: 'Tailwind CSS', category: 'Frontend', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'Daisy UI', category: 'Frontend', icon: SiCss3, color: '#5A0EF8' }, // Fallback to CSS icon
    { name: 'Next.js', category: 'Frontend', icon: TbBrandNextjs, color: '#000000' },

    // Backend
    { name: 'NodeJS', category: 'Backend', icon: SiNodedotjs, color: '#339933' },
    { name: 'ExpressJS', category: 'Backend', icon: SiExpress, color: '#000000' }, // Express is black/white
    { name: 'Java', category: 'Backend', icon: FaJava, color: '#007396' },
    { name: 'Spring Boot', category: 'Backend', icon: SiSpringboot, color: '#6DB33F' },
    { name: 'Socket.io', category: 'Backend', icon: SiSocketdotio, color: '#010101' },
    { name: 'Python', category: 'Backend', icon: SiPython, color: '#3776AB' },
    { name: 'C++', category: 'Backend', icon: SiCplusplus, color: '#00599C' },

    // Database
    { name: 'MongoDB', category: 'Database', icon: SiMongodb, color: '#47A248' },
    { name: 'MySQL', category: 'Database', icon: SiMysql, color: '#4479A1' },
    { name: 'PostgreSQL', category: 'Database', icon: SiPostgresql, color: '#336791' },
    { name: 'IPFS', category: 'Database', icon: SiIpfs, color: '#65C2CB' }, // Can be database or blockchain

    // Blockchain
    { name: 'Solidity', category: 'Blockchain', icon: SiSolidity, color: '#363636' },
    { name: 'Web3.js', category: 'Blockchain', icon: FaCube, color: '#F16822' },
    { name: 'Ether.js', category: 'Blockchain', icon: SiEthereum, color: '#2535A0' },
    // Wagmi, Hardhat, Remix, Pinata - Using generic or nearest match if specific not found
    { name: 'Wagmi', category: 'Blockchain', icon: FaCube, color: '#F0F0F0' }, // Generic fallback
    { name: 'Hardhat', category: 'Blockchain', icon: FaTools, color: '#FFF100' }, // Generic fallback
    { name: 'Remix IDE', category: 'Blockchain', icon: FaLayerGroup, color: '#007AA6' }, // Generic fallback
    { name: 'Pinata', category: 'Blockchain', icon: FaDatabase, color: '#F7C325' }, // Generic fallback

    // Tools
    { name: 'Git', category: 'Tools', icon: SiGit, color: '#F05032' },
    { name: 'Docker', category: 'Tools', icon: SiDocker, color: '#2496ED' },
    { name: 'DBeaver', category: 'Tools', icon: SiDbeaver, color: '#382923' },
    { name: 'IntelliJ', category: 'Tools', icon: SiIntellijidea, color: '#000000' },
    { name: 'Postman', category: 'Tools', icon: SiPostman, color: '#FF6C37' },
    { name: 'GitHub', category: 'Tools', icon: SiGithub, color: '#181717' },
];

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools', 'Blockchain'];

export const TechStack = () => {
    const [activeTab, setActiveTab] = useState('All');

    const filteredTechs = activeTab === 'All'
        ? techs
        : techs.filter(tech => tech.category === activeTab);

    return (
        <section className="w-full pt-10 pb-20 relative overflow-x-hidden flex flex-col items-center bg-[#050505]">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-neon-purple/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 z-10">
                <motion.h2
                    className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent py-2"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    My Tech Stack
                </motion.h2>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-6 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveTab(category)}
                            className={cn(
                                "text-lg font-medium transition-colors relative px-2",
                                activeTab === category ? "text-white" : "text-gray-500 hover:text-gray-300"
                            )}
                        >
                            {category}
                            {activeTab === category && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-neon-purple shadow-[0_0_10px_#b026ff]"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Tech Grid */}
                <motion.div
                    layout
                    className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredTechs.map((tech) => (
                            <motion.div
                                key={tech.name}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                className="group flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#111] border border-white/5 hover:border-white/20 transition-colors cursor-default"
                            >
                                <tech.icon
                                    className="w-6 h-6 transition-transform group-hover:scale-110"
                                    style={{ color: tech.color }}
                                />
                                <span className="text-gray-300 font-medium group-hover:text-white transition-colors">
                                    {tech.name}
                                </span>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Counter */}
                <motion.div
                    className="mt-16 text-center text-gray-500 font-mono"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Total Technologies: <span className="text-white font-bold">{techs.length}</span>
                </motion.div>
            </div>
        </section>
    );
};
