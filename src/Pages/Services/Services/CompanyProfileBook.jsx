import { useRef, useState, useEffect, forwardRef } from "react";
import HTMLFlipBook from "react-pageflip";
import { motion } from 'motion/react';

import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineDownload,
  HiOutlineArrowsExpand,
} from "react-icons/hi";

import "./CompanyProfileBook.css";

import page1 from "../../../assets/profile1.png";
import page2 from "../../../assets/profile2.png";
import page3 from "../../../assets/profile3.png";
import page4 from "../../../assets/profile4.png";
import page5 from "../../../assets/profile5.png";
import page6 from "../../../assets/profile6.png";
import page7 from "../../../assets/profile7.png";
import page8 from "../../../assets/profile8.png";

const pages = [
  page1,
  page2,
  page3,
  page4,
  page5,
  page6,
  page7,
  page8,
];

const BookPage = forwardRef(({ image, number }, ref) => {
  return (
    <div className="lrls-book-page" ref={ref}>
      <img
        src={image}
        alt={`LRLS Company Profile Page ${number}`}
        draggable="false"
      />
    </div>
  );
});

BookPage.displayName = "BookPage";

export default function CompanyProfileBook() {
  const bookRef = useRef(null);
  const viewerRef = useRef(null);

  const [currentPage, setCurrentPage] = useState(0);

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth <= 600
  );

  // Responsive Detection
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 600px)");

    const handleResize = (event) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  // Next Page
  const nextPage = () => {
    bookRef.current?.pageFlip()?.flipNext();
  };

  // Previous Page
  const previousPage = () => {
    bookRef.current?.pageFlip()?.flipPrev();
  };

  // Page Change
  const handleFlip = (event) => {
    setCurrentPage(event.data);
  };

  // Fullscreen
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await viewerRef.current?.requestFullscreen?.();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage === pages.length - 1;

  const stageClass = isFirstPage
    ? "lrls-cover-first"
    : isLastPage
    ? "lrls-cover-last"
    : "lrls-spread-page";

  return (
    <section className="lrls-profile-section">

      {/* Heading */}
      <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-14"
                >
                    <div className="flex items-center justify-center gap-3 mb-5">
                        <span className="w-10 h-[2px] bg-[#789B38]"></span>

                        <span className="text-[#789B38] text-xs sm:text-sm font-bold uppercase tracking-[3px]">
                            OUR COMPANY
                        </span>

                        <span className="w-10 h-[2px] bg-[#789B38]"></span>
                    </div>

                    <h2 className="text-[#1B2B27] text-4xl sm:text-5xl lg:text-6xl font-bold">
                        Company <span className="text-[#789B38]">Profile</span>
                    </h2>

                    <p className="text-gray-600 text-base leading-7 max-w-2xl mx-auto mt-5">
                       Your trusted partner for innovative safety solutions in lifting gear and heavy equipment. We prioritize accident prevention and workplace safety, offering reliable services to secure industrial and Marin operations.
                    </p>
                </motion.div>

      {/* Book Viewer */}
      <div className="lrls-profile-viewer" ref={viewerRef}>

        <div className="lrls-book-container">

          <div className={`lrls-flipbook-stage ${stageClass}`}>

            <HTMLFlipBook
              key={isMobile ? "mobile-book" : "desktop-book"}
              ref={bookRef}
              width={340}
              height={480}
              size="fixed"
              minWidth={280}
              maxWidth={340}
              minHeight={390}
              maxHeight={480}
              drawShadow={true}
              maxShadowOpacity={0.25}
              showCover={true}
              usePortrait={isMobile}
              mobileScrollSupport={true}
              flippingTime={800}
              startPage={currentPage}
              startZIndex={10}
              autoSize={false}
              clickEventForward={true}
              useMouseEvents={true}
              swipeDistance={30}
              showPageCorners={true}
              disableFlipByClick={false}
              onFlip={handleFlip}
              className="lrls-animated-book"
            >
              {pages.map((image, index) => (
                <BookPage
                  key={index}
                  image={image}
                  number={index + 1}
                />
              ))}
            </HTMLFlipBook>

          </div>
        </div>

        {/* Actions */}
        <div className="lrls-profile-actions">

          {/* Download */}
          <a
            href="/company-profile.pdf"
            download="LRLS-Company-Profile.pdf"
            className="lrls-download-btn"
          >
            <HiOutlineDownload />
            <span>Download Profile</span>
          </a>

          {/* Controls */}
          <div className="lrls-book-controls">

            <button
              type="button"
              onClick={previousPage}
              disabled={isFirstPage}
              aria-label="Previous page"
            >
              <HiOutlineChevronLeft />
            </button>

            <div className="lrls-page-counter">
              <span>{currentPage + 1}</span>
              <span className="lrls-counter-divider">/</span>
              <span>{pages.length}</span>
            </div>

            <button
              type="button"
              onClick={nextPage}
              disabled={isLastPage}
              aria-label="Next page"
            >
              <HiOutlineChevronRight />
            </button>

            <span className="lrls-controls-divider" />

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Fullscreen"
            >
              <HiOutlineArrowsExpand />
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}