import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HiArrowUp } from 'react-icons/hi2';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    type="button"
                    onClick={scrollToTop}
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    whileHover={{ scale: 1.1, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    aria-label="Scroll to top"
                    className="fixed bottom-6 right-4 md:h-11 md:w-11 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-[#1B2B27] text-[#C5F36B] shadow-lg shadow-[#1B2B27]/30 transition-colors duration-300 hover:bg-[#C5F36B] hover:text-[#1B2B27] sm:bottom-8 sm:right-8"
                >
                    <HiArrowUp className="text-2xl" />
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default ScrollToTop;