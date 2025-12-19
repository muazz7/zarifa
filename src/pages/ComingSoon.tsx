import { motion } from 'framer-motion';

export const ComingSoon = () => {
    return (
        <motion.div
            className="min-h-screen flex flex-col items-center justify-center bg-deep-black text-white relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="relative z-10 text-center">
                <motion.h1
                    className="text-6xl md:text-9xl font-bold font-display mb-4 tracking-tighter"
                    animate={{
                        textShadow: [
                            "2px 0 #b026ff, -2px 0 #00d2ff",
                            "-2px 0 #b026ff, 2px 0 #00d2ff",
                            "2px 0 #b026ff, -2px 0 #00d2ff",
                        ],
                        x: [0, -2, 2, -1, 1, 0],
                        opacity: [1, 0.8, 1, 0.9, 1]
                    }}
                    transition={{
                        duration: 0.2,
                        repeat: Infinity,
                        repeatType: "mirror",
                        repeatDelay: 3
                    }}
                >
                    COMING SOON
                </motion.h1>
                <p className="text-xl md:text-2xl text-gray-400 font-mono">
                    Cooking up something special...
                </p>

                <div className="mt-8">
                    <div className="w-16 h-1 bg-gradient-to-r from-neon-purple to-neon-blue mx-auto rounded-full" />
                </div>
            </div>

            {/* Background Matrix/Grid effect optional */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(176,38,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,210,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
        </motion.div>
    );
};
