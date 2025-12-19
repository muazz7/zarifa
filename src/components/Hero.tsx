import { Mail, Linkedin } from 'lucide-react';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { useState } from 'react';
import { ContactModal } from './ContactModal';
import muazImg from '../assets/muaz-profile.jpg';
import jhankarImg from '../assets/jhankar-profile.jpg';
import { motion } from 'framer-motion';

const socialLinks = [
    { name: 'Facebook', icon: FaFacebook, url: 'https://www.facebook.com/share/17aBhqaNEr/?mibextid=wwXIfr' },
    { name: 'Instagram', icon: FaInstagram, url: 'https://www.instagram.com/zarysha._?igsh=NzV4Nm9hbWs4OWVk' },
    { name: 'WhatsApp', icon: FaWhatsapp, url: 'https://wa.me/+8801783575128' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.5,
        },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            type: "spring",
            stiffness: 100,
            damping: 10,
            mass: 1
        } as any
    },
};

export const Hero = () => {
    const [isContactOpen, setIsContactOpen] = useState(false);

    return (
        <section className="relative min-h-[auto] lg:min-h-[90vh] flex items-start lg:items-center justify-center overflow-hidden pt-32 lg:pt-28 pb-0">
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

            {/* Background Gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/10 rounded-full blur-[150px] pointer-events-none will-change-transform" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none will-change-transform" />

            <div className="w-full px-6 md:px-12 lg:px-20 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
                {/* Text Content - Takes up 7/12 columns (approx 58%) */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-left lg:col-span-7"
                >
                    {/* Badges */}
                    <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-8">
                        {["Software Developer", "Web3 Enthusiast", "Creative Coder"].map((badge) => (
                            <div key={badge} className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm font-bold uppercase tracking-wider text-neon-blue backdrop-blur-sm">
                                {badge}
                            </div>
                        ))}
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-bold font-display leading-[1] mb-8 tracking-tight">
                        Between Logic <br />
                        <span className="text-white opacity-80">&</span> Creativity, <br />
                        <span className="bg-gradient-to-r from-neon-blue via-purple-500 to-neon-purple bg-clip-text text-transparent">
                            That's Where <br />
                            I Build!
                        </span>
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-gray-400 text-xl md:text-2xl mb-12 max-w-2xl leading-relaxed">
                        Former Software Developer Intern at <span className="text-white">DIU Connect</span>.
                        Building innovative solutions at the intersection of Web2 and Web3.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center gap-8">

                        {/* Primary Button */}
                        <motion.button
                            onClick={() => setIsContactOpen(true)}
                            className="group relative px-10 py-5 bg-transparent border border-white/20 rounded-xl overflow-hidden flex items-center gap-3 cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            <Mail className="w-5 h-5 text-neon-blue" />
                            <span className="relative z-10 font-bold tracking-wide text-lg">Get In Touch</span>
                        </motion.button>

                        {/* Socials */}
                        <div className="flex gap-6">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="relative group p-2 hover:text-white transition-colors"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <social.icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>

                {/* Visuals / Floating Elements - Takes up 5/12 columns */}
                <div className="relative h-[600px] hidden lg:block lg:col-span-5 perspective-[1000px]">

                    {/* Main Glowing Orb */}
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-neon-blue/20 to-neon-purple/20 rounded-full blur-[80px]" />

                    {/* Floating Testimonial Cards */}
                    <motion.div
                        className="absolute top-20 right-0 p-6 bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-2xl w-[28rem] shadow-2xl will-change-transform z-20"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1, y: [0, -10, 0] }}
                        transition={{
                            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                            default: { duration: 1, delay: 0.5 }
                        }}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20">
                                    <img src={jhankarImg} alt="Jhankar Mahbub" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <div className="text-base font-bold text-white">Jhankar Mahbub</div>
                                    <div className="text-xs text-gray-400 uppercase tracking-wider">Co-Founder @ Programming Hero</div>
                                </div>
                            </div>
                            <Linkedin className="w-5 h-5 text-[#0077b5]" />
                        </div>
                        <div className="relative pl-4 border-l-2 border-neon-blue/30">
                            <p className="text-base text-gray-300 italic">"I've had the pleasure of working with Zarifa as..."</p>
                            <button className="text-xs text-neon-blue mt-2 font-bold hover:underline">Click to read full</button>
                        </div>
                    </motion.div>

                    <motion.div
                        className="absolute bottom-32 left-0 p-6 bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-2xl w-[28rem] shadow-2xl will-change-transform z-10"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1, y: [0, 15, 0] }}
                        transition={{
                            y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 },
                            default: { duration: 1, delay: 0.8 }
                        }}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20">
                                    <img src={muazImg} alt="Mohammad Muaz" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <div className="text-base font-bold text-white">Mohammad Muaz</div>
                                    <div className="text-xs text-gray-400 uppercase tracking-wider">Founder @ Diu Connect</div>
                                </div>
                            </div>
                            <Linkedin className="w-5 h-5 text-[#0077b5]" />
                        </div>
                        <div className="relative pl-4 border-l-2 border-neon-purple/30">
                            <p className="text-base text-gray-300 italic">"I mentored Zarifa during her time at DIU Connect. She is a quick learner and ...."</p>
                            <button className="text-xs text-neon-blue mt-2 font-bold hover:underline">Click to read full</button>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-50"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <span className="text-[10px] uppercase tracking-[0.2em]">Scroll to explore</span>
                    <div className="w-6 h-10 border border-white/30 rounded-full flex justify-center p-1">
                        <div className="w-1 h-2 bg-white rounded-full" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
