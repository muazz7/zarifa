import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const smoothOptions = { damping: 20, stiffness: 300, mass: 0.5 };
    const smoothX = useSpring(mouseX, smoothOptions);
    const smoothY = useSpring(mouseY, smoothOptions);

    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const manageMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        // const handleMouseEnter = () => setIsHovering(true); // Unused
        // const handleMouseLeave = () => setIsHovering(false); // Unused

        window.addEventListener('mousemove', manageMouseMove);

        // Add event listeners for hoverable elements
        // We'll delegate this by checking target in generic listener or adding classes
        // For now, let's just listen to generic 'a' and 'button' for scaling effect
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', manageMouseMove);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [mouseX, mouseY]);

    return (
        <motion.div
            className="hidden md:block fixed top-0 left-0 w-8 h-8 border border-white rounded-full pointer-events-none z-50 mix-blend-difference"
            style={{
                x: smoothX,
                y: smoothY,
                translateX: '-50%',
                translateY: '-50%',
                scale: isHovering ? 2 : 1,
            }}
            animate={{
                backgroundColor: isHovering ? "rgba(255, 255, 255, 0.2)" : "transparent",
            }}
            transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
        />
    );
};
