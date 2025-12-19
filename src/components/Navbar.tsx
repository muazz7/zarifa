import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
// import { cn } from '../utils/cn'; // Removed or replaced
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Helper function
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const Navbar = () => {
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll effect for glass background intensity
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/#about' }, // We'll handle hash scrolling in App or specific component
        { name: 'Work', path: '/work' },
        { name: 'Projects', path: '/projects' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 2 }} // Delay for preloader roughly
            className={cn(
                "fixed top-4 left-1/2 -translate-x-1/2 z-40 px-6 py-3 rounded-full transition-all duration-300",
                scrolled ? "bg-white/10 backdrop-blur-md border border-white/10" : "bg-transparent border border-transparent"
            )}
        >
            <ul className="flex items-center gap-8">
                {navLinks.map((link) => {
                    const isActive = location.pathname === link.path || (link.path.includes('#') && location.hash === link.path.split('/')[1]);
                    // Simple active check. Ideally we check if hash matches. 

                    return (
                        <li key={link.name} className="relative group">
                            <Link
                                to={link.path}
                                className={cn(
                                    "text-lg font-bold transition-colors uppercase tracking-wider",
                                    isActive ? "text-white" : "text-white/80 hover:text-white"
                                )}
                            >
                                {link.name}
                            </Link>
                            {isActive ? (
                                <span className="absolute -bottom-1 left-1/2 w-1 h-1 bg-neon-blue rounded-full -translate-x-1/2 shadow-[0_0_10px_#00d2ff]"></span>
                            ) : (
                                <span className="absolute -bottom-1 left-1/2 w-0 h-1 bg-neon-blue rounded-full transition-all duration-300 -translate-x-1/2 group-hover:w-1 group-hover:shadow-[0_0_10px_#00d2ff]"></span>
                            )}
                        </li>
                    );
                })}
            </ul>
        </motion.nav>
    );
};
