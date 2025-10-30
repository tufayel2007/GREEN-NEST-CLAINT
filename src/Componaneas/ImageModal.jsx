/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const ImageModal = ({ image, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.img
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        src={image}
        alt="Zoomed"
        className="max-w-full max-h-full rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        onClick={onClose}
        className="absolute top-6 right-6 bg-white/20 p-3 rounded-full backdrop-blur-sm hover:bg-white/40 transition-all"
      >
        <X className="text-white" size={28} />
      </button>
    </motion.div>
  );
};

export default ImageModal;
