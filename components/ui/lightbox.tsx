"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: { url: string; title: string }[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  isOpen,
  onClose,
  images,
  currentIndex,
  onNavigate,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handleNavigatePrev();
      if (e.key === "ArrowRight") handleNavigateNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, images.length]);

  if (!isOpen || images.length === 0) return null;

  const currentImg = images[currentIndex] || images[0];

  const handleNavigatePrev = () => {
    const nextIdx = (currentIndex - 1 + images.length) % images.length;
    onNavigate(nextIdx);
  };

  const handleNavigateNext = () => {
    const nextIdx = (currentIndex + 1) % images.length;
    onNavigate(nextIdx);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close Lightbox"
            className="absolute top-6 right-6 p-3 text-white/80 hover:text-gold-400 bg-white/10 rounded-full hover:bg-white/20 transition-all z-50"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Arrow */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNavigatePrev();
              }}
              aria-label="Previous Image"
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-gold-400 bg-white/10 hover:bg-white/20 rounded-full transition-all z-50"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
          )}

          {/* Main Image Container */}
          <motion.div
            key={currentIndex}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative max-w-5xl max-h-[85vh] w-full h-[75vh] flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-gold-500/30"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentImg.url}
              alt={currentImg.title}
              fill
              className="object-contain"
              priority
            />
            {currentImg.title && (
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-center">
                <p className="text-lg font-serif text-white">{currentImg.title}</p>
                <p className="text-xs text-gold-400 font-sans tracking-widest uppercase mt-1">
                  {currentIndex + 1} of {images.length}
                </p>
              </div>
            )}
          </motion.div>

          {/* Next Arrow */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNavigateNext();
              }}
              aria-label="Next Image"
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-gold-400 bg-white/10 hover:bg-white/20 rounded-full transition-all z-50"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
