"use client";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppCTA() {
  return (
    <motion.a
      href="https://wa.me/919173263265"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.8 }}
      className="fixed bottom-10 right-10 z-50 flex items-center justify-center w-14 h-14 bg-iora-brown text-iora-beige rounded-full shadow-xl hover:scale-110 transition-transform"
    >
      <MessageCircle size={24} />
    </motion.a>
  );
}