
import React from 'react';
import { motion } from 'motion/react';
import { HiArrowUpRight } from 'react-icons/hi2';
import {
    FaShieldAlt,
    FaCheckCircle,
    FaAward,
    FaTools,
    FaHardHat,
    FaHandshake
} from 'react-icons/fa';
import { Link } from 'react-router';
import image1 from '../../../assets/aboutspage.jpeg'

const WhoWeAre = () => {

    

    return (
        <section className="bg-[#F7F9F3] py-20 md:py-28 overflow-hidden">

            <div className="max-w-7xl mx-auto px-5 sm:px-8">

                {/* Top Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14 md:mb-20"
                >
                    <div className="flex items-center gap-3 mb-5">
                        <span className="w-12 h-[2px] bg-[#789B38]"></span>

                        <span className="text-[#789B38] uppercase tracking-[4px] text-sm font-bold">
                            OUR STORY
                        </span>
                    </div>

                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#1B2B27] leading-tight max-w-4xl">
                        Building a Safer Future Through
                        <span className="text-[#789B38]"> Trust & Expertise.</span>
                    </h2>
                </motion.div>


                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-7"
                    >

                        <div className="relative pl-6 border-l-[3px] border-[#C5F36B]">

                            <p className="text-[#1B2B27] text-xl md:text-2xl font-semibold leading-relaxed">
                                LR Lifting & Safety Solution began with a simple vision —
                                to make industrial workplaces safer and more reliable.
                            </p>

                        </div>

                        <div className="mt-8 space-y-5 text-gray-600 text-base md:text-lg leading-8">

                            <p>
                                With a strong belief that safety and quality should never
                                be compromised, we started our journey to serve the
                                industrial, shipping and marine sectors through reliable
                                inspection, load testing and technical services.
                            </p>

                            <p>
                                Our purpose is to ensure that every lifting equipment
                                and industrial machinery meets the required safety and
                                performance standards.
                            </p>

                            <p>
                                Today, we continue our journey with dedication,
                                professional expertise and a commitment to building
                                trust through quality service.
                            </p>

                        </div>

                        {/* Button */}
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-3 mt-9 px-8 py-4 bg-[#1B2B27] text-[#C5F36B] rounded-full font-semibold hover:bg-[#789B38] hover:text-white transition-all duration-300 group"
                        >
                            Get In Touch

                            <HiArrowUpRight className="text-xl group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                        </Link>

                    </motion.div>


                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-5 relative"
                    >

                        <div className="relative">

                            {/* Image */}
                            <div className="relative overflow-hidden rounded-[30px]">

                                <img
                                    src={image1}
                                    alt="LR Lifting and Safety Solution"
                                    className="w-full h-[420px] md:h-[520px] object-cover hover:scale-105 transition-transform duration-700"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#1B2B27]/80 via-transparent to-transparent"></div>

                            </div>


                            {/* Floating Badge */}
                            <div className="absolute -top-5 -left-5 sm:-left-8 bg-[#C5F36B] p-5 rounded-2xl shadow-xl">

                                <FaHardHat className="text-3xl text-[#1B2B27] mb-2" />

                                <p className="text-[#1B2B27] font-bold text-sm">
                                    Safety
                                </p>

                                <p className="text-[#1B2B27] font-bold text-sm">
                                    First
                                </p>

                            </div>

                            {/* Decorative Shape */}
                            <div className="absolute -bottom-5 -right-5 w-28 h-28 border-b-[5px] border-r-[5px] border-[#789B38] rounded-br-[30px] -z-10"></div>

                        </div>

                    </motion.div>

                </div>

            </div>

        </section>
    );
};

export default WhoWeAre;
