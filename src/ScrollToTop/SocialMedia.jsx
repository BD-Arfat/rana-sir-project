
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaWhatsapp,
} from 'react-icons/fa';

import { HiShare, HiXMark } from 'react-icons/hi2';

const SocialMedia = () => {
    const [isOpen, setIsOpen] = useState(false);

    const socialLinks = [
        {
            name: 'Facebook',
            icon: <FaFacebookF />,
            link: 'https://facebook.com/your-profile',
            color: '#1877F2',
        },
        {
            name: 'Instagram',
            icon: <FaInstagram />,
            link: 'https://instagram.com/your-profile',
            color: '#E4405F',
        },
        {
            name: 'LinkedIn',
            icon: <FaLinkedinIn />,
            link: 'https://linkedin.com/in/your-profile',
            color: '#0A66C2',
        },
        {
            name: 'WhatsApp',
            icon: <FaWhatsapp />,
            link: 'https://wa.me/8801XXXXXXXXX',
            color: '#25D366',
        },
    ];

    const SocialIcon = ({ social }) => (
        <motion.a
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            title={social.name}
            whileHover={{ scale: 1.12, x: -4 }}
            whileTap={{ scale: 0.9 }}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1B2B27] text-lg text-[#C5F36B] shadow-lg transition-colors duration-300 hover:text-white"
            onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = social.color;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#1B2B27';
            }}
        >
            {social.icon}
        </motion.a>
    );

    return (
        <>
            {/* Desktop Social Media */}
            <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col gap-3">
                {socialLinks.map((social) => (
                    <SocialIcon key={social.name} social={social} />
                ))}
            </div>

            {/* Mobile & Tablet Social Media */}
            <div className="md:hidden fixed right-4 bottom-24 z-50 flex flex-col items-center gap-3">

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="flex flex-col items-center gap-3"
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            variants={{
                                visible: {
                                    transition: {
                                        staggerChildren: 0.08,
                                    },
                                },
                                hidden: {
                                    transition: {
                                        staggerChildren: 0.04,
                                        staggerDirection: -1,
                                    },
                                },
                            }}
                        >
                            {socialLinks.map((social) => (
                                <motion.div
                                    key={social.name}
                                    variants={{
                                        hidden: {
                                            opacity: 0,
                                            scale: 0.5,
                                            y: 15,
                                        },
                                        visible: {
                                            opacity: 1,
                                            scale: 1,
                                            y: 0,
                                        },
                                    }}
                                >
                                    <SocialIcon social={social} />
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Toggle Button */}
                <motion.button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle social media menu"
                    aria-expanded={isOpen}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1B2B27] text-2xl text-[#C5F36B] shadow-xl shadow-[#1B2B27]/30 transition-colors duration-300 hover:bg-[#C5F36B] hover:text-[#1B2B27]"
                >
                    <motion.span
                        animate={{ rotate: isOpen ? 90 : 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {isOpen ? <HiXMark /> : <HiShare />}
                    </motion.span>
                </motion.button>

            </div>
        </>
    );
};

export default SocialMedia;
