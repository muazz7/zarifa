import { motion } from 'framer-motion';

import profileImg from '../assets/IMG_0925.jpg';

export const About = () => {
    const text = "Hey, I'm Zarifa. I build digital experiences where code meets creativity. Passionate about Full Stack Development and Web3 innovations.";
    const words = text.split(" ");

    return (
        <section id="about" className="min-h-screen flex items-center justify-center py-20 relative">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
                {/* Left Side: Text */}
                <div className="order-2 md:order-1">
                    <h2 className="text-neon-purple font-mono mb-6 text-xl">Let me introduce myself</h2>
                    <div className="text-3xl md:text-5xl font-bold leading-relaxed flex flex-wrap gap-2">
                        {words.map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.05 }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </div>
                    <motion.p
                        className="mt-8 text-gray-400 text-lg max-w-lg leading-loose"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        I specialize in React, Node.js, and Blockchain technologies.
                        From architectural logic to pixel-perfect UI, I love every part of the stack.
                    </motion.p>
                </div>

                {/* Right Side: Image */}
                <div className="order-1 md:order-2 flex justify-center relative">
                    {/* Rotating Ring */}
                    <motion.div
                        className="absolute inset-0 border-2 border-dashed border-neon-blue rounded-full w-64 h-64 md:w-80 md:h-80 mx-auto"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
                    />

                    {/* Profile Image Placeholder */}
                    <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/5 bg-[#111] relative z-10">
                        {/* Placeholder Avatar */}
                        <img
                            src={profileImg}
                            alt="Zarifa Jahan Mysha"
                            className="w-full h-full object-cover md:grayscale md:hover:grayscale-0 transition-all duration-500"
                        />
                    </div>

                    {/* Open to Work Badge */}
                    <motion.div
                        className="absolute bottom-0 right-10 md:right-20 z-20 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full flex items-center gap-2"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ type: "spring", delay: 1.5 }}
                    >
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-white">Open to Work</span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
